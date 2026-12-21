import { Link, Navigate, useNavigate, useParams } from "react-router";
import { BookOpenText } from "lucide-react";

import { ActionTextRow } from "@/components/content/ActionTextRow";
import { PageHeader } from "@/components/content/PageHeader";
import { SequenceNavigation } from "@/components/content/SequenceNavigation";
import { VocabularyExample } from "@/components/content/VocabularyExample";
import { PageContainer } from "@/components/layout/PageContainer";
import { Surface } from "@/components/ui/Surface";
import { acabar } from "@/data/language/vocabulary/como-se-diz/acabar";
import { miolo } from "@/data/language/vocabulary/como-se-diz/miolo";

const sectionPath = "/vocabulary/como-se-diz";
const entries = [acabar, miolo];

export default function ComoSeDiz() {
  const { entry } = useParams();
  const navigate = useNavigate();
  const topic = entries.find(({ id }) => id === entry);
  if (entry && !topic) return <Navigate to={sectionPath} replace />;

  return (
    <PageContainer>
      <div className="grid gap-4" lang="pt-BR">
        <PageHeader
          eyebrow={topic ? "Vocabulary • Como se diz?" : "Language • Vocabulary"}
          title={topic ? `Como se diz “${topic.title.toLowerCase()}” em inglês?` : "Como se diz?"}
        />
        {topic ? (
          <>
            <p>{topic.introduction}</p>
            {topic.uses.map(({ word, meaning, examples }) => (
              <Surface key={word} title={word}>
                <p>{meaning}</p>
                <ul className="mt-3 grid gap-2">
                  {examples.map(([english, portuguese]) => (
                    <VocabularyExample key={english} english={english} portuguese={portuguese} />
                  ))}
                </ul>
              </Surface>
            ))}
            <Surface title="Compare">{topic.contrast}</Surface>
            <SequenceNavigation
              previousLabel="Como se diz?"
              onPrevious={() => navigate(sectionPath)}
              ariaLabel="Como se diz?"
            />
          </>
        ) : (
          <Surface>
            <p className="mb-4">Parta do português e descubra como dizer em inglês, de acordo com o contexto.</p>
            <ul className="grid gap-2">
              {entries.map(({ id, title, summary }) => (
                <li key={id}>
                  <Link to={`${sectionPath}/${id}`} className="group block rounded-xl hover:bg-(--surface) focus-visible:outline-2 focus-visible:outline-offset-2">
                    <ActionTextRow as="div" action={
                      <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-xl border border-(--button-border) bg-linear-to-b from-(--button-outer-start) to-(--button-outer-end) p-1 shadow-sm">
                        <span className="grid size-full place-items-center rounded-lg bg-linear-to-b from-(--button-inner-start) to-(--button-inner-end)">
                          <BookOpenText className="size-4.5 text-(--button-icon)" />
                        </span>
                      </span>
                    }>
                      <strong>{title}</strong>
                      <span className="mt-1 block text-sm">{summary}</span>
                    </ActionTextRow>
                  </Link>
                </li>
              ))}
            </ul>
          </Surface>
        )}
      </div>
    </PageContainer>
  );
}
