import assert from "node:assert/strict";
import { test } from "node:test";

import {
  addTilesToRack,
  assertTileConservation,
  createRngState,
  createShuffledBag,
  createTileBag,
  drawTiles,
  exchangeTiles,
  inspectTileConservation,
  refillRack,
  shuffleRack,
  takeTilesFromRack,
} from "./index.mjs";

test("createShuffledBag é determinístico e conserva as 100 peças", () => {
  const seed = createRngState("scramble-rack");
  const first = createShuffledBag(seed);
  const second = createShuffledBag(seed);
  const different = createShuffledBag(seed + 1);

  assert.deepEqual(first, second);
  assert.notDeepEqual(first.bag, different.bag);
  assert.equal(first.bag.length, 100);
  assert.deepEqual(inspectTileConservation([first.bag]), {
    total: 100,
    unique: 100,
    duplicateIds: [],
  });
});

test("drawTiles compra do fim do saco sem mutar a entrada", () => {
  const bag = createTileBag();
  const original = [...bag];
  const draw = drawTiles(bag, 7);

  assert.equal(draw.tiles.length, 7);
  assert.equal(draw.bag.length, 93);
  assert.deepEqual(bag, original);
  assert.equal(
    new Set([...draw.bag, ...draw.tiles].map((tile) => tile.id)).size,
    100,
  );
  assert.equal(drawTiles(bag, 0).tiles.length, 0);
  assert.equal(drawTiles(bag, 1000).tiles.length, 100);
  assert.throws(() => drawTiles(bag, -1), RangeError);
  assert.throws(() => drawTiles(bag, 1.5), RangeError);
});

test("refillRack completa o rack e devolve o saco restante", () => {
  const all = createTileBag();
  const rack = all.slice(0, 3);
  const bag = all.slice(3);
  const refilled = refillRack(rack, bag);

  assert.equal(refilled.rack.length, 7);
  assert.equal(refilled.drawn.length, 4);
  assert.equal(refilled.bag.length, 93);
  assert.deepEqual(refilled.rack.slice(0, 3), rack);
  assert.deepEqual(inspectTileConservation([refilled.rack, refilled.bag]), {
    total: 100,
    unique: 100,
    duplicateIds: [],
  });

  const full = refillRack(all.slice(0, 7), all.slice(7));
  assert.equal(full.drawn.length, 0);
  assert.equal(full.rack.length, 7);
});

test("takeTilesFromRack retira exatamente as peças pedidas", () => {
  const rack = createTileBag().slice(0, 7);
  const ids = rack.slice(0, 3).map((tile) => tile.id);
  const taken = takeTilesFromRack(rack, ids);

  assert.deepEqual(
    taken.tiles.map((tile) => tile.id),
    ids,
  );
  assert.equal(taken.rack.length, 4);
  assert.equal(inspectTileConservation([taken.rack, taken.tiles]).total, 7);
  assert.equal(
    taken.rack.some((tile) => ids.includes(tile.id)),
    false,
  );
  assert.throws(
    () => takeTilesFromRack(rack, ["tile-inexistente"]),
    /não está no rack/,
  );
  assert.throws(() => takeTilesFromRack(rack, [ids[0], ids[0]]), /duas vezes/);
});

test("exchangeTiles devolve, embaralha e compra a mesma quantidade", () => {
  const all = createTileBag();
  const rack = all.slice(0, 7);
  const bag = all.slice(7);
  const ids = rack.slice(0, 2).map((tile) => tile.id);
  const seed = createRngState("scramble-exchange");
  const result = exchangeTiles({
    rack,
    bag,
    tileIds: ids,
    rngState: seed,
  });

  assert.equal(result.rack.length, 7);
  assert.equal(result.bag.length, 93);
  assert.equal(result.returned.length, 2);
  assert.equal(result.drawn.length, 2);
  assert.deepEqual(
    result.returned.map((tile) => tile.id),
    ids,
  );
  assert.equal(
    result.drawn.some((tile) => ids.includes(tile.id)),
    false,
  );
  assert.deepEqual(inspectTileConservation([result.rack, result.bag]), {
    total: 100,
    unique: 100,
    duplicateIds: [],
  });
  assert.deepEqual(
    exchangeTiles({ rack, bag, tileIds: ids, rngState: seed }),
    result,
  );
  assert.throws(
    () => exchangeTiles({ rack, bag, tileIds: [], rngState: seed }),
    /pelo menos uma peça/,
  );
});

test("shuffleRack preserva as peças e é determinístico", () => {
  const rack = createTileBag().slice(0, 7);
  const seed = createRngState("scramble-shuffle-rack");
  const first = shuffleRack(rack, seed);
  const second = shuffleRack(rack, seed);

  assert.deepEqual(first, second);
  assert.deepEqual(
    [...first.rack].map((tile) => tile.id).sort(),
    [...rack].map((tile) => tile.id).sort(),
  );
  assert.deepEqual([...rack].map((tile) => tile.id), rack.map((tile) => tile.id));
});

test("addTilesToRack recusa peças repetidas", () => {
  const all = createTileBag();
  const rack = all.slice(0, 3);
  const added = addTilesToRack(rack, all.slice(3, 5));

  assert.equal(added.length, 5);
  assert.throws(() => addTilesToRack(added, [added[0]]), /já está no rack/);
});

test("a conservação detecta peças duplicadas e total errado", () => {
  const bag = createTileBag();
  const inspection = assertTileConservation([bag], 100);

  assert.equal(inspection.total, 100);
  assert.equal(inspection.unique, 100);

  assert.throws(() => assertTileConservation([bag, [bag[0]]], 100), /duplicadas/);
  assert.throws(() => assertTileConservation([bag], 99), /esperava 99/);

  const nested = inspectTileConservation([bag.slice(0, 99), [[bag[99]]]]);
  assert.equal(nested.total, 100);
  assert.deepEqual(nested.duplicateIds, []);
});
