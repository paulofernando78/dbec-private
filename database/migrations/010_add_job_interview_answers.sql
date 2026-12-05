CREATE TABLE IF NOT EXISTS job_interview_answers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  question_id TEXT NOT NULL,
  content TEXT NOT NULL DEFAULT '',
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (student_id, question_id)
);

CREATE INDEX IF NOT EXISTS idx_job_interview_answers_student
  ON job_interview_answers (student_id);
