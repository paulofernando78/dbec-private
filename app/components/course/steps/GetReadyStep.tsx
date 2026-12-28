import { ChevronLeft, ChevronRight, Presentation, Users } from "lucide-react";
import { Fragment, useEffect, useRef, useState, type PointerEvent } from "react";

import { Audio } from "@/components/ui/Audio";
import { Button } from "@/components/ui/Button";
import type {
  GetReadyActivity,
  GetReadyData,
} from "@/data/learn/course/lesson-step-types";
import { Surface } from "@/components/ui/Surface";

function isAlwaysVisibleSupport(support: readonly string[]) {
  return support.every((item) => {
    const normalizedSupport = item.trim().toLowerCase();
    return (
      normalizedSupport.startsWith("i can see") ||
      normalizedSupport.startsWith("i think")
    );
  });
}

function ActivityBlock({
  title,
  activity,
}: {
  title: "Answer" | "Discuss";
  activity: GetReadyActivity;
}) {
  const [showAnswers, setShowAnswers] = useState(false);
  const interactionDetails = {
    pairs: {
      label: "Pairs or small groups",
      Icon: Users,
    },
    "teacher-class": {
      label: "Teacher and class",
      Icon: Presentation,
    },
  } as const;

  return (
    <Surface as="section">
      <div className="mb-4 flex items-center gap-4">
        <h4 className="font-black uppercase tracking-wide">{title}</h4>
        {activity.interaction?.length ? (
          <div className="flex items-center gap-1.5" aria-label="Interaction">
            {activity.interaction.map((interaction, index) => {
              const { label, Icon } = interactionDetails[interaction];
              const tooltipId = `get-ready-${title.toLowerCase()}-${interaction}`;
              return (
                <div key={interaction} className="flex items-center gap-1.5">
                  {index > 0 ? (
                    <ChevronRight
                      aria-hidden="true"
                      className="size-3.5 text-slate-400"
                    />
                  ) : null}
                  <span className="group relative">
                    <span
                      tabIndex={0}
                      aria-label={label}
                      aria-describedby={tooltipId}
                      className="grid size-7 place-items-center rounded-full bg-slate-200 text-slate-600 outline-none transition-colors hover:bg-slate-300 focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2"
                    >
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <span
                      id={tooltipId}
                      role="tooltip"
                      className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 rounded-md bg-slate-800 px-2 py-1 text-xs font-semibold whitespace-nowrap text-white opacity-0 shadow-md transition-opacity duration-100 group-hover:opacity-100 group-focus-within:opacity-100"
                    >
                      {label}
                    </span>
                  </span>
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
      <ul className="grid gap-3">
        {activity.questions.map((question, index) => {
          const answerIsVisible = showAnswers;
          const supportIsAlwaysVisible = question.support
            ? isAlwaysVisibleSupport(question.support)
            : false;
          return (
            <Fragment key={question.prompt}>
              <li className="rounded-xl bg-(--white) p-3 text-slate-800">
                <div className="grid grid-cols-[auto_1fr] items-center gap-x-3">
                  <Audio
                    asButton
                    src=""
                    fallbackText={question.prompt}
                    speechLang="en-US"
                    ariaLabel={`Play ${question.prompt}`}
                  />
                  <p className="font-semibold">{question.prompt}</p>
                  {(answerIsVisible || supportIsAlwaysVisible) &&
                  question.support?.length ? (
                    <p className="col-start-2 font-normal">
                      {question.support.join(" / ")}
                    </p>
                  ) : null}
                </div>
              </li>
              {title === "Answer" && index < activity.questions.length - 1 ? (
                <hr className="border-0 bg-slate-200 h-px" />
              ) : null}
            </Fragment>
          );
        })}
      </ul>
      {activity.questions.some(
        (question) =>
          question.support?.length && !isAlwaysVisibleSupport(question.support),
      ) ? (
        <div className="mt-3">
          <Button
            ariaLabel={
              showAnswers ? "Hide possible answers" : "Show possible answers"
            }
            pressed={showAnswers}
            onClick={() => setShowAnswers((current) => !current)}
          >
            Possible answers
          </Button>
        </div>
      ) : null}
    </Surface>
  );
}

export function GetReadyStep({ data }: { data: GetReadyData }) {
  const [currentImage, setCurrentImage] = useState(0);
  const [showPossibleAnswers, setShowPossibleAnswers] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{
    pointerId: number;
    startX: number;
    scrollLeft: number;
  } | null>(null);
  const pendingScrollLeftRef = useRef<number | null>(null);
  const frameRef = useRef<number | null>(null);

  const applyPendingScroll = () => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }

    const carousel = carouselRef.current;
    const next = pendingScrollLeftRef.current;
    pendingScrollLeftRef.current = null;
    if (carousel && next !== null) {
      carousel.scrollLeft = next;
    }
  };

  const scheduleScroll = (left: number) => {
    pendingScrollLeftRef.current = left;
    if (frameRef.current !== null) return;

    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null;
      const carousel = carouselRef.current;
      const next = pendingScrollLeftRef.current;
      pendingScrollLeftRef.current = null;
      if (carousel && next !== null) {
        carousel.scrollLeft = next;
      }
    });
  };

  useEffect(
    () => () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    },
    [],
  );

  const showImage = (index: number) => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    carousel.scrollTo({
      left: index * carousel.clientWidth,
      behavior: "smooth",
    });
  };

  const changeImage = (direction: -1 | 1) => {
    const nextImage =
      (currentImage + direction + data.slides.length) % data.slides.length;
    showImage(nextImage);
  };

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const carousel = carouselRef.current;
    if (!carousel) return;

    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      scrollLeft: carousel.scrollLeft,
    };
    carousel.style.scrollSnapType = "none";
    carousel.setPointerCapture(event.pointerId);
  };

  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    const currentDrag = drag.current;
    const carousel = carouselRef.current;
    if (!currentDrag || !carousel || currentDrag.pointerId !== event.pointerId) {
      return;
    }
    scheduleScroll(
      currentDrag.scrollLeft - (event.clientX - currentDrag.startX),
    );
  };

  const stopDrag = (event: PointerEvent<HTMLDivElement>) => {
    const currentDrag = drag.current;
    const carousel = carouselRef.current;
    if (!currentDrag || !carousel || currentDrag.pointerId !== event.pointerId) {
      return;
    }

    drag.current = null;
    applyPendingScroll();
    carousel.style.scrollSnapType = "";
    if (carousel.hasPointerCapture(event.pointerId)) {
      carousel.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <Surface className="rounded-2xl! pb-5.5">
      <h3 className="mb-4 font-bold">Look at the picture.</h3>
      <div className="relative">
        <div
          ref={carouselRef}
          style={{ scrollBehavior: "auto" }}
          className="flex cursor-grab snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-xl select-none active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          onScroll={(event) => {
            const carousel = event.currentTarget;
            setCurrentImage(
              Math.round(carousel.scrollLeft / carousel.clientWidth),
            );
          }}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={stopDrag}
          onPointerCancel={stopDrag}
        >
          {data.slides.map((slide, index) => (
            <div
              key={`${index}-${slide.quote}`}
              className="aspect-video w-full shrink-0 snap-center overflow-hidden bg-linear-to-r from-slate-300 via-slate-200 to-slate-300"
            >
              {slide.image ? (
                <img
                  src={slide.image}
                  alt={`Lesson scene ${index + 1}`}
                  draggable={false}
                  className="size-full object-cover"
                />
              ) : (
                <div className="grid size-full place-items-center text-sm font-bold uppercase text-slate-500">
                  Image placeholder {index + 1}
                </div>
              )}
            </div>
          ))}
        </div>
        {data.slides.length > 1 ? (
          <>
            <Button
              ariaLabel="Show previous image"
              icon={<ChevronLeft aria-hidden="true" />}
              onClick={() => changeImage(-1)}
              className="absolute! top-1/2 left-3 z-10 size-10! -translate-y-1/2 rounded-full! p-0.75! opacity-75 transition-opacity hover:opacity-100 [&>span]:rounded-full!"
            />
            <Button
              ariaLabel="Show next image"
              icon={<ChevronRight aria-hidden="true" />}
              onClick={() => changeImage(1)}
              className="absolute! top-1/2 right-3 z-10 size-10! -translate-y-1/2 rounded-full! p-0.75! opacity-75 transition-opacity hover:opacity-100 [&>span]:rounded-full!"
            />
          </>
        ) : null}
      </div>
      <div className="mt-4 flex justify-center gap-2">
        {data.slides.map((slide, index) => (
          <button
            key={`${index}-${slide.quote}`}
            type="button"
            aria-label={`Show image ${index + 1}`}
            aria-current={index === currentImage}
            className={`size-2 cursor-pointer rounded-full ${index === currentImage ? "bg-black" : "bg-slate-300"}`}
            onClick={() => showImage(index)}
          />
        ))}
      </div>
      {data.slides[currentImage].quote ? (
        <div className="mt-4 flex items-center gap-3">
          {data.slides[currentImage].audio !== false ? (
            <Audio
              key={`${currentImage}-${data.slides[currentImage].audio ?? "synth"}`}
              asButton
              src={data.slides[currentImage].audio ?? ""}
              fallbackText={data.slides[currentImage].quote}
              speechLang="en-US"
              ariaLabel={`Play ${data.slides[currentImage].quote}`}
              wrapperClassName="shrink-0"
            />
          ) : null}
          <p>“{data.slides[currentImage].quote}”</p>
        </div>
      ) : null}
      {data.slides[currentImage].answer || data.slides[currentImage].discuss ? (
        <div className="mt-4 grid gap-4">
          {data.slides[currentImage].answer ? (
            <ActivityBlock
              title="Answer"
              activity={data.slides[currentImage].answer}
            />
          ) : null}
          {data.slides[currentImage].discuss ? (
            <section className="rounded-xl bg-(--surface)">
              <div className="mb-4 flex items-center gap-4">
                <h4 className="font-bold tracking-wide">Discuss</h4>
                {data.slides[currentImage].discuss.interaction?.length ? (
                  <div
                    className="flex items-center gap-1.5"
                    aria-label="Interaction"
                  >
                    {data.slides[currentImage].discuss.interaction.map(
                      (interaction, index) => {
                        const interactionDetails = {
                          pairs: {
                            label: "Pairs or small groups",
                            Icon: Users,
                          },
                          "teacher-class": {
                            label: "Teacher and class",
                            Icon: Presentation,
                          },
                        } as const;
                        const { label, Icon } = interactionDetails[interaction];
                        const tooltipId = `get-ready-discuss-${interaction}`;
                        return (
                          <div
                            key={interaction}
                            className="flex items-center gap-1.5"
                          >
                            {index > 0 ? (
                              <ChevronRight
                                aria-hidden="true"
                                className="size-3.5 text-slate-400"
                              />
                            ) : null}
                            <span className="group relative">
                              <span
                                tabIndex={0}
                                aria-label={label}
                                aria-describedby={tooltipId}
                                className="grid size-7 place-items-center rounded-full bg-slate-200 text-slate-600 outline-none transition-colors hover:bg-slate-300 focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2"
                              >
                                <Icon aria-hidden="true" className="size-4" />
                              </span>
                              <span
                                id={tooltipId}
                                role="tooltip"
                                className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 rounded-md bg-slate-800 px-2 py-1 text-xs font-semibold whitespace-nowrap text-white opacity-0 shadow-md transition-opacity duration-100 group-hover:opacity-100 group-focus-within:opacity-100"
                              >
                                {label}
                              </span>
                            </span>
                          </div>
                        );
                      },
                    )}
                  </div>
                ) : null}
              </div>
              <ul className="grid bg-(--white) p-2 rounded-xl mb-4">
                {data.slides[currentImage].discuss.questions.map((question) => {
                  const answerVisible = showPossibleAnswers;
                  const supportIsAlwaysVisible = question.support
                    ? isAlwaysVisibleSupport(question.support)
                    : false;
                  return (
                    <li
                      key={question.prompt}
                      className="rounded-xl p-2 text-slate-800"
                    >
                      <div className="grid grid-cols-[auto_1fr] items-center gap-x-2 gap-y-3">
                        <Audio
                          asButton
                          src=""
                          fallbackText={question.prompt}
                          speechLang="en-US"
                          ariaLabel={`Play ${question.prompt}`}
                        />
                        <p className="font-semibold">{question.prompt}</p>
                        {question.support?.length &&
                        (answerVisible || supportIsAlwaysVisible) ? (
                          <p className="col-start-2">
                            {question.support.join(" / ")}
                          </p>
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ul>
              {data.slides[currentImage].discuss.questions.some(
                (question) =>
                  question.support?.length &&
                  !isAlwaysVisibleSupport(question.support),
              ) ? (
                <div>
                  <Button
                    ariaLabel={
                      showPossibleAnswers
                        ? "Hide possible answers"
                        : "Show possible answers"
                    }
                    pressed={showPossibleAnswers}
                    onClick={() =>
                      setShowPossibleAnswers((current) => !current)
                    }
                  >
                    Possible answers
                  </Button>
                </div>
              ) : null}
            </section>
          ) : null}
        </div>
      ) : null}
      {data.slides[currentImage].questions?.length ? (
        <Surface className="mt-4 text-slate-800!">
          <h4 className="mb-2 font-black">Discuss</h4>
          <ul className="grid gap-3">
            {data.slides[currentImage].questions.map((question) => (
              <li
                key={question.prompt}
                className="rounded-xl bg-(--white) p-3"
              >
                <p className="font-semibold">{question.prompt}</p>
                {question.support?.length &&
                question.supportDisplay === "bullets" ? (
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-500">
                    {question.support.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : question.support?.length ? (
                  <p className="mt-1 text-sm text-slate-500">
                    {question.support.join(" / ")}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </Surface>
      ) : null}
    </Surface>
  );
}
