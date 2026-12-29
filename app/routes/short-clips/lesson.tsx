import { useCallback } from "react";
import { Navigate, useParams } from "react-router";

import { PageHeader } from "@/components/content/PageHeader";
import { Surface } from "@/components/ui/Surface";
import { VideoSequence } from "@/components/authentic-content/VideoSequence";
import { shortClipLessons, shortClipsPath } from "@/data/learn/short-clips";

export default function ShortClipLesson() {
  const { slug } = useParams();
  const lesson = shortClipLessons.find((item) => item.slug === slug);
  const lessonHref = lesson ? `${shortClipsPath}/${lesson.slug}` : "";

  const handleCompletionChange = useCallback(
    (complete: boolean) => {
      if (!complete || !lessonHref) return;

      void fetch("/api/lesson-progress", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId: lessonHref, completed: true }),
      }).catch(() => {});
    },
    [lessonHref],
  );

  if (!lesson) {
    return <Navigate to={shortClipsPath} replace />;
  }

  return (
    <div>
      <PageHeader
        eyebrow="Learn • Short Clips"
        title={lesson.title}
        subtitle={[
          new Date(`${lesson.publishedAt}T00:00:00`).toLocaleDateString(
            "en-US",
            { month: "long", day: "numeric", year: "numeric" },
          ),
          lesson.duration,
        ]}
        description={lesson.description}
        trail={[{ label: "Short Clips", to: shortClipsPath }]}
      />
      <Surface className="grid gap-4">
        <div className="rounded-xl bg-(--white) p-4">
          <VideoSequence
            video={lesson.video}
            questions={lesson.questions}
            instruction={lesson.instruction}
            script={lesson.script}
            defaultOpen
            onCompletionChange={handleCompletionChange}
          />
        </div>
      </Surface>
    </div>
  );
}
