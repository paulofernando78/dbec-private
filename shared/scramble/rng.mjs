// O estado do RNG é um único uint32 serializável. Guardar o estado (e não uma
// instância de classe) permite salvar a partida e reproduzir a mesma sequência
// no Durable Object e nos testes.

const UINT32_MAX = 0xffffffff;

const hashSeed = (seed) => {
  let hash = 0x811c9dc5;

  for (let index = 0; index < seed.length; index += 1) {
    hash ^= seed.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }

  return hash >>> 0;
};

export const normalizeSeed = (seed) => {
  if (typeof seed === "number" && Number.isFinite(seed)) {
    return Math.trunc(seed) >>> 0;
  }

  return hashSeed(String(seed));
};

export const createRngState = (seed) => normalizeSeed(seed);

export const nextRandom = (state) => {
  const nextState = (Number(state) + 0x6d2b79f5) >>> 0;
  let value = nextState;

  value = Math.imul(value ^ (value >>> 15), value | 1);
  value ^= value + Math.imul(value ^ (value >>> 7), value | 61);

  return {
    state: nextState,
    value: ((value ^ (value >>> 14)) >>> 0) / (UINT32_MAX + 1),
  };
};

export const randomInt = (state, maxExclusive) => {
  if (!Number.isInteger(maxExclusive) || maxExclusive <= 0) {
    throw new RangeError("Scramble: maxExclusive precisa ser um inteiro positivo.");
  }

  const step = nextRandom(state);

  return {
    state: step.state,
    value: Math.floor(step.value * maxExclusive),
  };
};

export const shuffle = (items, state) => {
  const result = [...items];
  let nextState = normalizeSeed(state);

  for (let index = result.length - 1; index > 0; index -= 1) {
    const step = randomInt(nextState, index + 1);
    nextState = step.state;

    const swapIndex = step.value;
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }

  return { items: result, state: nextState };
};
