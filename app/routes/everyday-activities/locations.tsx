import { useState } from "react";

import { PageHeader } from "@/components/content/PageHeader";
import { EverydayLessonSkeleton } from "@/components/content/EverydayLessonSkeleton";
import { EverydayLessonTableOfContents } from "@/components/content/EverydayLessonTableOfContents";
import { EverydayLessonNavigation } from "@/components/content/EverydayLessonNavigation";
import { PageContainer } from "@/components/layout/PageContainer";
import {
  everydayLocations,
  locationKindLabels,
  type EverydayLocationKind,
} from "@/data/learn/specific-purposes/everyday-activities/section-4-getting-around/locations";
import { everydayLessonMeta } from "@/data/learn/specific-purposes/everyday-activities";

const unitHref = "/everyday-activities/locations";
const lesson = everydayLessonMeta(unitHref);

const pinClasses: Record<EverydayLocationKind, string> = {
  home: "bg-amber-500",
  work: "bg-sky-600",
  library: "bg-violet-600",
  cafe: "bg-rose-600",
  park: "bg-emerald-600",
  shop: "bg-orange-600",
};

/** Esboço do mapa: desenhado em SVG para validar posições antes da ilustração final. */
function MapSketch() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 750"
      className="absolute inset-0 size-full"
      preserveAspectRatio="none"
    >
      <rect width="1000" height="750" fill="#eef4e2" />

      {/* quarteirões */}
      <g fill="#e4e6df">
        <rect x="60" y="60" width="230" height="170" rx="10" />
        <rect x="430" y="60" width="200" height="140" rx="10" />
        <rect x="700" y="60" width="240" height="120" rx="10" />
        <rect x="60" y="330" width="180" height="160" rx="10" />
        <rect x="620" y="330" width="150" height="150" rx="10" />
        <rect x="700" y="560" width="240" height="140" rx="10" />
      </g>

      {/* parque */}
      <rect x="330" y="560" width="300" height="180" rx="24" fill="#cfe6bb" />
      <g fill="#9fc98a">
        <circle cx="390" cy="620" r="26" />
        <circle cx="470" cy="680" r="30" />
        <circle cx="560" cy="610" r="22" />
        <circle cx="580" cy="690" r="18" />
      </g>

      {/* rio */}
      <path
        d="M0 250 C 180 300, 300 180, 480 240 C 660 300, 760 200, 1000 260"
        fill="none"
        stroke="#c3e0f4"
        strokeWidth="54"
        strokeLinecap="round"
      />

      {/* ruas */}
      <g stroke="#ffffff" strokeWidth="30" strokeLinecap="round">
        <path d="M0 520 H1000" />
        <path d="M330 0 V750" />
        <path d="M660 0 V750" />
        <path d="M0 150 C 250 190, 500 120, 1000 150" />
        <path d="M880 0 V750" />
      </g>
      <g stroke="#f4d7a5" strokeWidth="12" strokeLinecap="round">
        <path d="M150 0 V750" />
        <path d="M0 400 H1000" />
      </g>
    </svg>
  );
}

export default function Locations() {
  const [selected, setSelected] = useState(everydayLocations[0]?.id ?? "");
  const current = everydayLocations.find((item) => item.id === selected);

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Learn • Specific Purposes"
        title={lesson.lessonTitle}
        subtitle={lesson.subtitle}
        description="Mapa da cidade do Eric e da Laura: as casas, o escritório, a biblioteca, o internet café e o parque."
      />

      <EverydayLessonTableOfContents />
      <EverydayLessonSkeleton id="listen-full-audio" title="1. Listen Full Audio" />
      <EverydayLessonSkeleton id="listen-steps" title="2. Listen Steps" />

      <section
        id="practice"
        aria-labelledby="practice-heading"
        className="scroll-mt-4 rounded-xl bg-(--surface) p-4 sm:p-6"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-bold uppercase tracking-wide text-slate-500">
            Lesson {lesson.lessonNumber}
          </p>
          <p className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-800">
            Esboço — mapa ilustrado a seguir
          </p>
        </div>
        <h2 id="practice-heading" className="mb-4 text-2xl font-black">
          Practice
        </h2>

        <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl border border-gray-300">
          <MapSketch />

          {everydayLocations.map((location) => {
            const isSelected = location.id === selected;
            return (
              <button
                key={location.id}
                type="button"
                aria-pressed={isSelected}
                aria-label={`${location.name}: ${location.translation}`}
                onClick={() => setSelected(location.id)}
                className="absolute z-10 -translate-x-1/2 -translate-y-1/2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700"
                style={{ left: `${location.x}%`, top: `${location.y}%` }}
              >
                <span
                  className={`flex size-9 items-center justify-center rounded-full text-sm font-black text-white shadow-md transition-transform ${pinClasses[location.kind]} ${isSelected ? "scale-125 ring-4 ring-white" : "hover:scale-110"}`}
                >
                  {location.number}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-xl bg-(--background) p-4">
          {current && (
            <>
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                {locationKindLabels[current.kind]}
              </p>
              <h2 className="text-2xl font-black">{current.name}</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {current.translation}
              </p>
              <p className="mt-2 font-semibold">{current.sentence}</p>
            </>
          )}
        </div>

        <ol className="mt-4 grid gap-2 sm:grid-cols-2">
          {everydayLocations.map((location) => {
            const isSelected = location.id === selected;
            return (
              <li key={location.id}>
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelected(location.id)}
                  className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors ${isSelected ? "bg-(--background) ring-2 ring-sky-600" : "bg-(--background) hover:bg-(--surface)"}`}
                >
                  <span
                    className={`flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-black text-white ${pinClasses[location.kind]}`}
                  >
                    {location.number}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-bold">{location.name}</span>
                    <span className="block text-sm text-slate-600 dark:text-slate-300">
                      {location.translation}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </section>

      <EverydayLessonSkeleton id="retell-the-steps" title="Retell the steps" />
      <EverydayLessonSkeleton id="questions" title="Questions" />
      <EverydayLessonNavigation currentHref={unitHref} />
    </PageContainer>
  );
}
