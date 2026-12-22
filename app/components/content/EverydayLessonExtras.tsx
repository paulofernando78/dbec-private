import { useState } from "react";

import { EverydayFullAudio } from "@/components/content/EverydayAudio";
import {
  EverydayStepGrid,
  type EverydayLessonSlotProps,
} from "@/components/content/EverydayLesson";
import {
  PracticeActivities,
  practicePageHeading,
} from "@/components/content/PracticeActivities";
import { EverydayLanguageControls, everydaySentence } from "@/components/content/EverydayLanguageControls";
import {
  everydayLocations,
  locationKindLabels,
  type EverydayLocationKind,
} from "@/data/learn/specific-purposes/everyday-activities/section-4-getting-around/locations";
import { fasteners } from "@/data/learn/specific-purposes/everyday-activities/section-1-starting-the-day/1-2-getting-ready/fasteners";
import {
  coldWeatherSteps,
  coldWeatherAudio,
} from "@/data/learn/specific-purposes/everyday-activities/section-1-starting-the-day/1-2-getting-ready/dressing-for-weather";
import {
  gettingDressedWomanAudio,
  lauraDressingSteps,
  lauraOtherOutfitSteps,
  lauraPartySteps,
} from "@/data/learn/specific-purposes/everyday-activities/section-1-starting-the-day/1-2-getting-ready/getting-dressed";
import { Surface } from "@/components/ui/Surface";

/** Nota extra mostrada no fim do Listen Steps de brushing. */
export function BrushingListenExtras() {
  return (
    <div className="mt-5 rounded-xl bg-(--white) p-4">
      <h3 className="font-bold">Preste atenção</h3>
      <p className="mt-1 text-sm">
        <strong>Brush your teeth</strong> é escovar os dentes.{" "}
        <strong>Floss</strong> é passar fio dental. Observe a diferença entre{" "}
        <strong>rinse your mouth</strong> e{" "}
        <strong>rinse your toothbrush</strong>.
      </p>
    </div>
  );
}

