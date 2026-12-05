import { readCookie, verifySession } from "../_auth.js";
import { loadAccessibleStudent } from "../_ownership.js";

const headers = { "Cache-Control": "no-store" };

const json = (body, status = 200) => Response.json(body, { status, headers });

const getSession = (context) =>
  verifySession(
    readCookie(context.request, "dbec_session"),
    context.env.SESSION_SECRET,
  );

const prepareTable = (db) =>
  db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS job_interview_answers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      student_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      question_id TEXT NOT NULL,
      content TEXT NOT NULL DEFAULT '',
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      UNIQUE (student_id, question_id)
    )`),
    db.prepare(`CREATE INDEX IF NOT EXISTS idx_job_interview_answers_student
      ON job_interview_answers (student_id)`),
  ]);

const loadStudent = (context, session) =>
  loadAccessibleStudent(context.env.DB, session, session.studentId);

const questionIdPattern = /^[a-z0-9-]{1,80}$/;
const maxAnswerLength = 4_000;

export async function onRequestGet(context) {
  const session = await getSession(context);

  if (!session) {
    return json({ error: "Não autorizado." }, 401);
  }

  if (session.role !== "student") {
    return json({ error: "Não autorizado." }, 403);
  }

  if (!context.env.DB) {
    return json({ error: "O banco D1 não está configurado." }, 503);
  }

  const student = await loadStudent(context, session);

  if (!student) {
    return json({ error: "Aluno não encontrado." }, 404);
  }

  await prepareTable(context.env.DB);

  const { results } = await context.env.DB.prepare(
    `SELECT question_id AS questionId, content
     FROM job_interview_answers
     WHERE student_id = ?`,
  )
    .bind(student.id)
    .all();

  return json({
    answers: Object.fromEntries(
      results.map(({ questionId, content }) => [questionId, content]),
    ),
  });
}

export async function onRequestPut(context) {
  const session = await getSession(context);

  if (!session) {
    return json({ error: "Não autorizado." }, 401);
  }

  if (session.role !== "student") {
    return json({ error: "Não autorizado." }, 403);
  }

  if (!context.env.DB) {
    return json({ error: "O banco D1 não está configurado." }, 503);
  }

  let body;

  try {
    body = await context.request.json();
  } catch {
    return json({ error: "JSON inválido." }, 400);
  }

  const questionId =
    typeof body?.questionId === "string" ? body.questionId.trim() : "";
  const content = typeof body?.content === "string" ? body.content : "";

  if (!questionIdPattern.test(questionId) || content.length > maxAnswerLength) {
    return json({ error: "Dados inválidos." }, 400);
  }

  const student = await loadStudent(context, session);

  if (!student) {
    return json({ error: "Aluno não encontrado." }, 404);
  }

  await prepareTable(context.env.DB);

  await context.env.DB.prepare(
    `INSERT INTO job_interview_answers (student_id, question_id, content, updated_at)
     VALUES (?, ?, ?, CURRENT_TIMESTAMP)
     ON CONFLICT(student_id, question_id)
     DO UPDATE SET content = excluded.content, updated_at = CURRENT_TIMESTAMP`,
  )
    .bind(student.id, questionId, content)
    .run();

  return json({ ok: true });
}
