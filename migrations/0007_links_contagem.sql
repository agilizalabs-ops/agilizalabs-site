CREATE TABLE IF NOT EXISTS links_contagem (
  pagina TEXT NOT NULL,
  dia TEXT NOT NULL,
  origem TEXT NOT NULL,
  acao TEXT NOT NULL,
  total INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (pagina, dia, origem, acao)
);
