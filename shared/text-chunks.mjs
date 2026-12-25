/**
 * Trechos clicáveis do texto de um audiobook.
 *
 * O texto traz os pedaços que o aluno repete entre aspas retas, como
 * `"Sarah and Jessica", "are going to", "New Zealand"`. As aspas retas são só
 * marcação: o trecho falado é o texto entre elas, e as aspas tipográficas do
 * diálogo (“ ”) continuam fazendo parte da fala.
 *
 * A regra é compartilhada pelo app e pelos scripts de áudio, para a narração
 * nunca ser gerada com as aspas de marcação.
 */
const chunkPattern = /"([^"]*)"/g;

/**
 * Trechos do texto, ou `null` quando não há marcação.
 *
 * Texto fora das aspas só é aceito como a vírgula separadora: se sobrar
 * qualquer outra coisa, o texto inteiro é tratado como texto sem marcação, para
 * nenhuma palavra ser perdida por um erro de digitação.
 *
 * @param {string} value
 * @returns {string[] | null}
 */
export const textChunks = (value) => {
  const text = String(value ?? "");
  const chunks = [...text.matchAll(chunkPattern)]
    .map((match) => match[1].trim())
    .filter(Boolean);
  if (chunks.length === 0) return null;

  const leftover = text.replace(chunkPattern, "").replace(/[\s,]/g, "");
  return leftover ? null : chunks;
};

/**
 * Palavra isolada de um trecho, em minúsculas e sem pontuação nas pontas
 * (`“Look!”` → `look`, `holiday.` → `holiday`), ou `null` quando o trecho tem
 * mais de uma palavra. Serve para reaproveitar o MP3 do dicionário quando ele
 * existe; frases como `are going to` continuam no áudio próprio do chunk.
 *
 * @param {string} value
 * @returns {string | null}
 */
export const chunkWord = (value) => {
  const word = String(value ?? "")
    .trim()
    .replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
  if (!word || /\s/.test(word)) return null;
  return word.toLowerCase();
};

/**
 * Texto falado, sem as aspas de marcação: os trechos juntos quando existem.
 *
 * @param {string} value
 * @returns {string}
 */
export const chunkText = (value) =>
  textChunks(value)?.join(" ") ?? String(value ?? "").trim();
