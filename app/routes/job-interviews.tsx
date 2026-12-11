import { Collapsible } from "@/components/content/Collapsible";
import { PageHeader } from "@/components/content/PageHeader";
import { TableOfContents } from "@/components/content/TableOfContents";
import { PageContainer } from "@/components/layout/PageContainer";
import { Audio } from "@/components/ui/Audio";
import { AudioPlayer } from "@/components/ui/AudioPlayer";
import { Card } from "@/components/ui/Card";
import { TextArea } from "@/components/ui/TextArea";
import {
  jobInterviewClosing,
  jobInterviewNotes,
  jobInterviewOpening,
  jobInterviewQuestions,
  jobInterviewVocabulary,
  type InterviewArea,
  type InterviewExample,
  type InterviewStarter,
  type JobInterviewDialogueLine,
} from "@/data/learn/specific-purposes/job-interviews";
import { useJobInterviewAnswers } from "@/hooks/useJobInterviewAnswers";

const saveStatusLabel = {
  idle: "Sua resposta é salva automaticamente ao sair do campo.",
  saving: "Salvando…",
  saved: "Resposta salva.",
  error: "Não foi possível salvar. Tente novamente.",
} as const;

function areaTitle({ profession, subtitle }: InterviewArea) {
  return subtitle ? `${profession} — ${subtitle}` : profession;
}

function InterviewExampleBody({
  text,
  note,
  audio,
  ariaLabel,
}: InterviewExample & { ariaLabel: string }) {
  return (
    <>
      <AudioPlayer
        src={audio ?? ""}
        fallbackText={text}
        ariaLabel={ariaLabel}
        withBottomMargin={false}
        background="background"
      />
      <p className="mt-4">{text}</p>
      <p className="mt-2 text-sm text-slate-500">
        <strong>Nota:</strong> {note}
      </p>
    </>
  );
}

function StarterList({ starters }: { starters: InterviewStarter[] }) {
  return (
    <ul className="mt-2 grid gap-2 text-sm">
      {starters.map(({ en, pt }) => (
        <li key={en}>
          <strong>{en}</strong>
          <span className="block text-xs text-slate-500">{pt}</span>
        </li>
      ))}
    </ul>
  );
}

function DialogueBubble({
  speaker,
  text,
  translation,
}: JobInterviewDialogueLine) {
  const isCandidate = speaker === "Candidate";
  return (
    <div className={`flex ${isCandidate ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[90%] rounded-xl p-4 sm:max-w-[80%] ${
          isCandidate ? "bg-orange-100 dark:bg-orange-950" : "bg-(--background)"
        }`}
      >
        <p className="text-xs font-bold uppercase text-orange-700">
          {isCandidate ? "Você (candidate)" : "Interviewer"}
        </p>
        <p className="mt-1 font-semibold">{text}</p>
        <p className="mt-1 text-sm italic text-slate-500">{translation}</p>
      </div>
    </div>
  );
}

