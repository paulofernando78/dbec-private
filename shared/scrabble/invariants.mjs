const flattenTiles = (value) => {
  if (value === null || value === undefined) return [];
  if (Array.isArray(value)) return value.flatMap(flattenTiles);
  return [value];
};

export const inspectTileConservation = (collections) => {
  const tiles = flattenTiles(collections);
  const seen = new Set();
  const duplicateIds = new Set();

  for (const tile of tiles) {
    if (!tile || typeof tile.id !== "string") {
      throw new Error("Scrabble: foi encontrada uma peça sem ID.");
    }

    if (seen.has(tile.id)) duplicateIds.add(tile.id);
    else seen.add(tile.id);
  }

  return {
    total: tiles.length,
    unique: seen.size,
    duplicateIds: [...duplicateIds],
  };
};

export const assertTileConservation = (collections, expectedTotal) => {
  const result = inspectTileConservation(collections);

  if (result.duplicateIds.length) {
    throw new Error(
      `Scrabble: peças duplicadas: ${result.duplicateIds.join(", ")}.`,
    );
  }

  if (expectedTotal !== undefined && result.total !== expectedTotal) {
    throw new Error(
      `Scrabble: esperava ${expectedTotal} peças, mas encontrou ${result.total}.`,
    );
  }

  return result;
};
