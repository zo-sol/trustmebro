-- 카더라 통신 D1 schema

CREATE TABLE IF NOT EXISTS articles (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  title         TEXT    NOT NULL,
  body          TEXT    NOT NULL,
  reporter      TEXT    NOT NULL,
  image_url     TEXT,
  category      TEXT    NOT NULL DEFAULT 'society',
  lang          TEXT    NOT NULL DEFAULT 'ko',   -- ko | en | ru
  region        TEXT    NOT NULL DEFAULT 'XX',   -- ISO country from Cloudflare
  created_at    INTEGER NOT NULL,                -- unix seconds
  ups           INTEGER NOT NULL DEFAULT 0,
  downs         INTEGER NOT NULL DEFAULT 0,
  comment_count INTEGER NOT NULL DEFAULT 0,
  views         INTEGER NOT NULL DEFAULT 0,
  score         REAL    NOT NULL DEFAULT 0        -- reddit-style hot score
);

CREATE INDEX IF NOT EXISTS idx_articles_lang_score  ON articles(lang, score DESC);
CREATE INDEX IF NOT EXISTS idx_articles_lang_new     ON articles(lang, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_articles_cat          ON articles(lang, category, score DESC);

CREATE TABLE IF NOT EXISTS comments (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  article_id INTEGER NOT NULL,
  author     TEXT    NOT NULL,
  body       TEXT    NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_comments_article ON comments(article_id, created_at);

-- One vote per voter (hashed IP) per article.
CREATE TABLE IF NOT EXISTS votes (
  article_id INTEGER NOT NULL,
  voter      TEXT    NOT NULL,
  dir        INTEGER NOT NULL,        -- 1 or -1
  PRIMARY KEY (article_id, voter)
);
