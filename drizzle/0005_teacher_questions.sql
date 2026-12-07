CREATE TABLE IF NOT EXISTS teacher_questions (
 id TEXT PRIMARY KEY,
 teacher TEXT NOT NULL,
 lesson TEXT NOT NULL,
 text TEXT NOT NULL,
 options TEXT NOT NULL,
 correct INTEGER NOT NULL CHECK(correct BETWEEN 0 AND 2),
 why TEXT NOT NULL,
 level TEXT NOT NULL,
 archived INTEGER NOT NULL DEFAULT 0,
 created INTEGER NOT NULL,
 FOREIGN KEY(teacher) REFERENCES real_accounts(scope)
);
CREATE INDEX IF NOT EXISTS teacher_questions_by_owner ON teacher_questions(teacher,lesson,archived,created);
