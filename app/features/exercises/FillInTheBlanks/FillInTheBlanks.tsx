import { useEffect, useState, type ChangeEvent } from "react";

import { Card } from "@/components/ui/Card";
import { Audio } from "@/components/ui/Audio";
import { Button } from "@/components/ui/Button";

import { Check, Eye, EyeClosed, RotateCcw } from "lucide-react";
import { recordExerciseAttempt } from "@/utils/student-report";

type FillBlankBlockItem = {
  text?: string;
  blank?: string | string[];
  placeholder?: string;
};

type FillBlankBlock = {
  lineBreak?: boolean;
  block?: FillBlankBlockItem[];
};

type FillInTheBlanksExercise = {
  description?: string;
  blocks?: FillBlankBlock[];
};

type FillInTheBlanksProps = {
  showWordBank?: boolean;
  instruction: string;
  numbered?: boolean;
  exercise?: FillInTheBlanksExercise;
  onCompletionChange?: (complete: boolean) => void;
};

const shuffleItems = (items: string[]) => {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [
      shuffled[randomIndex],
      shuffled[index],
    ];
  }

  return shuffled;
};

const getWordBankItems = (
  descriptionText: string | undefined,
  blocks: FillBlankBlock[],
) => {
  if (typeof descriptionText === "string" && descriptionText.includes("•")) {
    return descriptionText
      .split("•")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return blocks.flatMap((bs) =>
    (bs.block || []).flatMap((b) => {
      if (!b.blank) return [];

      const word = Array.isArray(b.blank) ? b.blank[0] : b.blank;
      return typeof word === "string" && word.trim() ? [word] : [];
    }),
  );
};

const buildDescription = (
  descriptionText: string | undefined,
  blocks: FillBlankBlock[],
) => {
  const items = getWordBankItems(descriptionText, blocks);

  if (items.length === 0) {
    return typeof descriptionText === "string" ? descriptionText : "";
  }

  // Palavras repetidas aparecem uma vez só no banco.
  return shuffleItems([...new Set(items)]).join(" • ");
};

export const FillInTheBlanks = ({
  showWordBank = true,
  instruction,
  numbered = true,
  exercise,
  onCompletionChange,
}: FillInTheBlanksProps) => {
  const descriptionText = exercise?.description;
  const rawBlocks = exercise?.blocks;
  const blocks = Array.isArray(rawBlocks) ? rawBlocks : [];
  const blocksSignature = JSON.stringify(rawBlocks ?? []);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [checked, setChecked] = useState(false);
  const [showAnswers, setShowAnswers] = useState(false);
  const [totalScore, setTotalScore] = useState(0);
  const [description, setDescription] = useState<string>("");
  const [crossWords, setCrossWords] = useState<string[]>([]);

  const normalizeAnswer = (value: string | undefined) =>
    String(value ?? "")
      .trim()
      // .toLowerCase()
      .replaceAll("’", "'")
      .replaceAll("‘", "'");

  useEffect(() => {
    const nextBlocks = Array.isArray(rawBlocks) ? rawBlocks : [];

    setAnswers({});
    setResults({});
    setChecked(false);
    setShowAnswers(false);
    setTotalScore(0);
    setCrossWords([]);
    setDescription(
      showWordBank ? buildDescription(descriptionText, nextBlocks) : "",
    );
  }, [descriptionText, blocksSignature, showWordBank]);

  if (!exercise || !rawBlocks) {
    return null;
  }

  const toggleWords = (word: string) => {
    setCrossWords((prev) =>
      prev.includes(word) ? prev.filter((w) => w !== word) : [...prev, word],
    );
  };

  const handleCheck = () => {
    let score = 0;
    const newResults: Record<string, boolean> = {};
    const correctWords: string[] = [];

    blocks.forEach((bs, bsIndex) => {
      (bs.block || []).forEach((b, bIndex) => {
        if (!b.blank) return;

        const key = `${bsIndex}-${bIndex}`;

        const user = normalizeAnswer(answers[key]);

        const acceptedAnswers = Array.isArray(b.blank) ? b.blank : [b.blank];

        const correctAnswers = acceptedAnswers.map((answer) =>
          normalizeAnswer(answer),
        );

        const isCorrect = correctAnswers.includes(user);

        newResults[key] = isCorrect;

        if (isCorrect) {
          score++;

          const matchedAnwer = acceptedAnswers.find(
            (answer) => normalizeAnswer(answer) === user,
          );

          if (matchedAnwer) {
            correctWords.push(matchedAnwer.trim());
          }
        }
      });
    });

    setResults(newResults);
    setTotalScore(score);
    setCrossWords(correctWords)
    setChecked(true);
    onCompletionChange?.(totalBlanks > 0 && score === totalBlanks);
    recordExerciseAttempt(`${instruction} · ${blocks[0]?.block?.find((item) => item.text)?.text ?? ""}`, blocks.flatMap((block, blockIndex) =>
      (block.block || []).flatMap((item, itemIndex) => {
        if (!item.blank) return [];
        const key = `${blockIndex}-${itemIndex}`;
        return [{
          question: (block.block || []).map((part) => part.blank ? "___" : part.text || "").join("").slice(0, 500),
          response: answers[key]?.trim() || "No answer",
          correctAnswer: (Array.isArray(item.blank) ? item.blank : [item.blank]).join(" / "),
          correct: newResults[key],
        }];
      }),
    ));
  };

  const handleReset = () => {
    setAnswers({});
    setResults({});
    setChecked(false);
    setShowAnswers(false);
    setTotalScore(0);
    setCrossWords([]);
    setDescription(
      showWordBank ? buildDescription(descriptionText, blocks) : "",
    );
    onCompletionChange?.(false);
  };

  const totalBlanks = blocks.reduce((acc, bs) => {
    return acc + (bs.block || []).filter((b) => b.blank).length;
  }, 0);

  return (
    <div className="flex flex-col gap-4 mb-4">
      <p className="font-bold">{instruction}</p>
      {showWordBank && description && (
        <Card maxContent>
          <div className="flex flex-wrap">
            {description.split("•").map((word, index, arr) => {
              const trimmed = word.trim();

              return (
                <div key={`${trimmed}-${index}`} className="flex items-center">
                  <button
                    type="button"
                    onClick={() => toggleWords(trimmed)}
                    className={`cursor-pointer select-none ${
                      crossWords.includes(trimmed)
                        ? "line-through text-gray-400"
                        : ""
                    }`}
                  >
                    {trimmed}
                  </button>

                  {index < arr.length - 1 && (
                    <span className="mx-2 text-gray-500">•</span>
                  )}
                </div>
              );
            })}
          </div>
        </Card>
      )}

      <div className="grid gap-2">
        {blocks.map((bs, bsIndex) => {
          const blankIndex = (bs.block || []).findIndex((item) => item.blank);

          const blankKey = `${bsIndex}-${blankIndex}`;

          const audioSentence = (bs.block || [])
            .map((item) => {
              if (item.text !== undefined) {
                return item.text;
              }

              if (Array.isArray(item.blank)) {
                return item.blank[0];
              }

              return item.blank;
            })
            .join("");

          return (
            <div key={bsIndex} className="block">
              <div className="flex items-start gap-1 rounded-xl bg-white p-4">
                {checked && results[blankKey] && audioSentence && (
                  <Audio src={audioSentence} className="mt-[0.38rem]" />
                )}

                <div className="ml-1 min-w-0 flex-1 leading-relaxed">
                  {(bs.block || []).map((b, bIndex) => {
                    const key = `${bsIndex}-${bIndex}`;

                    const maxLength = b.blank
                      ? Array.isArray(b.blank)
                        ? Math.max(...b.blank.map((answer) => answer.length))
                        : b.blank.length
                      : 2;

                    return (
                      <span key={key} className="inline">
                        {numbered && bIndex === 0 && (
                          <span>{bsIndex + 1}. </span>
                        )}

                        {b.text && <span>{b.text}</span>}

                        {b.blank && (
                          <input
                            type="text"
                            placeholder={b.placeholder}
                            value={
                              showAnswers
                                ? Array.isArray(b.blank)
                                  ? b.blank[0]
                                  : b.blank
                                : answers[key] || ""
                            }
                            readOnly={showAnswers}
                            onChange={(event: ChangeEvent<HTMLInputElement>) =>
                              {
                                onCompletionChange?.(false);
                                setAnswers((previous) => ({
                                  ...previous,
                                  [key]: event.target.value,
                                }));
                              }
                            }
                            className={[
                              "font-mono text-gray-900 box-content mx-1.25 mb-0.5 px-1 py-0.5 border rounded-lg",
                              "focus:outline-none focus:border-slate-400",
                              showAnswers
                                ? "border-green-300 bg-green-100"
                                : checked
                                ? results[key]
                                  ? "border-green-200 bg-green-100"
                                  : "border-red-200 bg-red-100"
                                : "border-slate-300 bg-white",
                            ]
                              .filter(Boolean)
                              .join(" ")}
                            style={{ width: `${Math.max(maxLength, 2)}ch` }}
                          />
                        )}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <span>
        Score: {totalScore} out of {totalBlanks}
      </span>

      <div className="flex gap-2 mb-2">
        <Button variant="check" icon={<Check />} onClick={handleCheck} />
        <Button
          variant="answer"
          ariaLabel={showAnswers ? "Ocultar respostas" : "Mostrar respostas"}
          icon={showAnswers ? <EyeClosed /> : <Eye />}
          onClick={() => setShowAnswers((current) => !current)}
        />
        <Button variant="reset" icon={<RotateCcw />} onClick={handleReset} />
      </div>
    </div>
  );
};