/** Fasteners + nota extra mostrados no fim do Listen Steps de getting-dressed. */
export function GettingDressedListenExtras({
  showPortuguese,
}: EverydayLessonSlotProps) {
  return (
    <>
      <section
        className="mt-6 rounded-xl bg-(--white) p-4"
        aria-labelledby="fasteners-heading"
      >
        <h3 id="fasteners-heading" className="text-xl font-black">
          Fasteners
        </h3>
        <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">
          Fechos e formas de prender roupas e acessórios.
        </p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {fasteners.map((item) => (
            <li
              key={item.name}
              className="flex items-start gap-3 rounded-xl bg-(--surface) p-3"
            >
              <img
                src={item.image}
                alt={item.alt}
                width={512}
                height={512}
                loading="lazy"
                className="size-20 shrink-0 rounded-lg object-cover"
              />
              <div className="min-w-0">
                <h4 className="font-bold">{item.name}</h4>
                {showPortuguese && (
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {item.translation}
                  </p>
                )}
                <p className="mt-1 text-sm">{item.sentence}</p>
                {showPortuguese && (
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {item.sentenceTranslation}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-5 rounded-xl bg-(--white) p-4">
        <h3 className="font-bold">Preste atenção</h3>
        <p className="mt-1 text-sm">
          <strong>Put on</strong> descreve a ação de vestir uma peça.{" "}
          <strong>Get dressed</strong> resume o processo de se vestir.
        </p>
      </div>
    </>
  );
}

/** Secção extra da rotina da Laura (getting-dressed). */
export function GettingDressedLauraSection({
  language,
  showPortuguese,
}: EverydayLessonSlotProps) {
  return (
    <Surface
      as="section"
      className="mt-4"
      aria-labelledby="laura-heading"
    >
      <div className="mb-5">
        <h2 id="laura-heading" className="text-2xl font-black">
          Laura’s Routine
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Laura veste-se para o trabalho, para uma festa e para um passeio
          casual.
        </p>
      </div>

      <EverydayFullAudio
        folder={gettingDressedWomanAudio}
        sentences={[
          ...lauraDressingSteps,
          ...lauraPartySteps,
          ...lauraOtherOutfitSteps,
        ].map((item) => everydaySentence(item.sentence))}
      />

      <h3 className="mb-3 text-xl font-black">Dressing for Work</h3>
      <EverydayLanguageControls {...language} />
      <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">
        Laura veste uma saia e uma blusa, depois coloca a meia-calça e os
        sapatos para trabalhar.
      </p>
      <EverydayStepGrid
        steps={lauraDressingSteps}
        folder={gettingDressedWomanAudio}
        showPortuguese={showPortuguese}
      />

      <section className="mt-6" aria-labelledby="party-outfit-heading">
        <h3 id="party-outfit-heading" className="text-xl font-black">
          Getting Dressed for a Party
        </h3>
        <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">
          Laura se maquia, veste o vestido verde e coloca os brincos antes da
          festa.
        </p>
        <EverydayStepGrid
          steps={lauraPartySteps}
          folder={gettingDressedWomanAudio}
          offset={7}
          showPortuguese={showPortuguese}
        />
      </section>

      <section className="mt-6" aria-labelledby="another-outfit-heading">
        <h3 id="another-outfit-heading" className="text-xl font-black">
          Another outfit
        </h3>
        <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">
          Para um visual casual, Laura veste uma camiseta e uma calça jeans,
          depois calça as meias e os tênis.
        </p>
        <EverydayStepGrid
          steps={lauraOtherOutfitSteps}
          folder={gettingDressedWomanAudio}
          offset={10}
          showPortuguese={showPortuguese}
        />
      </section>

      <div className="mt-5 rounded-xl bg-(--white) p-4">
        <h3 className="font-bold">Preste atenção</h3>
        <p className="mt-1 text-sm">
          <strong>Put on</strong> é a ação de vestir ou calçar uma peça.{" "}
          <strong>Wear</strong> descreve a roupa que a pessoa já está usando.
        </p>
      </div>
    </Surface>
  );
}

/** Notas extra no fim do Listen Steps de Dressing for Hot Weather. */
export function WeatherHotListenExtras() {
  return (
    <>
      <p className="mt-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
        Dressing this way keeps her cool.
      </p>

      <div className="mt-4 grid gap-3 rounded-xl bg-(--white) p-4 sm:grid-cols-3">
        <div>
          <p className="text-sm font-black">Cotton</p>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            A fabric that comes from the cotton plant.
          </p>
        </div>
        <div>
          <p className="text-sm font-black">Thin vs. Thick clothes</p>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Light, thin fabrics for hot days; heavy, thick fabrics for cold
            days.
          </p>
        </div>
        <div>
          <p className="text-sm font-black">Indoors vs. Outdoors</p>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            If something is inside a building, it is indoors.
          </p>
        </div>
      </div>
    </>
  );
}

/** Secção extra de Dressing for Cold Weather. */
export function WeatherColdSection({ showPortuguese }: EverydayLessonSlotProps) {
  return (
    <Surface as="section" className="mt-4">
      <div className="mb-4">
        <h2 className="text-2xl font-black">Dressing for Cold Weather</h2>
        <p className="mt-1 text-base text-slate-600 dark:text-slate-300">
          If it’s cold, Pam wears heavy clothes:
        </p>
      </div>

      <EverydayFullAudio
        folder={coldWeatherAudio}
        sentences={coldWeatherSteps.map((item) =>
          everydaySentence(item.sentence),
        )}
      />

      <EverydayStepGrid
        steps={coldWeatherSteps}
        folder={coldWeatherAudio}
        showPortuguese={showPortuguese}
        variant="weather"
        columns={3}
      />

      <p className="mt-4 text-sm font-semibold text-slate-600 dark:text-slate-300">
        Dressing this way keeps her warm.
      </p>

      <div className="mt-4 rounded-xl bg-(--white) p-4">
        <p className="text-sm font-black">Wool</p>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          A fabric that comes from a sheep.
        </p>
      </div>
    </Surface>
  );
}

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

/** Prática interactiva de Locations (mapa ainda em esboço). */
export function LocationsPractice({
  practiceBlock = "lower",
  practiceHeading,
}: EverydayLessonSlotProps) {
  const [selected, setSelected] = useState(everydayLocations[0]?.id ?? "");
  const current = everydayLocations.find((item) => item.id === selected);

  if (practiceBlock === "higher") {
    return (
      <PracticeActivities
        id="practice-higher"
        heading={practiceHeading ?? practicePageHeading("higher")}
        activities={[]}
      />
    );
  }

  return (
    <PracticeActivities
      id="practice-lower"
      heading={practiceHeading ?? practicePageHeading("lower")}
      activities={[
        {
          id: "practice-locations",
          title: "Locations",
          content: (
            <>
              <div className="mb-4 flex flex-wrap items-center justify-end gap-2">
                <p className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-800">
                  Esboço — mapa ilustrado a seguir
                </p>
              </div>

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

              <div className="mt-4 rounded-xl bg-(--white) p-4">
                {current && (
                  <>
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                      {locationKindLabels[current.kind]}
                    </p>
                    <h3 className="text-2xl font-black">{current.name}</h3>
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
                        className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors ${isSelected ? "bg-(--white) ring-2 ring-sky-600" : "bg-(--white) hover:bg-(--surface)"}`}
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
            </>
          ),
        },
      ]}
    />
  );
}
