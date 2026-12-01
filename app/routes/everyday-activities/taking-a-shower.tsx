import { PageHeader } from "@/components/content/PageHeader";
import { PageContainer } from "@/components/layout/PageContainer";
import { Audio } from "@/components/ui/Audio";
import { showerSteps } from "@/data/learn/specific-purposes/everyday-activities/taking-a-shower";

export default function TakingAShower() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Learn • Specific Purposes"
        title="Taking a Shower"
        subtitle="Section 1 • Starting the Day"
        description="Acompanhe Eric tomando banho e se preparando depois, uma ação de cada vez."
      />

      <section className="rounded-xl bg-(--surface) p-4 sm:p-6">
        <div className="mb-5">
          <p className="text-sm font-bold uppercase tracking-wide text-slate-500">
            Unit 2
          </p>
          <h2 className="text-2xl font-black">Taking a Shower</h2>
        </div>

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {showerSteps.map((step, index) => (
            <li
              key={step.id}
              className="relative min-w-0 overflow-hidden rounded-xl bg-(--background)"
            >
              <span className="absolute right-2 top-2 z-10 rounded-lg bg-white/90 px-2 py-1 text-xs font-black text-slate-700 shadow-sm">
                {String(index + 1).padStart(2, "0")}
              </span>
              <img
                src={step.image}
                alt={step.alt}
                width={768}
                height={768}
                loading={index < 3 ? "eager" : "lazy"}
                className="aspect-square w-full object-cover"
              />
              <div className="p-3">
                <Audio
                  asButton
                  src={step.audio}
                  fallbackText={step.sentence}
                  speechLang="en-US"
                  ariaLabel={`Play ${step.sentence}`}
                  wrapperClassName="!w-full"
                />
                <p className="mt-2 font-semibold">{step.sentence}</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {step.translation}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </PageContainer>
  );
}
