CREATE TABLE IF NOT EXISTS real_accounts (
 scope TEXT PRIMARY KEY,
 email TEXT NOT NULL,
 name TEXT NOT NULL,
 role TEXT NOT NULL DEFAULT 'student' CHECK(role IN ('student','teacher','admin')),
 created INTEGER NOT NULL,
 last_seen INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS real_accounts_by_role ON real_accounts(role, name);
CREATE TABLE IF NOT EXISTS real_sessions (
 token TEXT PRIMARY KEY,
 scope TEXT NOT NULL,
 expires INTEGER NOT NULL,
 FOREIGN KEY(scope) REFERENCES real_accounts(scope) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS real_sessions_by_scope ON real_sessions(scope,expires);
CREATE TABLE IF NOT EXISTS real_assignments (
 id TEXT PRIMARY KEY, teacher TEXT NOT NULL, student TEXT,
 lesson TEXT NOT NULL, title TEXT NOT NULL, note TEXT NOT NULL, created INTEGER NOT NULL, due INTEGER,
 FOREIGN KEY(teacher) REFERENCES real_accounts(scope),
 FOREIGN KEY(student) REFERENCES real_accounts(scope)
);
CREATE INDEX IF NOT EXISTS real_assignments_by_teacher ON real_assignments(teacher,student,created);
CREATE INDEX IF NOT EXISTS profiles_by_teacher ON profiles(teacher,scope);
CREATE TABLE IF NOT EXISTS role_log (
 id TEXT PRIMARY KEY, admin TEXT NOT NULL, account TEXT NOT NULL, new_role TEXT NOT NULL, changed INTEGER NOT NULL
);
