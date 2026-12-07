-- Preço por hora/aula do aluno. Usado no cadastro (Student Registration) e no
-- total em reais do calendário (número de aulas × preço da aula).
--
-- Esta migration apenas adiciona uma coluna a users; nenhuma tabela de
-- progresso é tocada.

ALTER TABLE users
  ADD COLUMN lesson_price REAL NOT NULL DEFAULT 0
  CHECK (lesson_price >= 0);