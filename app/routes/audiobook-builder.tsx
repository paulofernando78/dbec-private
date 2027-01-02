import {
  type AudiobookBlock,
  type AudiobookSection,
  type AudiobookSentence,
} from "@/data/skills/listening/audiobooks/index";

import { useSession } from "@/hooks/useSession";
import { useEffect, useState } from "react";

import { Navigate, useNavigate, useParams } from "react-router";

import { MediaWrapper } from "@/components/content/MediaWrapper";
import { AudiobookQuestions } from "@/components/content/AudiobookQuestions";
import { AudioSequencePlayer } from "@/components/content/AudioSequencePlayer";
import { FlipCards } from "@/components/content/FlipCards";
import { InlineRichContent } from "@/components/content/InlineRichContent";
import { PageHeader } from "@/components/content/PageHeader";
import { StepPills } from "@/components/content/StepPills";
import { TableOfContents } from "@/components/content/TableOfContents";
import { AudioPlayer } from "@/components/ui/AudioPlayer";
import {
  audiobooks,
  audiobookPreview,
  availableAudiobookSlugs,
  type AudiobookSlug,
} from "@/data/skills/listening/audiobooks/index";
import {
  getAudiobookSectionProgress,
  setAudiobookSectionCompleted,
} from "@/utils/audiobook-progress";
import { Checkbox } from "@/components/ui/Checkbox";

import { type ContentValue, type RichContent } from "@/helpers/content";
import { Surface } from "@/components/ui/Surface";

const extractPlainText = (value: unknown): string => {
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }
  if (Array.isArray(value)) {
    return value.map(extractPlainText).join("");
  }
  if (value && typeof value === "object") {
    const token = value as ContentValue & { parts?: unknown };
    if (token.parts) return extractPlainText(token.parts);
    if ("lineBreak" in token && token.lineBreak) return " ";
    return typeof token === "object" ? (token.part ?? "") : "";
  }
  return "";
};

const inlineContent = (value: unknown): RichContent | string => {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value as RichContent;
  if (value && typeof value === "object") return [value as ContentValue];
  return "";
};

function SectionImage({
  section,
  className = "",
}: {
  section: Pick<
    AudiobookSection,
    "r2" | "imageAlt" | "localMedia" | "mediaPosition"
  >;
  className?: string;
}) {
  const [missing, setMissing] = useState(false);
  const isFullWidth =
    section.mediaPosition === "top" || section.mediaPosition === "bottom";

  return (
    <div
      className={`w-full overflow-hidden rounded-xl ${isFullWidth ? "" : "sm:w-60 sm:shrink-0"} ${className}`}
    >
      {missing ? (
        <Surface className="grid min-h-48 place-items-center text-center text-sm text-slate-500!">
          Add image to
          <br />
          {section.localMedia}
        </Surface>
      ) : (
        <img
          src={section.r2}
          alt={section.imageAlt ?? ""}
          loading="lazy"
          onError={() => setMissing(true)}
          className="mx-auto block h-auto w-full rounded-xl object-contain"
        />
      )}
    </div>
  );
}

const chapterImageSize = "mx-auto sm:max-w-[calc(35%+16rem)]";

const segmentContent = (text: string | RichContent): RichContent =>
  typeof text === "string" ? [text] : [...text];

const sentenceContent = (sentence: AudiobookSentence): RichContent =>
  sentence.segments && sentence.segments.length > 0
    ? sentence.segments.flatMap((segment, index) =>
        index === 0
          ? segmentContent(segment.text)
          : [" ", ...segmentContent(segment.text)],
      )
    : [sentence.text];

const sentencesToProse = (
  sentences: readonly AudiobookSentence[],
): RichContent =>
  sentences.flatMap((sentence, index) => {
    const content = sentenceContent(sentence);
    if (index === 0) return content;
    return [sentence.newParagraph ? "\n\n" : " ", ...content];
  });

const getSectionBlocks = (
  section: AudiobookSection,
): readonly AudiobookBlock[] => {
  // Seções com frases derivam o texto de "Listen" das próprias frases; `prose`
  // fica só como override quando há formatação rica que não vem dos segmentos.
  if (section.prose !== undefined) {
    return typeof section.prose === "string"
      ? [{ text: section.prose }]
      : section.prose;
  }

  return section.sentences && section.sentences.length > 0
    ? [{ text: sentencesToProse(section.sentences) }]
    : [];
};

