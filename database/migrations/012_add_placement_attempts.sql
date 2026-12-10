CREATE TABLE IF NOT EXISTS placement_attempts (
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
);

CREATE INDEX IF NOT EXISTS idx_placement_attempts_created
  ON placement_attempts (created_at);