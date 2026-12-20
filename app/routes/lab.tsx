import { PageHeader } from "@/components/content/PageHeader";
import { PageSections } from "@/components/content/PageSections";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/content/Text";
import { Paragraph } from "@/components/content/PageSections/Paragraph";
import { Image } from "@/components/ui/Image";
import { Carousel } from "@/components/ui/Carousel";
import { FlipCards } from "@/components/content/FlipCards";
import { MediaWrapper } from "@/components/content/MediaWrapper";
import { AudioPlayer } from "@/components/ui/AudioPlayer";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { StopsPlayer } from "@/components/ui/StopsPlayer";
import { Button } from "@/components/ui/Button";
import { Dialogue } from "@/features/Dialogue/Dialogue";
import { ColumnDrag } from "@/components/content/Column";
import { List } from "@/components/content/List";
import { Guess } from "@/features/exercises/Guess";
import { Radio } from "@/features/exercises/Radio";
import { TrueFalse } from "@/features/exercises/TrueFalse";
import { FillInTheBlanks } from "@/features/exercises/FillInTheBlanks";
import { Unscramble } from "@/features/exercises/Unscramble";

import {
  line,
  paragraph,
  image,
  vocabularyCarousel,
  storyCarousel,
  flipCards,
  mediaWrapper,
  audioPlayer,
  videoPlayer,
  dialogue,
  columnDrag,
  list,
  guess,
  radio,
  trueFalse,
  fillInTheBlanks,
  scramble,
} from "@/data/lab";
import { Subsection } from "@/components/ui/Subsection";
import { Surface } from "@/components/ui/Surface";

const stopsDemoMedia = {
  kind: "youtube" as const,
  url: "https://www.youtube.com/watch?v=C8rU4dv2w8Q",
  title: "Stops player demo",
};

const stopsDemoStops = [
  { time: 5, label: "Stop 1" },
  { time: 15, label: "Stop 2" },
  { time: 30, label: "Stop 3" },
];

const stopsDemoSentences = [
  "First sentence of the paragraph.",
  "Second sentence of the paragraph.",
  "Third sentence of the paragraph.",
];

