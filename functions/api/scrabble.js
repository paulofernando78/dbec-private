import { readCookie, verifySession } from "../_auth.js";

export async function onRequestPost(context) {
  const session = await verifySession(
    readCookie(context.request, "dbec_session"),
    context.env.SESSION_SECRET,
  );
  if (!session) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }
  if (!context.env.SCRABBLE_REALTIME) {
    return Response.json(
      { error: "SCRABBLE_REALTIME binding is not configured." },
      { status: 503 },
    );
  }

  const body = await context.request.json().catch(() => ({}));
  const playerId =
    session.role === "teacher"
      ? `teacher:${session.username}`
      : `student:${session.studentId}`;
  let playerName = session.username;

  if (session.role === "student" && context.env.DB) {
    const profile = await context.env.DB.prepare(
      "SELECT display_name FROM users WHERE student_slug = ? AND role = 'student'",
    )
      .bind(session.studentId)
      .first();
    if (profile?.display_name) playerName = profile.display_name;
  }

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const [random] = crypto.getRandomValues(new Uint32Array(1));
    const code = String(10_000 + (random % 90_000));
    const room = context.env.SCRABBLE_REALTIME.get(
      context.env.SCRABBLE_REALTIME.idFromName(code),
    );
    const response = await room.fetch("https://scrabble.internal/create", {
      method: "POST",
      headers: {
        "X-DBEC-Player-Id": playerId,
        "X-DBEC-Player-Name": playerName,
        "X-DBEC-Role": session.role,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        botCount: body.botCount,
        botLevel: body.botLevel,
      }),
    });

    if (response.ok) return Response.json({ code });
    if (response.status !== 409) {
      return Response.json(
        {
          error:
            (await response.json().catch(() => null))?.error ??
            "The room could not be created.",
        },
        { status: response.status },
      );
    }
  }

  return Response.json(
    { error: "Could not find an available room code. Try again." },
    { status: 503 },
  );
}
