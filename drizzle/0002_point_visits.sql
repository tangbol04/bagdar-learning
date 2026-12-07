CREATE TABLE IF NOT EXISTS point_visits (
  scope TEXT NOT NULL, point TEXT NOT NULL, kind TEXT NOT NULL, opened INTEGER NOT NULL,
  PRIMARY KEY(scope, point, kind)
);