const sectionHasListenContent = (section: AudiobookSection) =>
  getSectionBlocks(section).length > 0 ||
  Boolean(
    section.r2 || section.r2Audio || (section.sentences?.length ?? 0) > 0,
  );

const getSectionNarration = (section: AudiobookSection) =>
  getSectionBlocks(section)
    .flatMap((block) => {
      if (!("text" in block) || block.text === undefined) return [];
      return [extractPlainText(block.text)];
    })
    .join("\n");

const retellIntro =
  "Look at each picture and retell that part of the story, then flip the card to check.";


export default function ListeningBookPage() {
  const { book, section: sectionId } = useParams();
  const navigate = useNavigate();
  const audiobook = book
    ? audiobooks[book as keyof typeof audiobooks]
    : undefined;
  const session = useSession();
  const [completedSections, setCompletedSections] = useState<
    Record<string, boolean>
  >({});
  const isAuthenticated = session === undefined ? null : Boolean(session);
  const isPreview = book === audiobookPreview.slug;
  const isLocalDraft =
    import.meta.env.DEV &&
    (book === "treasure-island" || book === "tinkers-island");

  useEffect(() => {
    if (audiobook)
      setCompletedSections(getAudiobookSectionProgress(audiobook.slug));
  }, [audiobook]);

  if (
    !audiobook ||
    !availableAudiobookSlugs.has(audiobook.slug as AudiobookSlug)
  ) {
    return <Navigate to="/audiobooks" replace />;
  }

  if (!isPreview && !isLocalDraft && isAuthenticated !== true) {
    return isAuthenticated === null ? null : (
      <Navigate to="/audiobooks" replace />
    );
  }

  const audiobookSections: readonly AudiobookSection[] = audiobook.sections;
  // No livro de preview, o áudio fica aberto em todas as seções para o aluno poder testar sem login.
  const audioLocked = !isAuthenticated && !isPreview;
  // Player único acima das pílulas: toca a fala corrida de cada seção em sequência (os clipes rápidos das frases nas páginas com frases, o MP3 da seção nas demais), sem parar entre uma página e a seguinte. Seções sem narração, como o Retell, ficam de fora.
  const wholeBookPlaylist = audiobookSections.flatMap((section) => {
    if (section.retell) return [];
    const sectionSentences = section.sentences ?? [];
    if (sectionSentences.length > 0) {
      return sectionSentences.map((sentence) => ({
        src: sentence.audio,
        fallbackText: sentence.text,
      }));
    }
    if (!section.r2Audio) return [];
    return [
      {
        src: section.r2Audio,
        fallbackText: getSectionNarration(section),
      },
    ];
  });
  const unitSectionGroups = [
    { prefix: "page-", name: "Page" },
    { prefix: "chapter-", name: "Chapter" },
    { prefix: "act-", name: "Act" },
  ] as const;
  const sectionUnit = (sectionId: string) => {
    for (const group of unitSectionGroups) {
      const ids = audiobookSections
        .filter((item) => item.id.startsWith(group.prefix))
        .map((item) => item.id);
      const position = ids.indexOf(sectionId);
      if (position >= 0) {
        return {
          short: `${group.name} ${position + 1}`,
          count: `of ${ids.length}`,
        };
      }
    }
    return undefined;
  };
  const sectionShortLabel = (section: AudiobookSection) =>
    sectionUnit(section.id)?.short ?? section.title;
  const basePath = `/audiobooks/${audiobook.slug}`;
  const goToSection = (id: string) => navigate(`${basePath}/${id}`);
  // A página "Full Audio" entra entre Summary e Page 1, como as demais páginas.
  const fullAudioSectionId = "full-audio";
  const stepItems = audiobookSections.flatMap((section, index) => {
    const unit = sectionUnit(section.id);
    const item = {
      id: section.id,
      label: unit?.short ?? section.title,
      meta: unit?.count,
    };
    return index === 0
      ? [item, { id: fullAudioSectionId, label: "Full Audio" }]
      : [item];
  });
  const renderSection = (section: AudiobookSection) => {
    const blocks = getSectionBlocks(section);
    const narration = getSectionNarration(section);

    const openingImage = blocks[0]?.r2 ? blocks[0] : undefined;
    const pageLabel = sectionShortLabel(section);
    const questions = section.questions ?? [];
    const answers = section.answers ?? [];
    const sentences = section.sentences ?? [];
    // A fala corrida (prose) junta os clipes rápidos das frases em sequência;
    // seções sem frases usam o MP3 próprio da seção.
    const audioSources =
      sentences.length > 0
        ? sentences.map((sentence) => ({
            src: sentence.audio,
            fallbackText: sentence.text,
          }))
        : section.r2Audio
          ? [section.r2Audio]
          : [];

    const hasListen = sectionHasListenContent(section);
    const isSummaryOrIntroduction =
      section.id === "summary" || section.id === "introduction";

    return (
      <article key={section.id} id={section.id} className="flex flex-col gap-4">
        {hasListen && (
          <Surface
            id="listen"
            title={isSummaryOrIntroduction ? undefined : "Listen"}
            className="scroll-mt-20"
          >
            {openingImage && (
              <div className="rounded-lg bg-(--white)">
                <SectionImage
                  section={{ ...openingImage, mediaPosition: "top" }}
                  className={chapterImageSize}
                />
              </div>
            )}

            <div className={`@container ${openingImage ? "mt-3" : ""}`}>
              <MediaWrapper
                mediaPosition={section.mediaPosition ?? "right"}
                className="@max-[34rem]:flex-col!"
              >
                {section.r2 && (
                  <MediaWrapper.Item>
                    <SectionImage section={section} />
                  </MediaWrapper.Item>
                )}
                <MediaWrapper.Content className="min-w-0 flex-1">
                  <div>
                    {!section.retell && audioSources.length > 0 && (
                      <div className="sticky top-0 z-10">
                        <AudioPlayer
                          src={audioSources}
                          fallbackText={narration}
                          locked={audioLocked}
                          ariaLabel={`${audioLocked ? "Log in to play" : "Play"} ${audiobook.title}: ${section.title}`}
                          background="background"
                          showSpeedControl={false}
                        />
                      </div>
                    )}
                    {(openingImage ? blocks.slice(1) : blocks).length > 0 && (
                      <div className="space-y-2 rounded-lg bg-(--white) p-3 text-lg leading-8">
                        {(openingImage ? blocks.slice(1) : blocks).map(
                          (block, index) => {
                            if (block.r2) {
                              return (
                                <SectionImage
                                  key={index}
                                  section={{ ...block, mediaPosition: "top" }}
                                  className={chapterImageSize}
                                />
                              );
                            }

                            const blockText =
                              "text" in block ? block.text : undefined;

                            return (
                              <p key={index} className="whitespace-pre-line">
                                <InlineRichContent
                                  value={inlineContent(blockText)}
                                />
                              </p>
                            );
                          },
                        )}
                      </div>
                    )}
                  </div>
                </MediaWrapper.Content>
              </MediaWrapper>
              {section.footnotes && section.footnotes.length > 0 && (
                <aside
                  className="mt-3 rounded-lg bg-(--white) p-3"
                  aria-label="Footnotes"
                >
                  <h3 className="mb-2 text-lg font-black">Footnotes</h3>
                  <ol className="list-inside list-decimal space-y-2 text-sm leading-6">
                    {section.footnotes.map((note, index) => (
                      <li key={index}>{note}</li>
                    ))}
                  </ol>
                </aside>
              )}
            </div>
          </Surface>
        )}

        {sentences.length > 0 && (
          <Surface
            id="sentence-by-sentence"
            title="Sentence by Sentence"
            className="scroll-mt-20"
          >
            <AudioSequencePlayer
              sentences={sentences}
              connectedSpeech={audiobook.level === "starter"}
            />
          </Surface>
        )}

        {questions.length > 0 && (
          <Surface
            id="answer"
            title="Answer"
            className="scroll-mt-20"
            inset
          >
            <AudiobookQuestions
              key={`${audiobook.slug}/${section.id}`}
              questions={questions}
              answers={answers}
            />
          </Surface>
        )}

        {section.retell && (
          <div className="rounded-lg bg-(--white) p-3">
            <p className="mb-4">{retellIntro}</p>
            <FlipCards
              cards={section.retell.cards.map((card) => ({
                frontImg: card.img,
                frontAlt: card.alt,
                backContent: card.summary,
                className: "aspect-3/4!",
              }))}
            />
          </div>
        )}
        <Surface>
          <div className="flex items-center gap-2 rounded-lg bg-(--white) p-3 text-left text-sm font-bold">
            <Checkbox
              ariaLabel={`${pageLabel} done`}
              checked={Boolean(completedSections[section.id])}
              onCheckedChange={(completed) => {
                setCompletedSections((current) => ({
                  ...current,
                  [section.id]: completed,
                }));
                setAudiobookSectionCompleted(
                  audiobook.slug,
                  section.id,
                  completed,
                );
              }}
            />
            <span>{pageLabel} done</span>
          </div>
        </Surface>
      </article>
    );
  };

  // Sem seção na URL: abre direto na primeira página (Summary), sem índice.
  if (!sectionId) {
    return <Navigate to={`${basePath}/${audiobookSections[0].id}`} replace />;
  }

  const isFullAudioPage = sectionId === fullAudioSectionId;
  const sectionIndex = isFullAudioPage
    ? -1
    : audiobookSections.findIndex((section) => section.id === sectionId);
  const current = isFullAudioPage ? undefined : audiobookSections[sectionIndex];

  if (!current && !isFullAudioPage) return <Navigate to={basePath} replace />;

  const pageTitle = isFullAudioPage ? "Full Audio" : current!.title;
  const tableOfContentsItems = current
    ? [
        ...(sectionHasListenContent(current)
          ? [{ href: "listen", label: "Listen" }]
          : []),
        ...((current.sentences?.length ?? 0) > 0
          ? [{ href: "sentence-by-sentence", label: "Sentence by Sentence" }]
          : []),
        ...((current.questions?.length ?? 0) > 0
          ? [{ href: "answer", label: "Answer" }]
          : []),
      ]
    : [];

  return (
    <div>
      <PageHeader
        eyebrow="Skills • Listening • Audiobooks"
        title={audiobook.title}
        trail={[
          { label: "Audiobooks", to: "/audiobooks" },
          { label: audiobook.title, to: basePath },
        ]}
        trailTitle={pageTitle}
      />

      <div className="flex flex-col gap-4">
        <header className="grid grid-cols-2 overflow-hidden rounded-xl border border-slate-300 max-[560px]:grid-cols-1">
          <div className="bg-gray-200 p-4">
            <p className="text-xs font-bold uppercase text-orange-700">
              Audiobook
            </p>
            <h1 className="text-xl font-black">{audiobook.title}</h1>
          </div>
          <div className="border-l border-slate-300 p-4 max-[560px]:border-l-0 max-[560px]:border-t">
            <p className="text-xs font-bold uppercase text-orange-700">
              {isFullAudioPage ? "Full Audio" : sectionShortLabel(current!)}
              {current?.timestamp && (
                <span className="ml-2 font-normal text-slate-500">
                  {current.timestamp}
                </span>
              )}
            </p>
            <h2 className="text-xl font-black">{pageTitle}</h2>
          </div>
        </header>

        <StepPills
          items={stepItems}
          currentIndex={
            isFullAudioPage ? 1 : sectionIndex === 0 ? 0 : sectionIndex + 1
          }
          onSelect={goToSection}
          showCount={false}
          activeClassName="text-orange-700 [text-shadow:0_0_8px_rgba(234,88,12,0.55)]"
        />

        {tableOfContentsItems.length > 0 &&
          current?.id !== "summary" &&
          current?.id !== "introduction" && (
            <TableOfContents items={tableOfContentsItems} className="" />
          )}

        {isFullAudioPage ? (
          <article
            id={fullAudioSectionId}
            className="rounded-xl bg-(--surface) p-3 sm:p-4"
          >
            {wholeBookPlaylist.length > 0 && (
              <AudioPlayer
                src={wholeBookPlaylist}
                locked={audioLocked}
                ariaLabel={`${audioLocked ? "Log in to play" : "Play"} ${audiobook.title}: full audio`}
                background="background"
                withBottomMargin={false}
                showSpeedControl={false}
              />
            )}
          </article>
        ) : (
          renderSection(current!)
        )}
      </div>
    </div>
  );
}
