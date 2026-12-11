-- Respostas do placement test, para o professor revisar acertos e erros.
ALTER TABLE placement_attempts ADD COLUMN answers_json TEXT NOT NULL DEFAULT '{}';
