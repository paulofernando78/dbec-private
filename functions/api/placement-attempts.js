// Placement tests no painel do professor.
//
// GET    /api/placement-attempts        → lista os 200 mais recentes
// GET    /api/placement-attempts?id=12  → questões, respostas e acertos
// DELETE /api/placement-attempts?id=12  → apaga o teste
//
// O gabarito só sai daqui, nunca da `/api/placement` pública: quem revisa o
// teste é o professor, já autenticado.

import { readCookie, verifySession } from "../_auth.js";
import { reviewPlacement } from "../../shared/placement-test.mjs";

const headers = { "Cache-Control": "no-store" };

const json = (body, status = 200) => Response.json(body, { status, headers });

const teacher = async (context) => {
  const session = await verifySession(
    readCookie(context.request, "dbec_session"),
    context.env.SESSION_SECRET,
  );

  return session?.role === "teacher";
};

const attemptId = (request) => {
  const value = Number(new URL(request.url).searchParams.get("id"));
  return Number.isInteger(value) && value > 0 ? value : null;
};

// Lê as respostas gravadas; testes antigos não têm nenhuma.
const readAnswers = (raw) => {
  try {
    const value = JSON.parse(raw ?? "{}");
    return value && typeof value === "object" && !Array.isArray(value)
      ? value
      : {};
  } catch {
    return {};
  }
};

// O banco em produção é migrado no primeiro teste novo; se o professor abrir a
// revisão antes disso, a coluna ainda não existe.
const addAnswersColumn = async (db) => {
  try {
    await db
      .prepare(
        "ALTER TABLE placement_attempts ADD COLUMN answers_json TEXT NOT NULL DEFAULT '{}'",
      )
      .run();
  } catch (error) {
    if (!String(error).includes("duplicate column")) throw error;
  }
};

const selectAttempt = (db, id) =>
  db
    .prepare(
      `SELECT id, name, email, phone, wants_contact AS wantsContact,
              level, start_level AS startLevel, answered, correct,
              answers_json AS answersJson, duration_ms AS durationMs,
              CAST(strftime('%s', created_at) AS INTEGER) * 1000 AS createdAtMs
       FROM placement_attempts
       WHERE id = ?
       LIMIT 1`,
    )
    .bind(id)
    .first();

export async function onRequestGet(context) {
  if (!(await teacher(context))) {
    return json({ error: "Não autorizado." }, 401);
  }

  if (!context.env.DB) {
    // Sem banco o professor só não vê lista; o teste continua funcionando.
    return json({ attempts: [] });
  }

  const id = attemptId(context.request);

  try {
    if (id) {
      let row;

      try {
        row = await selectAttempt(context.env.DB, id);
      } catch (selectError) {
        if (!String(selectError).includes("no such column")) throw selectError;
        await addAnswersColumn(context.env.DB);
        row = await selectAttempt(context.env.DB, id);
      }

      if (!row) return json({ error: "Teste não encontrado." }, 404);

      const { answersJson, ...attempt } = row;

      return json({
        attempt,
        parts: reviewPlacement(readAnswers(answersJson)),
      });
    }

    const { results } = await context.env.DB.prepare(
      `SELECT id, name, email, phone, wants_contact AS wantsContact,
              level, start_level AS startLevel, answered, correct,
              duration_ms AS durationMs,
              CAST(strftime('%s', created_at) AS INTEGER) * 1000 AS createdAtMs
       FROM placement_attempts
       ORDER BY id DESC
       LIMIT 200`,
    ).all();

    return json({ attempts: results ?? [] });
  } catch (error) {
    // Tabela ainda não existe: ninguém terminou um teste.
    if (String(error).includes("no such table")) {
      return id
        ? json({ error: "Teste não encontrado." }, 404)
        : json({ attempts: [] });
    }
    console.error("placement-attempts:", error);
    return json({ error: "Não foi possível carregar os testes." }, 500);
  }
}

export async function onRequestDelete(context) {
  if (!(await teacher(context))) {
    return json({ error: "Não autorizado." }, 401);
  }

  const id = attemptId(context.request);
  if (!id) return json({ error: "Teste inválido." }, 400);

  if (!context.env.DB) {
    return json({ error: "Não foi possível apagar o teste." }, 500);
  }

  try {
    await context.env.DB.prepare("DELETE FROM placement_attempts WHERE id = ?")
      .bind(id)
      .run();

    return json({ deleted: id });
  } catch (error) {
    console.error("placement-attempts:", error);
    return json({ error: "Não foi possível apagar o teste." }, 500);
  }
}
