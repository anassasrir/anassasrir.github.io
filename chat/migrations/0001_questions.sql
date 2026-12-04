-- Anonymized log of the questions: no IP, no user agent; purged after 30 days
CREATE TABLE IF NOT EXISTS questions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL,
  lang TEXT NOT NULL,
  page TEXT,
  question TEXT NOT NULL,
  status TEXT NOT NULL,
  sources TEXT NOT NULL,
  latency_ms INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS questions_created_at ON questions (created_at);

-- Questions of the day, to stay below the free quota
CREATE TABLE IF NOT EXISTS usage (
  day TEXT PRIMARY KEY,
  count INTEGER NOT NULL
);
