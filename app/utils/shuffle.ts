export const shuffle = <T>(items: T[]): T[] => {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
};

/** "All of the above"/"None of the above" só fazem sentido no fim da lista. */
const isPinnedOption = (text: string) =>
  /^(all|none) of the above\b/i.test(text.trim());

/**
 * Embaralha as opções de uma pergunta, mas mantém "All of the above" e
 * "None of the above" sempre por último, na ordem original.
 */
export const shuffleOptions = <T extends { option?: string }>(
  options: readonly T[],
): T[] => {
  const pinned = options.filter((option) =>
    isPinnedOption(option.option ?? ""),
  );
  const movable = options.filter(
    (option) => !isPinnedOption(option.option ?? ""),
  );

  return [...shuffle(movable), ...pinned];
};
