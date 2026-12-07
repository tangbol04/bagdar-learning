CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, scope TEXT NOT NULL, role TEXT NOT NULL, expires INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS profiles (scope TEXT PRIMARY KEY, teacher TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS visits (scope TEXT NOT NULL, lesson TEXT NOT NULL, visited INTEGER NOT NULL, PRIMARY KEY(scope, lesson));
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS attempts (id TEXT PRIMARY KEY, scope TEXT NOT NULL, lesson TEXT NOT NULL, teacher TEXT, score INTEGER NOT NULL, result TEXT NOT NULL, submitted INTEGER NOT NULL);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS attempts_scope_idx ON attempts(scope, submitted);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS assignments (id TEXT PRIMARY KEY, scope TEXT NOT NULL, teacher TEXT NOT NULL, lesson TEXT NOT NULL, title TEXT NOT NULL, note TEXT NOT NULL, created INTEGER NOT NULL);
