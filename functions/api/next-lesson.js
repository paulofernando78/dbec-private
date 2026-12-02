// Próximas aulas ainda marcadas como pendentes (P) no calendário.
//
// O DateTimeCard no topo lista os próximos alunos pendentes. Percorre as
// entradas de calendário dos alunos do professor e devolve até três delas, a
// partir de hoje: o cartão é estreito e mostra no máximo três datas por vez.
//
// As aulas de hoje que já terminaram continuam na lista para o professor ver o
// que ficou sem marcar; o cartão pinta essas linhas de cinza.
//
// `today` vem do navegador (fuso local do professor). O servidor roda em UTC, e
// sem esse parâmetro a virada do dia poderia mostrar a aula de ontem à noite.

import { readCookie, verifySession } from "../_auth.js";
import { syncPendingLessons } from "../_calendar.js";
import { isAdmin } from "../_ownership.js";

const noStoreHeaders = {
  "Cache-Control": "no-store",
};

const MAX_LESSONS = 3;

const json = (body, status = 200) =>
  Response.json(body, { status, headers: noStoreHeaders });

const isDateKey = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value ?? "");

const currentDateKey = () => new Date().toISOString().slice(0, 10);

const lessonColumns = `
  calendar_entries.lesson_date AS lessonDate,
  calendar_entries.status,
  users.student_slug AS studentId,
  users.display_name AS name,
  users.class_time AS time`;

export async function onRequestGet(context) {
  const session = await verifySession(
    readCookie(context.request, "dbec_session"),
    context.env.SESSION_SECRET,
  );

  if (session?.role !== "teacher") {
    return json({ error: "Não autorizado." }, 401);
  }

  if (!context.env.DB) {
    return json({ error: "O banco D1 não está configurado." }, 503);
  }

  if (!isAdmin(session) && !Number.isInteger(session.userId)) {
    return json({ lesson: null, lessons: [] });
  }

  const requestedToday = new URL(context.request.url).searchParams.get("today");
  const today = isDateKey(requestedToday) ? requestedToday : currentDateKey();

  // As datas pendentes só eram criadas ao cadastrar/editar o aluno. Quem já
  // existia antes disso (ou foi ajustado fora do cadastro) ficava sem "P" e
  // nunca aparecia no cartão; sincronizar aqui torna a leitura auto-corretiva.
  const { results: students = [] } = await (isAdmin(session)
    ? context.env.DB.prepare(
        "SELECT id, schedule FROM users WHERE role = 'student'",
      ).all()
    : context.env.DB.prepare(
        "SELECT id, schedule FROM users WHERE role = 'student' AND teacher_id = ?",
      )
        .bind(session.userId)
        .all());

  await Promise.all(
    students.map((student) =>
      syncPendingLessons(
        context.env.DB,
        student.id,
        student.schedule,
        today,
      ),
    ),
  );

  // Admin enxerga todos os alunos, inclusive os que ainda estão sem professor.
  const query = isAdmin(session)
    ? context.env.DB.prepare(
        `SELECT ${lessonColumns}
         FROM calendar_entries
         JOIN users ON users.id = calendar_entries.student_id
         WHERE calendar_entries.status = 'P'
           AND calendar_entries.lesson_date >= ?
           AND users.role = 'student'
         ORDER BY calendar_entries.lesson_date, users.class_time, users.display_name
         LIMIT ${MAX_LESSONS}`,
      ).bind(today)
    : context.env.DB.prepare(
        `SELECT ${lessonColumns}
         FROM calendar_entries
         JOIN users ON users.id = calendar_entries.student_id
         WHERE calendar_entries.status = 'P'
           AND calendar_entries.lesson_date >= ?
           AND users.role = 'student'
           AND users.teacher_id = ?
         ORDER BY calendar_entries.lesson_date, users.class_time, users.display_name
         LIMIT ${MAX_LESSONS}`,
      ).bind(today, session.userId);

  const { results: lessons = [] } = await query.all();

  return json({ lesson: lessons[0] ?? null, lessons });
}
