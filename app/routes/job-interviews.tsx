import { ChevronRight } from "lucide-react";

import { PageHeader } from "@/components/content/PageHeader";
import { PageContainer } from "@/components/layout/PageContainer";
import { AudioPlayer } from "@/components/ui/AudioPlayer";
import { Card } from "@/components/ui/Card";
import { TextArea } from "@/components/ui/TextArea";
import {
  jobInterviewNotes,
  jobInterviewQuestions,
  jobInterviewVocabulary,
  type JobInterviewQuestion,
} from "@/data/learn/specific-purposes/job-interviews/questions";
import { useJobInterviewAnswers } from "@/hooks/useJobInterviewAnswers";

const saveStatusLabel = {
  idle: "Sua resposta é salva automaticamente ao sair do campo.",
  saving: "Salvando…",
  saved: "Resposta salva.",
  error: "Não foi possível salvar. Tente novamente.",
} as const;

function groupAnswersByProfession(
  answers: JobInterviewQuestion["answers"],
): { profession: string; answers: JobInterviewQuestion["answers"] }[] {
  const groups = new Map<string, JobInterviewQuestion["answers"]>();

  for (const answer of answers) {
    const group = groups.get(answer.profession);
    if (group) {
      group.push(answer);
    } else {
      groups.set(answer.profession, [answer]);
    }
  }

  return [...groups.entries()]
    .map(([profession, professionAnswers]) => ({
      profession,
      answers: professionAnswers,
    }))
    .sort((a, b) => a.profession.localeCompare(b.profession, "pt-BR"));
}

function InterviewAnswerBody({
  profession,
  subtitle,
  text,
  note,
}: JobInterviewQuestion["answers"][number]) {
  return (
    <>
      {/* Sem MP3 ainda: o AudioPlayer usa a voz do navegador. */}
      <AudioPlayer
        src=""
        fallbackText={text}
        ariaLabel={`Ouvir a resposta de ${profession}${subtitle ? ` (${subtitle})` : ""}`}
        withBottomMargin={false}
      />
      <p className="mt-4">{text}</p>
      <p className="mt-2 text-sm text-slate-500">
        <strong>Nota:</strong> {note}
      </p>
    </>
  );
}

export default function JobInterviews() {
  const { session, canSave, answers, status, loadError, update, save } =
    useJobInterviewAnswers();

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Learn • Specific Purposes"
        title="Job Interviews"
        subtitle="Perguntas e respostas com notas em português"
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
              answers: possibleAnswers,
              expressions,
              tip,
            },
            index,
          ) => (
            <article
              key={question}
              className="overflow-hidden rounded-xl bg-(--surface)"
            >
              <header className="border-b border-gray-200 bg-gray-200 p-4 dark:border-gray-600 dark:bg-gray-700">
                <p className="text-xs font-bold uppercase text-orange-700">
                  Pergunta {index + 1}
                </p>
                <h2 className="text-2xl font-black text-black dark:text-(--text-color)">
                  {question}
                </h2>
                <p className="mt-1 text-sm italic text-slate-600">
                  Em português: {translation}
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  <strong>O que o entrevistador quer saber:</strong> {focus}
                </p>
              </header>

              <div className="p-4 mb-6">
                <p className="text-xs font-bold uppercase text-orange-700">
                  Respostas possíveis por área
                </p>
                <div className="mt-2 grid gap-2">
                  {groupAnswersByProfession(possibleAnswers).map(
                    ({ profession, answers: professionAnswers }) => (
                      <details
                        key={profession}
                        className="group/profession rounded-xl bg-(--background) p-4 leading-relaxed"
                      >
                        <summary className="flex cursor-pointer list-none items-center gap-2 mb-3 font-bold [&::-webkit-details-marker]:hidden">
                          <ChevronRight
                            aria-hidden="true"
                            className="size-5 shrink-0 transition-transform group-open/profession:rotate-90"
                          />
                          {profession}
                        </summary>
                        <div className="grid gap-2">
                          {professionAnswers.map((answer) =>
                            answer.subtitle ? (
                              <details
                                key={answer.subtitle}
                                className="group/variant rounded-lg bg-(--surface) p-3"
                              >
                                <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-bold uppercase text-orange-700 [&::-webkit-details-marker]:hidden">
                                  <ChevronRight
                                    aria-hidden="true"
                                    className="size-4 shrink-0 transition-transform group-open/variant:rotate-90"
                                  />
                                  {answer.subtitle}
                                </summary>
                                <div className="mt-3">
                                  <InterviewAnswerBody {...answer} />
                                </div>
                              </details>
                            ) : (
                              <div key={answer.text} className="p-1">
                                <InterviewAnswerBody {...answer} />
                              </div>
                            ),
                          )}
                        </div>
                      </details>
                    ),
                  )}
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

                <div className="mt-4">
                  <label
                    htmlFor={`answer-${id}`}
                    className="text-xs font-bold uppercase text-orange-700"
                  >
                    Sua versão
                  </label>
                  <TextArea
                    id={`answer-${id}`}
                    value={answers[id] ?? ""}
                    onChange={(event) => update(id, event.target.value)}
                    onBlur={(event) => void save(id, event.target.value)}
                    disabled={!canSave}
                    rows={4}
                    placeholder={
                      canSave
                        ? "Escreva sua própria resposta usando as expressões acima."
                        : "Entre na sua conta para salvar sua resposta."
                    }
                    className="mt-2"
                  />
                  <p className="mt-1 text-xs text-slate-500">
                    {canSave
                      ? saveStatusLabel[status[id] ?? "idle"]
                      : session?.role === "teacher"
                        ? "Esta resposta é editada pelo aluno."
                        : "Entre na sua conta para salvar sua resposta."}
                  </p>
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
        <Card title="Notas para brasileiros">
          <ul className="list-disc list-outside space-y-2 pl-6 leading-relaxed">
            {jobInterviewNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </Card>

        <Card title="Vocabulário essencial">
          <dl className="grid gap-2 sm:grid-cols-2">
            {jobInterviewVocabulary.map(({ en, pt }) => (
              <div key={en} className="rounded-xl bg-(--background) p-3">
                <dt className="font-bold">{en}</dt>
                <dd className="text-sm text-slate-500">{pt}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </div>
    </PageContainer>
  );
}
