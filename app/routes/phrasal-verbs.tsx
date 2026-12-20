import { ActionTextRow } from "@/components/content/ActionTextRow";
import { PageHeader } from "@/components/content/PageHeader";
import { QuickRule } from "@/components/content/QuickRule";
import { TableOfContents } from "@/components/content/TableOfContents";
import { Surface } from "@/components/ui/Surface";
import { Audio } from "@/components/ui/Audio";
import {
  phrasalVerbGroups,
  phrasalVerbRules,
  type PhrasalVerbEntry,
} from "@/data/language/phrasal-verbs";

const sectionId = (slug: string) => `phrasal-verbs-${slug}`;

function PhrasalVerbItem({ entry }: { entry: PhrasalVerbEntry }) {
  return (
    <li className="rounded-xl bg-(--white) p-4">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <h3 lang="en" className="text-lg font-black text-(--text-color)">
          {entry.verb}
        </h3>
        <span className="text-sm font-semibold text-slate-500">
          {entry.meaning}
        </span>
      </div>

      <p className="mt-1 text-slate-500">{entry.explanation}</p>

      {entry.pattern && (
        <p
          lang="en"
          className="mt-3 rounded-lg bg-(--surface) px-3 py-2 font-mono text-sm"
        >
          {entry.pattern}
        </p>
      )}

      <ul className="mt-3 grid gap-2">
        {entry.examples.map((example) => (
          <ActionTextRow
            key={example.english}
            action={
              <Audio
                asButton
                src={example.english}
                fallbackText={example.english}
                speechLang="en-US"
                ariaLabel={`Play ${example.english}`}
                wrapperClassName="shrink-0 self-start"
              />
            }
          >
            <span lang="en" className="font-semibold text-(--text-color)">
              {example.english}
            </span>{" "}
            <span className="text-slate-500">{example.portuguese}</span>
          </ActionTextRow>
        ))}
      </ul>

      {entry.note && (
        <p className="mt-3 text-sm text-slate-500">
          <strong className="text-(--text-color)">Atenção:</strong>{" "}
          {entry.note}
        </p>
      )}
    </li>
  );
}

export default function PhrasalVerbs() {
  return (
    <div>
      <PageHeader
        eyebrow="Language • Phrasal Verbs"
        title="Phrasal Verbs"
        description="Os phrasal verbs mais comuns do inglês, explicados com exemplos e áudio."
      />

      <div className="grid gap-4">
        <TableOfContents
          items={[
            { href: "phrasal-verbs-como-funcionam", label: "Como funcionam" },
            ...phrasalVerbGroups.map((group) => ({
              href: sectionId(group.slug),
              label: group.title,
            })),
          ]}
        />

        <Surface
          id="phrasal-verbs-como-funcionam"
          className="scroll-mt-4"
          title="Como funcionam"
        >
          <p lang="pt-BR" className="mb-4">
            Um phrasal verb é um verbo acompanhado de uma partícula — como up,
            off, on ou with — que muda o significado.{" "}
            <span lang="en">Get up</span> não é “pegar para cima”: é
            “levantar-se”. Aprenda o verbo inteiro, sempre com um exemplo.
          </p>

          <ul className="grid gap-3">
            {phrasalVerbRules.map((rule) => (
              <li key={rule.title} className="rounded-xl bg-(--white) p-4">
                <h3 className="font-black text-(--text-color)">
                  {rule.title}
                </h3>
                <p className="mt-1 text-slate-500">{rule.explanation}</p>
                <ul className="mt-2 grid gap-1 text-sm">
                  {rule.examples.map((example) => (
                    <li key={example} lang="en" className="font-mono">
                      {example}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Surface>

        {phrasalVerbGroups.map((group) => (
          <Surface
            key={group.slug}
            id={sectionId(group.slug)}
            className="scroll-mt-4"
            title={group.title}
          >
            <p className="mb-4 text-slate-500">{group.description}</p>
            <ul className="grid gap-3">
              {group.verbs.map((entry) => (
                <PhrasalVerbItem key={entry.verb} entry={entry} />
              ))}
            </ul>
          </Surface>
        ))}

        <QuickRule>
          Anote cada phrasal verb com a partícula junto e uma frase completa.
          Assim você aprende o significado e a posição do objeto ao mesmo tempo.
        </QuickRule>
      </div>
    </div>
  );
}
