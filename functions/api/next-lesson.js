// Aulas da semana com o status marcado, para o mini calendário do topo.
//
// O StudentCalendarCard mostra uma coluna por dia útil (MON–FRI) com as aulas
// de cada data e o legend que o professor marcou no calendário do aluno (P, OK,
// SC, ROK…). A semana padrão é a de `today`; sábado e domingo já apontam para a
// segunda seguinte, senão o cartão ficaria vazio no fim de semana.
//
// `weekStart` (opcional) navega para outra semana: o cartão manda sempre uma
// segunda-feira.
//
// As aulas que já passaram continuam aparecendo, com cor mais suave, para o
// professor enxergar a semana inteira.
//
// `today` vem do navegador (fuso local do professor). O servidor roda em UTC, e
// sem esse parâmetro a virada do dia poderia mostrar a aula de ontem à noite.

import { readCookie, verifySession } from "../_auth.js";
import { syncPendingLessons } from "../_calendar.js";
import { isAdmin } from "../_ownership.js";
import { ensurePresenceStorage } from "../_presence.js";
import {
  addDaysToKey,
  weekStartKey,
} from "../../shared/school-calendar.mjs";

const noStoreHeaders = {
  "Cache-Control": "no-store",
};

const json = (body, status = 200) =>
  Response.json(body, { status, headers: noStoreHeaders });

const isDateKey = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value ?? "");

const currentDateKey = () => new Date().toISOString().slice(0, 10);

const lessonColumns = `
  calendar_entries.lesson_date AS lessonDate,
  calendar_entries.status,
  users.student_slug AS studentId,
  users.display_name AS name,
  users.class_time AS time,
  COALESCE(student_presence.last_seen_ms, 0) AS lastSeenMs`;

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

  await ensurePresenceStorage(context.env.DB);

  if (!isAdmin(session) && !Number.isInteger(session.userId)) {
    return json({ weekStart: null, lessons: [] });
  }

  const requestedToday = new URL(context.request.url).searchParams.get("today");
  const today = isDateKey(requestedToday) ? requestedToday : currentDateKey();
  const requestedWeekStart = new URL(context.request.url).searchParams.get(
    "weekStart",
  );
  const weekStart =
    (isDateKey(requestedWeekStart) ? weekStartKey(requestedWeekStart) : null) ??
    weekStartKey(today) ??
    weekStartKey(currentDateKey());
  const weekEnd = addDaysToKey(weekStart, 4);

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
         LEFT JOIN student_presence ON student_presence.student_id = users.id
         WHERE calendar_entries.lesson_date BETWEEN ? AND ?
           AND users.role = 'student'
         ORDER BY calendar_entries.lesson_date, users.class_time, users.display_name`,
      ).bind(weekStart, weekEnd)
    : context.env.DB.prepare(
        `SELECT ${lessonColumns}
         FROM calendar_entries
         JOIN users ON users.id = calendar_entries.student_id
         LEFT JOIN student_presence ON student_presence.student_id = users.id
         WHERE calendar_entries.lesson_date BETWEEN ? AND ?
           AND users.role = 'student'
           AND users.teacher_id = ?
         ORDER BY calendar_entries.lesson_date, users.class_time, users.display_name`,
      ).bind(weekStart, weekEnd, session.userId);

  const { results: lessons = [] } = await query.all();

  return json({ weekStart, lessons });
}
