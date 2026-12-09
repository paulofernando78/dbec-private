/**
 * Modelos que o AI Tutor pode chamar no OpenRouter.
 *
 * A lista é fechada de propósito: `OPENROUTER_MODELS` vem de uma variável de
 * ambiente, e um erro de digitação não deve transformar o tutor em uma conta
 * aberta para qualquer modelo pago. O DeepSeek V4.1 Flash entra como exceção
 * explícita porque é o modelo escolhido para o tutor e custa na ordem de
 * US$0,001 por milhão de tokens de entrada.
 */
export const deepSeekTutorModel = "deepseek/deepseek-v4.1-flash";

export const tutorModelAllowed = (model) =>
  model === "openrouter/free" ||
  model === deepSeekTutorModel ||
  model.endsWith(":free");

export const defaultTutorModels = "openrouter/free";

export const tutorModelsError =
  "OPENROUTER_MODELS deve conter apenas openrouter/free, deepseek/deepseek-v4.1-flash ou modelos terminados em :free.";

/**
 * Converte a variável de ambiente em uma lista de modelos válidos, mantendo a
 * ordem configurada (o primeiro que responder é o usado).
 *
 * @param {string | undefined} value
 * @returns {string[]}
 */
export const parseTutorModels = (value) =>
  (value?.trim() || defaultTutorModels)
    .split(",")
    .map((model) => model.trim())
    .filter((model) => model && tutorModelAllowed(model));
