CREATE TABLE IF NOT EXISTS cpp_submissions (id TEXT PRIMARY KEY, scope TEXT NOT NULL, teacher TEXT NOT NULL, code TEXT NOT NULL, explanation TEXT NOT NULL, report TEXT NOT NULL, submitted INTEGER NOT NULL, final_score INTEGER, comment TEXT, reviewed INTEGER);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS cpp_submissions_scope_idx ON cpp_submissions(scope, teacher, submitted);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS cpp_trace (id TEXT PRIMARY KEY, scope TEXT NOT NULL, teacher TEXT NOT NULL, code TEXT NOT NULL, event TEXT NOT NULL, checked INTEGER NOT NULL, passed INTEGER, total INTEGER, submission_id TEXT);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS cpp_trace_scope_idx ON cpp_trace(scope, teacher, checked);