export default function JobInterviews() {
  const { session, canSave, answers, status, loadError, update, save } =
    useJobInterviewAnswers();

  const saveStatusText = (id: string) =>
    canSave
      ? saveStatusLabel[status[id] ?? "idle"]
      : session?.role === "teacher"
        ? "Esta resposta é editada pelo aluno."
        : "Entre na sua conta para salvar sua resposta.";

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Learn • Specific Purposes"
        title="Job Interviews"
        subtitle="Perguntas e respostas com notas em português"
      />

      <TableOfContents
        items={[
          ...jobInterviewQuestions.map(({ id, question }, index) => ({
            href: id,
            label: `${index + 1}. ${question}`,
          })),
          { href: "job-interview-notes", label: "Notas para brasileiros" },
          { href: "job-interview-vocabulary", label: "Vocabulário essencial" },
          {
            href: "job-interview-dialogue",
            label: "Diálogo completo com o entrevistador",
          },
        ]}
      />

      {loadError && (
        <p className="mb-4 text-sm font-semibold text-red-600">{loadError}</p>
      )}

      <div className="grid gap-4">
        {jobInterviewQuestions.map(
          (
            {
              id,
              question,
              translation,
              focus,
              audio,
              starters: questionStarters,
              areas,
              expressions,
              tip,
            },
            index,
          ) => (
            <article
              key={question}
              id={id}
              className="scroll-mt-4 overflow-hidden rounded-xl bg-(--surface)"
            >
              <header className="border-b border-gray-200 bg-gray-200 p-4 dark:border-gray-600 dark:bg-gray-700">
                <p className="text-xs font-bold uppercase text-orange-700">
                  Pergunta {index + 1}
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <Audio
                    asButton
                    src={audio ?? ""}
                    fallbackText={question}
                    speechLang="en-US"
                    ariaLabel={`Ouvir a pergunta ${index + 1} em inglês`}
                  />
                  <h2 className="text-2xl font-black text-black dark:text-(--text-color)">
                    {question}
                  </h2>
                </div>
                <p className="mt-1 text-sm italic text-slate-600">
                  Em português: {translation}
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  <strong>O que o entrevistador quer saber:</strong> {focus}
                </p>
              </header>

              <div className="p-4 mb-6">
                <p className="text-xs font-bold uppercase text-orange-700">
                  Respostas por área
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Três exemplos por área e, no fim de cada uma, formas de
                  começar.
                </p>

                <div className="mt-4 rounded-xl bg-(--surface) p-4">
                  <p className="text-xs font-bold uppercase text-orange-700">
                    Formas de começar
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Servem para qualquer área. Depois, dentro de cada área, você
                    encontra as aberturas específicas dela.
                  </p>
                  <StarterList starters={questionStarters} />
                </div>

                <div className="mt-2 grid gap-2">
                  {areas.map((area, areaIndex) => {
                    const title = areaTitle(area);
                    return (
                      <Collapsible
                        key={title}
                        title={title}
                        defaultOpen={areaIndex === 0}
                      >
                        <div className="grid gap-5">
                          {area.examples.map((example, exampleIndex) => {
                            const label = `Exemplo ${exampleIndex + 1}`;
                            return (
                              <div
                                key={label}
                                className="rounded-xl bg-(--surface) p-4"
                              >
                                <p className="text-xs font-bold uppercase text-slate-500 mb-4">
                                  {label}
                                </p>
                                <InterviewExampleBody
                                  {...example}
                                  ariaLabel={`Ouvir o ${label.toLowerCase()} de ${title}`}
                                />
                              </div>
                            );
                          })}

                          {area.starters && area.starters.length > 0 && (
                            <div className="rounded-xl bg-(--surface) p-4">
                              <p className="text-xs font-bold uppercase text-orange-700">
                                Formas de começar desta área
                              </p>
                              <StarterList starters={area.starters} />
                            </div>
                          )}
                        </div>
                      </Collapsible>
                    );
                  })}
                </div>

                <div className="mt-4 rounded-xl bg-(--background) p-4">
                  <p className="text-xs font-bold uppercase text-orange-700">
                    Expressões úteis
                  </p>
                  <ul className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
                    {expressions.map(({ en, pt }) => (
                      <li key={en}>
                        <strong>{en}</strong> — {pt}
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-4 text-sm">
                  <strong>Dica:</strong> {tip}
                </p>
              </div>
            </article>
          ),
        )}
      </div>

      <div className="mt-4 grid gap-4">
        <Card
          id="job-interview-notes"
          title="Notas para brasileiros"
          className="scroll-mt-4"
        >
          <ul className="list-disc list-outside space-y-2 pl-6 leading-relaxed">
            {jobInterviewNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </Card>

        <Card
          id="job-interview-vocabulary"
          title="Vocabulário essencial"
          className="scroll-mt-4"
        >
          <dl className="grid gap-2 sm:grid-cols-2">
            {jobInterviewVocabulary.map(({ en, pt }) => (
              <div key={en} className="rounded-xl bg-(--background) p-3">
                <dt className="font-bold">{en}</dt>
                <dd className="text-sm text-slate-500">{pt}</dd>
              </div>
            ))}
          </dl>
        </Card>

        <Card
          id="job-interview-dialogue"
          title="Diálogo completo com o entrevistador"
          className="scroll-mt-4"
        >
          <p className="text-sm text-slate-500">
            A conversa começa com small talk, passa pelas perguntas principais e
            termina com os próximos passos. Onde aparece “Você (candidate)”,
            escreva a sua versão da resposta.
          </p>

          <div className="mt-4 grid gap-4">
            {jobInterviewOpening.map((line) => (
              <DialogueBubble key={line.text} {...line} />
            ))}

            {jobInterviewQuestions.map(
              ({ id, question, translation }, index) => (
                <div key={id} className="grid gap-2">
                  <DialogueBubble
                    speaker="Interviewer"
                    text={question}
                    translation={translation}
                  />

                  <div className="rounded-xl border border-dashed border-orange-300 bg-(--background) p-4">
                    <label
                      htmlFor={`dialogue-answer-${id}`}
                      className="text-xs font-bold uppercase text-orange-700"
                    >
                      Você (candidate) — Sua versão
                    </label>
                    <TextArea
                      id={`dialogue-answer-${id}`}
                      value={answers[id] ?? ""}
                      onChange={(event) => update(id, event.target.value)}
                      onBlur={(event) => void save(id, event.target.value)}
                      disabled={!canSave}
                      rows={4}
                      placeholder={
                        canSave
                          ? `Escreva sua resposta para a pergunta ${index + 1}.`
                          : "Entre na sua conta para salvar sua resposta."
                      }
                      className="mt-2"
                    />
                    <p className="mt-1 text-xs text-slate-500">
                      {saveStatusText(id)}
                    </p>
                  </div>
                </div>
              ),
            )}

            {jobInterviewClosing.map((line) => (
              <DialogueBubble key={line.text} {...line} />
            ))}
          </div>
        </Card>
      </div>
    </PageContainer>
  );
}
