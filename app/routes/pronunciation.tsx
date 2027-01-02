import { Fragment } from "react";
import { Plus } from "lucide-react";
import { Link, Navigate, useParams } from "react-router";

import { PageHeader } from "@/components/content/PageHeader";
import { PageSections } from "@/components/content/PageSections";
import { InlineRichContent } from "@/components/content/InlineRichContent";
import { Phonetics } from "@/components/content/Phonetics";
import { Audio } from "@/components/ui/Audio";
import { ActionTextRow } from "@/components/content/ActionTextRow";
import { VocabularyExample } from "@/components/content/VocabularyExample";
import { Surface } from "@/components/ui/Surface";
import { Section } from "@/components/ui/Section";
import { accentSections } from "@/data/language/pronunciation/accents";
import { pronunciationSections } from "@/data/language/pronunciation/connected-speech";
import { phoneticSections } from "@/data/language/pronunciation/phonetics";
import { pronunciationSites } from "@/data/language/pronunciation/sites";
import { wordStressPairs, type WordStressForm } from "@/data/language/pronunciation/word-stress";
import type { PronunciationItem } from "@/data/language/pronunciation/types";
import { mark, wordAudio, type RichContent } from "@/helpers/content";

export function meta() {
  return [{ title: "Pronunciation | Daily Basis English Course" }];
}

const toPlainText = (value: string | RichContent | undefined) =>
  Array.isArray(value)
    ? value
        .map((part) => (typeof part === "string" ? part : (part.part ?? "")))
        .join("")
    : (value ?? "");

