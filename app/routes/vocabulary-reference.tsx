import { PageHeader } from "@/components/content/PageHeader";
import {
  PracticeActivities,
  practicePageHeading,
} from "@/components/content/PracticeActivities";
import { TableOfContents } from "@/components/content/TableOfContents";
import { PhoneticText, VocabularyExample } from "@/components/content/VocabularyExample";
import { PageContainer } from "@/components/layout/PageContainer";
import { Surface } from "@/components/ui/Surface";
import { falseCognates } from "@/data/language/vocabulary/false-cognates";
import { homophonesHomographsHomonyms } from "@/data/language/vocabulary/homophones-homographs-homonyms";
import { Navigate, useParams } from "react-router";

const topics = new Map([
  ["false-cognates", falseCognates],
  ["homophones-homographs-homonyms", homophonesHomographsHomonyms],
]);

export default function VocabularyReference() {
  const { topic } = useParams();
  const data = topics.get(topic ?? "");
  if (!data) return <Navigate to="/vocabulary" replace />;

  return (
    <PageContainer>
      <div className="grid gap-4">
        <PageHeader eyebrow="Language • Vocabulary" title={data.title} subtitle={"englishTitle" in data && typeof data.englishTitle === "string" ? data.englishTitle : undefined} />
        <p>{data.introduction}</p>
        <TableOfContents
          items={[
            ...data.sections.map((section, index) => ({
              href: `vocabulary-section-${index + 1}`,
              label: section.title,
            })),
            { href: "vocabulary-practice-one", label: "Practice One" },
            { href: "vocabulary-practice-two", label: "Practice Two" },
          ]}
        />
        {data.sections.map((section, index) => (
          <Surface
            key={section.title}
            id={`vocabulary-section-${index + 1}`}
            className="scroll-mt-4"
            title={section.title}
          >
            <p>{section.explanation}</p>
            <ul className="mt-3 grid gap-2">
              {section.examples.map((example) => {
                const [english, portuguese] = example.split(" — ");
                return <VocabularyExample key={example} english={english} portuguese={portuguese} />;
              })}
            </ul>
          </Surface>
        ))}
        <PracticeActivities
          id="vocabulary-practice-one"
          heading={practicePageHeading("lower")}
          activities={[
            {
              id: "vocabulary-practice-questions",
              title: "Questions and Answers",
              content: (
                <div className="grid gap-3">
                  {data.practice.map(({ question, answer }) => (
                    <details key={question} className="rounded-lg bg-(--white) p-3">
                      <summary className="cursor-pointer font-semibold">{question}</summary>
                      <p className="mt-2"><PhoneticText text={answer} /></p>
                    </details>
                  ))}
                </div>
              ),
            },
          ]}
        />
        <PracticeActivities
          id="vocabulary-practice-two"
          heading={practicePageHeading("higher")}
          activities={[]}
        />
      </div>
    </PageContainer>
  );
}
