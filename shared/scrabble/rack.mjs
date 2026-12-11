import { RACK_SIZE } from "./constants.mjs";
import { shuffle } from "./rng.mjs";
import { createTileBag } from "./tiles.mjs";

// O saco é sempre tratado de forma imutável: as funções devolvem um novo saco
// e nunca alteram o array recebido. As peças em si já são congeladas.
export const createShuffledBag = (rngState) => {
  const result = shuffle(createTileBag(), rngState);
  return { bag: result.items, rngState: result.state };
};

export const drawTiles = (bag, count) => {
  if (!Number.isInteger(count) || count < 0) {
    throw new RangeError("Scrabble: a quantidade de peças precisa ser um inteiro não negativo.");
  }

  const remaining = [...bag];
  const tiles = [];
  const drawCount = Math.min(count, remaining.length);

  for (let index = 0; index < drawCount; index += 1) {
    tiles.push(remaining.pop());
  }

  return { bag: remaining, tiles };
};

export const refillRack = (rack, bag, rackSize = RACK_SIZE) => {
  if (!Number.isInteger(rackSize) || rackSize < 0) {
    throw new RangeError("Scrabble: o tamanho do rack precisa ser um inteiro não negativo.");
  }

  const needed = Math.max(0, rackSize - rack.length);
  const draw = drawTiles(bag, needed);

  return {
    rack: [...rack, ...draw.tiles],
    bag: draw.bag,
    drawn: draw.tiles,
  };
};

export const takeTilesFromRack = (rack, tileIds) => {
  if (!Array.isArray(tileIds) || tileIds.some((tileId) => typeof tileId !== "string")) {
    throw new TypeError("Scrabble: os IDs das peças precisam ser strings.");
  }

  if (new Set(tileIds).size !== tileIds.length) {
    throw new Error("Scrabble: uma peça não pode ser selecionada duas vezes.");
  }

  const tilesById = new Map(rack.map((tile) => [tile.id, tile]));
  const tiles = tileIds.map((tileId) => {
    const tile = tilesById.get(tileId);
    if (!tile) throw new Error(`Scrabble: a peça ${tileId} não está no rack.`);
    return tile;
  });

  const selectedIds = new Set(tileIds);
  return {
    rack: rack.filter((tile) => !selectedIds.has(tile.id)),
    tiles,
  };
};

export const addTilesToRack = (rack, tiles) => {
  const existingIds = new Set(rack.map((tile) => tile.id));
  for (const tile of tiles) {
    if (existingIds.has(tile.id)) {
      throw new Error(`Scrabble: a peça ${tile.id} já está no rack.`);
    }
    existingIds.add(tile.id);
  }

  return [...rack, ...tiles];
};

export const shuffleRack = (rack, rngState) => {
  const result = shuffle(rack, rngState);
  return { rack: result.items, rngState: result.state };
};

// Troca peças: devolve as selecionadas ao saco, embaralha o saco e compra a
// mesma quantidade. A regra "o saco precisa ter pelo menos 7 peças" é aplicada
// pela engine, não por este helper.
export const exchangeTiles = ({
  rack,
  bag,
  tileIds,
  rngState,
  rackSize = RACK_SIZE,
}) => {
  if (!Array.isArray(tileIds) || tileIds.length === 0) {
    throw new Error("Scrabble: escolha pelo menos uma peça para trocar.");
  }

  const taken = takeTilesFromRack(rack, tileIds);
  const shuffled = shuffle([...bag, ...taken.tiles], rngState);
  const needed = Math.max(0, rackSize - taken.rack.length);
  const draw = drawTiles(shuffled.items, needed);

  return {
    rack: [...taken.rack, ...draw.tiles],
    bag: draw.bag,
    returned: taken.tiles,
    drawn: draw.tiles,
    rngState: shuffled.state,
  };
};
