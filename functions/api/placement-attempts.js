// Lista dos placement tests para o painel do professor.
//
// Só leitura: quem responde o teste é o visitante da home, pela
// `/api/placement`. Aqui o professor vê nome, data, horário e pontuação.

import { readCookie, verifySession } from "../_auth.js";

const headers = { "Cache-Control": "no-store" };

const json = (body, status = 200) => Response.json(body, { status, headers });

export async function onRequestGet(context) {
  const session = await verifySession(
    readCookie(context.request, "dbec_session"),
    context.env.SESSION_SECRET,
  );

  if (session?.role !== "teacher") {
    return json({ error: "Não autorizado." }, 401);
  }

  if (!context.env.DB) {
    // Sem banco o professor só não vê lista; o teste continua funcionando.
    return json({ attempts: [] });
  }

  try {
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
    if (String(error).includes("no such table")) return json({ attempts: [] });
    console.error("placement-attempts:", error);
    return json({ error: "Não foi possível carregar os testes." }, 500);
  }
}