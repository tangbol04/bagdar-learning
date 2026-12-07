CREATE TABLE IF NOT EXISTS exam_sessions (
 id TEXT PRIMARY KEY, scope TEXT NOT NULL, lesson TEXT NOT NULL, teacher TEXT,
 layout TEXT NOT NULL, started INTEGER NOT NULL, expires INTEGER NOT NULL, submitted INTEGER,
 UNIQUE(scope,lesson)
);