function PhoneticSoundRows({
  sounds,
}: {
  sounds: readonly {
    phoneme: string;
    audio: string;
    examples: readonly RichContent[];
  }[];
}) {
  if (sounds.length === 0) {
    return <p className="p-4 text-slate-500">No audio files available yet.</p>;
  }

  return (
    <div className="grid gap-3">
      {sounds.map(({ phoneme, audio, examples }) => (
        <div key={phoneme} className="flex min-w-0 items-center gap-3">
          <Audio
            asButton
            src={[
              { src: audio, fallbackText: phoneme },
              ...examples.map((example) => {
                const word = toPlainText(example).toLowerCase();

                return {
                  src: wordAudio(`${word}.mp3`),
                  fallbackText: word,
                };
              }),
            ]}
            ariaLabel={`Play ${phoneme} and example words`}
            pauseAfterFirstMs={1000}
          />
          <div className="flex min-w-0 flex-wrap items-center">
            <Phonetics>{phoneme}</Phonetics>
            <span>:</span>
            {examples.map((example, index) => (
              <Fragment key={`${phoneme}-example-${index}`}>
                {index > 0 && <span aria-hidden="true">•</span>}
                <span className="min-w-0 text-base">
                  <InlineRichContent value={example} />
                </span>
              </Fragment>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function PronunciationRow({ item }: { item: PronunciationItem }) {
  const phonemes = item.phoneme
    ? Array.isArray(item.phoneme)
      ? item.phoneme
      : item.phoneme.split(/\s*\+\s*/)
    : [];
  const audioSources = Array.isArray(item.audio)
    ? item.audio
    : item.audio
      ? [item.audio]
      : [];
  const audioSource =
    audioSources[0] ?? phonemes[0] ?? toPlainText(item.english) ?? "";
  const audioLabel =
    toPlainText(item.english) || phonemes.join(" + ") || "pronunciation";

  if (phonemes.length > 0) {
    return (
      <li className="flex flex-wrap items-center gap-3 mb-2">
        {phonemes.map((phoneme, index) => (
          <Fragment key={`${phoneme}-${index}`}>
            {index > 0 && (
              <Plus
                aria-hidden="true"
                size={18}
                strokeWidth={4}
                className="shrink-0 text-(--button-icon)"
              />
            )}
            <Audio
              ariaLabel={`Play ${phoneme}`}
              src={audioSources[index] ?? phoneme}
              fallbackText={phoneme}
              showIcon={false}
              wrapperClassName="w-15! min-w-15!"
            >
              <Phonetics>{phoneme}</Phonetics>
            </Audio>
          </Fragment>
        ))}
      </li>
    );
  }

  return (
    <ActionTextRow
      className=""
      action={
        <Audio
          asButton
          ariaLabel={`Play ${audioLabel}`}
          src={audioSource}
          fallbackText={audioLabel}
        />
      }
    >
      <p>
        <span className="text-black">
          <InlineRichContent value={item.english ?? ""} />
        </span>{" "}
        <span className="text-slate-500">{item.translation}</span>
      </p>
    </ActionTextRow>
  );
}

function WordStressFormCard({ form }: { form: WordStressForm }) {
  return (
    <section className="rounded-xl bg-(--white) p-4">
      <h3 lang="en" className="text-xl font-black">
        <InlineRichContent value={form.syllables.map((syllable, index) =>
          index === form.stressedSyllable ? mark(syllable) : syllable,
        )} />
        <span className="ml-2 text-sm font-semibold text-slate-500">{form.role}</span>
      </h3>
      <p lang="pt-BR" className="mb-2">{form.meaning}</p>
      <ul className="grid gap-2">
        <VocabularyExample english={form.example} portuguese={form.translation} />
      </ul>
    </section>
  );
}

export default function Pronunciation() {
  const { topic } = useParams();

  if (!topic) {
    return <Navigate to="/pronunciation/phonetics" replace />;
  }
  if (topic === "linking-sounds") {
    return <Navigate to="/pronunciation/connected-speech" replace />;
  }

  const isPhonetics = topic === "phonetics";
  const isWordStress = topic === "word-stress";
  const isConnectedSpeech = topic === "connected-speech";
  const isAccents = topic === "accents";
  const isSites = topic === "sites";

  if (!isPhonetics && !isWordStress && !isConnectedSpeech && !isAccents && !isSites) {
    return <Navigate to="/pronunciation/phonetics" replace />;
  }

  return (
    <div>
      <PageHeader
        eyebrow="Language • Pronunciation"
        title={
          isPhonetics
            ? "Phonetics"
            : isWordStress
              ? "Word Stress"
            : isAccents
              ? "Accents"
              : isSites
                ? "Sites"
                : "Connected Speech"
        }
        description={
          isPhonetics
            ? "Learn English vowel and consonant sounds"
            : isWordStress
              ? "Hear how stress changes between nouns and verbs"
            : isAccents
              ? "Compare common American and British pronunciation differences"
              : isSites
                ? "Useful websites for listening to and practicing pronunciation"
                : "Understand how native speakers connect words"
        }
      />

      {isAccents && (
        <p className="mb-4">
          <Link
            className="underline underline-offset-4"
            to="/culture/history/uk-great-britain-and-ireland"
          >
            The UK, Great Britain &amp; Ireland
          </Link>
        </p>
      )}
      {isWordStress && (
        <p className="mb-4 text-slate-600">A sílaba destacada é a mais forte. Nestes pares, o substantivo costuma ter a primeira sílaba forte; o verbo, a segunda. Ouça a frase para perceber a diferença.</p>
      )}
      <PageSections showTableOfContents={!isSites}>
        {isWordStress &&
          wordStressPairs.map((pair) => (
              <Section key={pair.word} id={pair.word} label={pair.word} heading={2} showHeader={false} className="mb-4">
                <Surface title={pair.word}>
                  <div className="grid gap-4 text-black dark:text-white">
                    <img
                      src={pair.image}
                      alt={`Two illustrated scenes showing ${pair.word} as a noun and a verb.`}
                      width={1080}
                      height={1350}
                      loading="lazy"
                      className="mx-auto h-auto max-w-full rounded-lg"
                    />
                    <WordStressFormCard form={pair.noun} />
                    <WordStressFormCard form={pair.verb} />
                  </div>
                </Surface>
              </Section>
          ))}
        {isPhonetics &&
          phoneticSections.map((section) => (
            <Section
              key={section.title}
              id={`phonetics-${section.title.toLowerCase()}`}
              label={section.title}
              heading={2}
              showHeader={false}
              className="mb-4"
            >
              <Surface title={section.title} inset>
                <PhoneticSoundRows sounds={section.sounds} />
              </Surface>
            </Section>
          ))}
        {isConnectedSpeech &&
          pronunciationSections.map((section) => (
            <Section
              key={section.title}
              id={section.title
                .toLowerCase()
                .replaceAll(" + ", "-")
                .replaceAll(" ", "-")}
              label={section.title}
              heading={2}
              showHeader={false}
              className="mb-4"
            >
              <Surface title={section.title} className="grid gap-4">
                {section.items.map((item, itemIndex) => (
                  <ul
                    key={`${section.title}-group-${itemIndex}`}
                    className="grid gap-2 rounded-xl bg-(--white) p-4"
                  >
                    {item.title && (
                      <li>
                        <h3 className="text-lg font-bold">{item.title}</h3>
                      </li>
                    )}
                    {(item.phoneme || item.english || item.audio) && (
                      <PronunciationRow item={item} />
                    )}
                    {item.group?.map((example, exampleIndex) => (
                      <PronunciationRow
                        key={`${section.title}-example-${itemIndex}-${exampleIndex}`}
                        item={example}
                      />
                    ))}
                  </ul>
                ))}
              </Surface>
            </Section>
          ))}
        {isAccents &&
          accentSections.map((section) => (
            <Section
              key={section.id}
              id={section.id}
              label={section.title}
              heading={2}
              showHeader={false}
              className="mb-4"
            >
              <Surface title={section.title} className="grid gap-4">
                <p className="text-slate-600">{section.note}</p>
                {section.examples.map((example) => (
                  <div
                    key={example}
                    className="grid gap-2 rounded-xl bg-(--white) p-3 text-base text-slate-700"
                  >
                    <div className="flex items-center gap-2">
                      <Audio
                        src={example}
                        speechLang="en-US"
                        fallbackText={example}
                        ariaLabel={`Play American English: ${example}`}
                        showIcon={false}
                        wrapperClassName="!h-16! !w-16! !min-w-0! shrink-0 p-0.75! [&>span>span]:justify-center"
                      >
                        <img
                          src="/media/images/flags/us.png"
                          alt="American English"
                          className="block size-10 translate-y-[-0.1rem] object-contain"
                        />
                      </Audio>
                      <Audio
                        src={example}
                        speechLang="en-GB"
                        fallbackText={example}
                        ariaLabel={`Play British English: ${example}`}
                        showIcon={false}
                        wrapperClassName="!h-16! !w-16! !min-w-0! shrink-0 p-0.75! [&>span>span]:justify-center"
                      >
                        <img
                          src="/media/images/flags/uk.png"
                          alt="British English"
                          className="block size-10 translate-y-[-0.1rem] object-contain"
                        />
                      </Audio>
                    </div>
                    <span className="min-w-0">{example}</span>
                  </div>
                ))}
              </Surface>
            </Section>
          ))}
        {isSites && (
          <Section
            id="sites"
            label="Sites"
            heading={2}
            showHeader={false}
            className="mb-4"
          >
            <Surface title="Sites" inset>
              <ul className="grid gap-3">
                {pronunciationSites.map((site) => (
                  <li key={site.href}>
                    <a
                      href={site.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-(--text-color) underline-offset-2 hover:underline"
                    >
                      {site.name}
                    </a>
                    <span className="ml-2 text-slate-600">
                      ({site.description})
                    </span>
                  </li>
                ))}
              </ul>
            </Surface>
          </Section>
        )}
      </PageSections>
    </div>
  );
}
