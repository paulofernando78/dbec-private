import { PageHeader } from "@/components/content/PageHeader";
import { PageContainer } from "@/components/layout/PageContainer";
import { Card } from "@/components/ui/Card";
import { jobInterviewQuestions } from "@/data/learn/specific-purposes/job-interviews/questions";

export default function JobInterviews() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Learn • Specific Purposes"
        title="Job Interviews"
        subtitle="Answer the most common questions with confidence"
        description="Prepare for your next interview with the questions employers ask most often and examples of clear, natural answers."
        footer={`${jobInterviewQuestions.length} common questions • Full lessons coming soon`}
      />

      <Card className="mb-4" inset>
        <p className="leading-relaxed">
          Read each question and choose the answer that is closest to your own
          experience. Adapt the details, say your answer aloud, and repeat it
          until it sounds natural. On the day of the interview, you do not need
          to repeat these answers word for word.
        </p>
      </Card>

      <div className="grid gap-4">
        {jobInterviewQuestions.map(({ question, focus, answers, tip }, index) => (
          <article
            key={question}
            className="overflow-hidden rounded-xl bg-(--surface)"
          >
            <header className="border-b border-gray-200 bg-gray-200 p-4 dark:border-gray-600 dark:bg-gray-700">
              <p className="text-xs font-bold uppercase text-orange-700">
                Question {index + 1}
              </p>
              <h2 className="text-2xl font-black text-black dark:text-(--text-color)">
                {question}
              </h2>
              <p className="mt-1 text-sm text-slate-500">{focus}</p>
            </header>

            <div className="p-4">
              <p className="text-xs font-bold uppercase text-orange-700">
                Possible answers
              </p>
              <ul className="mt-2 grid gap-2">
                {answers.map((answer) => (
                  <li
                    key={answer}
                    className="rounded-xl bg-(--background) p-4 leading-relaxed"
                  >
                    {answer}
                  </li>
                ))}
              </ul>

              {tip && (
                <p className="mt-4 text-sm">
                  <strong>Tip:</strong> {tip}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </PageContainer>
  );
}
