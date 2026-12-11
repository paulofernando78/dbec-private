// Placement test público da home.
//
// GET  /api/placement  → questões sem gabarito
// POST /api/placement  → corrige no servidor, grava no D1 e avisa o professor
//
// O gabarito nunca sai daqui: `shared/placement-test.mjs` é o único lugar com
// as respostas e ele só é importado por código de servidor.

import {
  checkPlacementPart,
  publicPlacementTest,
  scorePlacement,
  validatePlacementSubmission,
} from "../../shared/placement-test.mjs";

const headers = { "Cache-Control": "no-store" };

const MAX_ATTEMPTS_PER_HOUR = 6;

let storageReady;

const prepareStorage = (db) => {
  storageReady ??= db
    .batch([
      db.prepare(`CREATE TABLE IF NOT EXISTS placement_attempts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '',
      wants_contact INTEGER NOT NULL DEFAULT 0 CHECK (wants_contact IN (0, 1)),
      level TEXT NOT NULL,
      start_level TEXT NOT NULL,
      answered INTEGER NOT NULL DEFAULT 0,
      correct INTEGER NOT NULL DEFAULT 0,
      parts_json TEXT NOT NULL,
      duration_ms INTEGER NOT NULL DEFAULT 0,
      ip_hash TEXT NOT NULL DEFAULT '',
      user_agent TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`),
      db.prepare(`CREATE INDEX IF NOT EXISTS idx_placement_attempts_created
      ON placement_attempts (created_at)`),
    ])
    .then(() => ensureAnswersColumn(db))
    .catch((error) => {
      storageReady = undefined;
      throw error;
    });
  return storageReady;
};

// Tabelas criadas antes da revisão no painel não têm as respostas gravadas.
const ensureAnswersColumn = async (db) => {
  const { results } = await db
    .prepare("PRAGMA table_info(placement_attempts)")
    .all();

  if ((results ?? []).some((column) => column.name === "answers_json")) return;

  try {
    await db
      .prepare(
        "ALTER TABLE placement_attempts ADD COLUMN answers_json TEXT NOT NULL DEFAULT '{}'",
      )
      .run();
  } catch (error) {
    // Outra requisição já adicionou a coluna: segue em frente.
    if (!String(error).includes("duplicate column")) throw error;
  }
};

const hashIp = async (ip) => {
  if (!ip) return "";
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(ip),
  );
  return [...new Uint8Array(digest)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("")
    .slice(0, 32);
};

const recentAttempts = async (db, ipHash) => {
  if (!ipHash) return 0;
  const row = await db
    .prepare(
      `SELECT COUNT(*) AS total FROM placement_attempts
       WHERE ip_hash = ? AND created_at >= datetime('now', '-1 hour')`,
    )
    .bind(ipHash)
    .first();
  return row?.total ?? 0;
};

export async function onRequestGet() {
  return Response.json(publicPlacementTest(), { headers });
}

export async function onRequestPost(context) {
  const { request, env } = context;

  let payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json(
      { error: "Não foi possível ler as respostas." },
      { status: 400, headers },
    );
  }

  if (payload?.stage === "check") {
    const check = checkPlacementPart(payload.answers ?? {});

    if (!check) {
      return Response.json(
        { error: "Responda as questões desta parte." },
        { status: 400, headers },
      );
    }

    return Response.json({ check }, { headers });
  }

  const problem = validatePlacementSubmission(payload);

  if (problem) {
    return Response.json({ error: problem }, { status: 400, headers });
  }

  const name = payload.name.trim().slice(0, 120);
  const email = payload.email.trim().slice(0, 180);
  const phone = typeof payload.phone === "string" ? payload.phone.trim().slice(0, 40) : "";
  const wantsContact = payload.wantsContact === true;
  const durationMs = Number.isFinite(payload.durationMs)
    ? Math.max(0, Math.min(payload.durationMs, 3_600_000))
    : 0;

  const result = scorePlacement(payload.answers);

  if (!env.DB) {
    // Sem banco ainda vale devolver o resultado; só não há registro no painel.
    return Response.json({ result }, { headers });
  }

  try {
    await prepareStorage(env.DB);

    const ip = request.headers.get("cf-connecting-ip") ?? "";
    const ipHash = await hashIp(ip);

    if ((await recentAttempts(env.DB, ipHash)) >= MAX_ATTEMPTS_PER_HOUR) {
      return Response.json(
        { error: "Muitos testes seguidos. Tente novamente mais tarde." },
        { status: 429, headers },
      );
    }

    await env.DB.prepare(
      `INSERT INTO placement_attempts
        (name, email, phone, wants_contact, level, start_level,
         answered, correct, parts_json, answers_json, duration_ms, ip_hash, user_agent)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
      .bind(
        name,
        email,
        phone,
        wantsContact ? 1 : 0,
        result.level,
        result.startLevel,
        result.answered,
        result.correct,
        JSON.stringify(result.parts),
        JSON.stringify(payload.answers),
        durationMs,
        ipHash,
        request.headers.get("user-agent")?.slice(0, 255) ?? "",
      )
      .run();
  } catch (error) {
    // Um erro de banco não pode custar o resultado para o visitante.
    console.error("placement: falha ao gravar", error);
  }

  // Nenhum aviso automático: quem termina o teste decide se manda mensagem no
  // WhatsApp do professor, pelo botão da tela de resultado.
  return Response.json({ result }, { headers });
}