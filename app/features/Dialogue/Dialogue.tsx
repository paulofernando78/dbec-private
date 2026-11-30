import { useState } from "react";
import { Eye, EyeClosed } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { InlineRichContent } from "@/components/content/InlineRichContent";
import { AudioPlayer } from "@/components/ui/AudioPlayer";

import type { RichContent } from "@/helpers/content";

type DialogueLine = {
  speaker?: string;
  line: RichContent;
};

type DialogueProps = {
  instruction?: RichContent | string;
  audioSrc: string;
  lines: DialogueLine[];
  context?: RichContent | string;
  segmented?: boolean;
  /** Keep the transcript hidden until the learner asks for it. */
  collapsibleTranscript?: boolean;
};

const lineToSpeech = (line: RichContent) =>
  line
    .map((part) => (typeof part === "string" ? part : (part.part ?? "")))
    .join("")
    .replace(/\s+/g, " ")
    .trim();

const DialogueLines = ({
  lines,
  boxed = true,
}: {
  lines: DialogueLine[];
  boxed?: boolean;
}) => {
  const content = lines.map((line, index) => (
    <p key={index}>
      {line.speaker && (
        <>
          <b className="rounded-lg border border-gray-400 px-1 py-1">
            {line.speaker}
          </b>{" "}
        </>
      )}
      <InlineRichContent value={line.line ?? []} />
    </p>
  ));

  if (!boxed) return <>{content}</>;

  return (
    <div className="grid gap-4 rounded-xl bg-(--background) p-4">
      {content}
    </div>
  );
};

export const Dialogue = ({
  instruction,
  audioSrc,
  lines = [],
  context,
  segmented = false,
  collapsibleTranscript = false,
}: DialogueProps) => {
  const [showTranscript, setShowTranscript] = useState(false);
  const speechText = lines
    .map(({ line }) => lineToSpeech(line))
    .filter(Boolean)
    .join(" ");

  if (segmented) return (
    <div className="mb-4 grid gap-4">
      {instruction && <div className="flex items-center gap-2">
          <b><InlineRichContent value={instruction}/></b>
        </div>}
      {(audioSrc || speechText) && (
        <div className="sticky top-0 z-10">
          <AudioPlayer
            src={audioSrc}
            fallbackText={speechText}
            ariaLabel="Play dialogue"
            withBottomMargin={false}
            background="background"
          />
        </div>
      )}
      {context && (
        <p className="rounded-xl bg-white p-3 text-lg leading-8 text-gray-900">
          <InlineRichContent value={context} />
        </p>
      )}
      <DialogueLines lines={lines} />
    </div>
  );

  return (
    <div className="space-y-4 mb-0.5">
      {instruction && <div className="flex items-center gap-2">
        <b><InlineRichContent value={instruction}/></b>
      </div>}
      {(audioSrc || speechText) && (
        <AudioPlayer
          src={audioSrc}
          fallbackText={speechText}
          ariaLabel="Play dialogue"
        />
      )}
      {context && (
        <p className="text-lg leading-8">
          <InlineRichContent value={context} />
        </p>
      )}
      {collapsibleTranscript ? (
        <>
          <Button
            ariaLabel={showTranscript ? "Hide transcript" : "Show transcript"}
            pressed={showTranscript}
            icon={showTranscript ? <EyeClosed /> : <Eye />}
            onClick={() => setShowTranscript((current) => !current)}
          />
          {showTranscript ? <DialogueLines lines={lines} /> : null}
        </>
      ) : (
        <DialogueLines lines={lines} boxed={false} />
      )}
    </div>
  );
};
