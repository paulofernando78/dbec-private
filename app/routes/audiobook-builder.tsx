import { type AudiobookSection } from "@/data/skills/listening/audiobooks/index";

import { useSession } from "@/hooks/useSession";
import { useEffect, useState, type ReactNode } from "react";

import { Navigate, useNavigate, useParams } from "react-router";

import { MediaWrapper } from "@/components/content/MediaWrapper";
import { AudiobookQuestions } from "@/components/content/AudiobookQuestions";
import { TextChunks } from "@/components/content/TextChunks";
import { FlipCards } from "@/components/content/FlipCards";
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

import { type ContentToken } from "@/helpers/content";
import { Surface } from "@/components/ui/Surface";
import { chunkText, textChunks } from "../../shared/text-chunks.mjs";

const TOKEN_TAG: Partial<
  Record<NonNullable<ContentToken["type"]>, "em" | "strong" | "mark">
> = {
  italic: "em",
  bold: "strong",
  strong: "strong",
  mark: "mark",
  "bold-mark": "mark",
  attentionMark: "mark",
};

const extractPlainText = (value: unknown): string => {
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }
  if (Array.isArray(value)) {
    return value.map(extractPlainText).join("");
  }
  if (value && typeof value === "object") {
    return (value as ContentToken).part ?? "";
  }
  return "";
};

const renderContentPart = (
  value: unknown,
  key?: string | number,
): ReactNode => {
  if (typeof value === "string" || typeof value === "number") {
    return <span key={key}>{value}</span>;
  }
  if (Array.isArray(value)) {
    return value.map((item, idx) =>
      renderContentPart(item, `${key ?? "p"}-${idx}`),
    );
  }
  if (value && typeof value === "object") {
    const token = value as ContentToken;
    const Tag = token.type ? TOKEN_TAG[token.type] : undefined;
    return Tag ? (
      <Tag key={key}>{token.part}</Tag>
    ) : (
      <span key={key}>{token.part}</span>
    );
  }
  return null;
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
  const [, ...pages] = audiobookSections;
  // Starter e Beginner começam a numerar em Page 1 depois do Summary.
  const isStarterOrBeginner =
    audiobook.mediaFolder.includes("/starter/") ||
    audiobook.mediaFolder.includes("/beginner/");
  const pageNumberFor = (index: number) =>
    index + (isStarterOrBeginner ? 0 : 1);
  const pageLabelFor = (index: number, title: string) =>
    index === 0 ? title : `Page ${pageNumberFor(index)}`;
  const basePath = `/audiobooks/${audiobook.slug}`;
  const goToSection = (id: string) => navigate(`${basePath}/${id}`);
  const doneCount = audiobookSections.filter(
    (section) => completedSections[section.id],
  ).length;

  const renderSection = (section: AudiobookSection) => {
    const blocks =
      section.text === undefined
        ? []
        : typeof section.text === "string"
          ? [{ text: section.text }]
          : section.text;

    const narration = blocks
      .flatMap((block) => {
        if (!("text" in block) || block.text === undefined) return [];
        // A narração fala o texto sem as aspas de marcação dos trechos.
        return [chunkText(extractPlainText(block.text))];
      })
      .join("\n");

    const openingImage = blocks[0]?.r2 ? blocks[0] : undefined;
    // No livro de preview, o áudio fica aberto em todas as seções para o aluno
    // poder testar sem login.
    const audioLocked = !isAuthenticated && !isPreview;
    const pageIndex = audiobookSections.findIndex(
      (item) => item.id === section.id,
    );
    const pageLabel = pageLabelFor(pageIndex, "Summary");
    const questions = section.questions ?? [];
    const answers = section.answers ?? [];
    const audioSources = section.r2Audio ? [section.r2Audio] : [];

    return (
      <article
        key={section.id}
        id={section.id}
        className="rounded-xl bg-(--surface) p-3 sm:p-4"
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
                        const plainBlock = extractPlainText(blockText);

                        // Texto com trechos marcados é o próprio exercício: o
                        // aluno toca cada pedaço, sem parágrafo separado.
                        if (textChunks(plainBlock)) {
                          return (
                            <TextChunks
                              key={index}
                              text={plainBlock}
                              className="whitespace-pre-line"
                            />
                          );
                        }

                        return (
                          <p key={index} className="whitespace-pre-line">
                            {renderContentPart(blockText, index)}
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
          <AudiobookQuestions
            key={`${audiobook.slug}/${section.id}`}
            questions={questions}
            answers={answers}
          />

          {section.retell && (
            <div className="mt-3 rounded-lg bg-(--white) p-3">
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
          <div className="mt-3 flex items-center gap-2 rounded-lg bg-(--white) p-3 text-left text-sm font-bold">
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
        </div>
      </article>
    );
  };

  // Sem seção na URL: o sumário do livro é a primeira página, como o índice
  // de um curso, e cada parágrafo abre em uma página própria.
  if (!sectionId) {
    return (
      <div>
        <PageHeader
          eyebrow="Skills • Listening • Audiobooks"
          title={audiobook.title}
          trail={[{ label: "Audiobooks", to: "/audiobooks" }]}
        />

        <TableOfContents
          subtitle={`${doneCount} of ${pages.length} pages done`}
          items={audiobookSections.map((section, index) => ({
            to: `${basePath}/${section.id}`,
            label: pageLabelFor(index, section.title),
          }))}
        />
      </div>
    );
  }

  const sectionIndex = audiobookSections.findIndex(
    (section) => section.id === sectionId,
  );
  const current = audiobookSections[sectionIndex];

  if (!current) return <Navigate to={basePath} replace />;

  return (
    <div>
      <PageHeader
        eyebrow="Skills • Listening • Audiobooks"
        title={audiobook.title}
        trail={[
          { label: "Audiobooks", to: "/audiobooks" },
          { label: audiobook.title, to: basePath },
        ]}
        trailTitle={current.title}
      />

      <header className="grid grid-cols-2 overflow-hidden rounded-xl border border-slate-300 max-[560px]:grid-cols-1">
        <div className="bg-gray-200 p-4">
          <p className="text-xs font-bold uppercase text-orange-700">
            Audiobook
          </p>
          <h1 className="text-xl font-black">{audiobook.title}</h1>
        </div>
        <div className="border-l border-slate-300 p-4 max-[560px]:border-l-0 max-[560px]:border-t">
          <p className="text-xs font-bold uppercase text-orange-700">
            {sectionIndex === 0
              ? "Summary"
              : `Page ${pageNumberFor(sectionIndex)}`}
            {current.timestamp && (
              <span className="ml-2 font-normal text-slate-500">
                {current.timestamp}
              </span>
            )}
          </p>
          <h2 className="text-xl font-black">{current.title}</h2>
        </div>
      </header>

      <StepPills
        items={audiobookSections.map((section, index) => ({
          id: section.id,
          label: pageLabelFor(index, section.title),
        }))}
        currentIndex={sectionIndex}
        onSelect={goToSection}
        showCount={false}
        activeClassName="text-orange-700 [text-shadow:0_0_8px_rgba(234,88,12,0.55)]"
        className="mt-4 mb-4"
      />

      {renderSection(current)}
    </div>
  );
}