export default function Playground() {
  return (
    <>
      <PageHeader
        title="Title (Mock)"
        subtitle="Subtitle"
        descriptions={["description"]}
      />
      <div className="line-break">
        <PageSections>
          {/* Text */}
          <Section id="line (<span> / <p>)" heading={3}>
            <Subsection label="Subsection" heading={3} />
            <Subsection label="Subsection" heading={4} />
            <Subsection label="Subsection" heading={5} />
            <Text as="span" value={line} />
          </Section>

          {/* Paragraph */}
          <Section id="paragraph" heading={3}>
            <Paragraph value={paragraph} />
          </Section>

          {/* Image */}
          <Section id="image" heading={3}>
            <Image {...image} />
          </Section>

          {/* Vocabulary Carousel */}
          <Section id="vocabulary-carousel-square" heading={3}>
            <Carousel aspectRatio="square" {...vocabularyCarousel} />
          </Section>

          {/* Story Carousel */}
          <Section id="story-carousel-wide" heading={3}>
            <Carousel aspectRatio="wide" {...storyCarousel} />
          </Section>

          {/* Flip Card */}
          <Section id="flip-cards" heading={3}>
            <FlipCards {...flipCards} />
          </Section>

          {/* Media Wrapper */}
          <Section
            id="media-wrapper"
            label="Media Wrapper: Top | Right | Bottom | Left"
            heading={3}
          >
            <MediaWrapper mediaPosition="left">
              <MediaWrapper.Item>
                <Image
                  src="/media/images/home/home-me.png"
                  alt="..."
                  width={250}
                />
              </MediaWrapper.Item>
              <MediaWrapper.Content>
                <Paragraph value={mediaWrapper.paragraph} />
              </MediaWrapper.Content>
            </MediaWrapper>
          </Section>

          {/* Audio Player */}
          <Section id="audio-player" heading={3}>
            <AudioPlayer {...audioPlayer} />
          </Section>

          <Section id="video-player" heading={3}>
            <VideoPlayer {...videoPlayer} />
          </Section>

          <Section
            id="stops-player-right"
            label="Stops player: question on the right (Edpuzzle style)"
            heading={3}
          >
            <StopsPlayer
              media={stopsDemoMedia}
              stops={stopsDemoStops}
              pauseOnStop
              placement="right"
              stopLabel="question"
              renderCompanion={({
                activeIndex,
                activeStop,
                isPlaying,
                play,
              }) => (
                <Surface>
                  <p className="text-xs font-bold uppercase text-slate-400">
                    Question {Math.max(0, activeIndex) + 1}
                  </p>
                  <p className="mt-1 font-bold">
                    {activeStop?.label ?? "Choose a question"}?
                  </p>
                  <p className="mt-2 text-sm text-slate-500">
                    {isPlaying
                      ? "Paused at the question while the video plays."
                      : "Answer, then continue the video."}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Button onClick={play}>Continue</Button>
                  </div>
                </Surface>
              )}
            />
          </Section>

          <Section
            id="stops-player-below"
            label="Stops player: below the paragraph (audiobook style)"
            heading={3}
          >
            <div className="mb-4 rounded-lg bg-(--white) p-3 text-lg leading-8">
              <p>
                The paragraph text stays as it is. The stops player goes below
                it, and the sentences to repeat appear below the player.
              </p>
            </div>
            <StopsPlayer
              media={stopsDemoMedia}
              stops={stopsDemoSentences.map((sentence, index) => ({
                time: 5 + index * 10,
                label: `Sentence ${index + 1}`,
              }))}
              pauseOnStop
              placement="below"
              stopLabel="sentence"
              renderCompanion={({ activeIndex, goToStop }) => (
                <ol className="space-y-2">
                  {stopsDemoSentences.map((sentence, index) => (
                    <li key={sentence}>
                      <button
                        type="button"
                        onClick={() => goToStop(index)}
                        className={`w-full rounded-lg px-3 py-2 text-left ${
                          index === activeIndex
                            ? "bg-blue-100 font-bold text-blue-900"
                            : "bg-(--surface)"
                        }`}
                      >
                        {sentence}
                      </button>
                    </li>
                  ))}
                </ol>
              )}
            />
          </Section>

          <Section
            id="stops-player-audio"
            label="Stops player: audio"
            heading={3}
          >
            <StopsPlayer
              media={{
                kind: "audio",
                src: "https://mdn.github.io/webaudio-examples/audio-basics/outfoxing.mp3",
                title: "Audio demo",
              }}
              stops={[{ time: 1 }, { time: 2 }, { time: 3 }, { time: 4 }]}
              pauseOnStop
              placement="below"
              stopLabel="sentence"
              renderCompanion={({ activeIndex, goToStop }) => (
                <ol className="space-y-2">
                  {[1, 2, 3, 4].map((sentence, index) => (
                    <li key={sentence}>
                      <button
                        type="button"
                        onClick={() => goToStop(index)}
                        className={`w-full rounded-lg px-3 py-2 text-left ${
                          index === activeIndex
                            ? "bg-blue-100 font-bold text-blue-900"
                            : "bg-(--surface)"
                        }`}
                      >
                        Sentence {sentence}
                      </button>
                    </li>
                  ))}
                </ol>
              )}
            />
          </Section>

          {/* Dialogue */}
          <Section id="dialogue" heading={3}>
            <Dialogue {...dialogue} />
          </Section>

          {/* Column Drag */}
          <Section id="Column Drag" heading={3}>
            <ColumnDrag {...columnDrag} />
          </Section>

          <Section id="List" heading={3}>
            <List {...list.ordered} />
            <List {...list.unordered} />
            <List {...list.checkbox} />
          </Section>

          {/* Guess */}
          <Section id="guess" heading={3}>
            <Guess {...guess} />
          </Section>

          {/* Radio */}
          <Section id="radio" heading={3}>
            <Radio {...radio} />
          </Section>

          {/* True / False */}
          <Section id="true-false" heading={3}>
            <TrueFalse {...trueFalse} />
          </Section>

          {/* Fill in the Blanks */}
          <Section id="fill-in-the-blanks" heading={3}>
            <FillInTheBlanks {...fillInTheBlanks} />
          </Section>

          {/* Unscramble */}
          <Section id="scramble" heading={3}>
            <Unscramble {...scramble} />
          </Section>
        </PageSections>
      </div>
    </>
  );
}
