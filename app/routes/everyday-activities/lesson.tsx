import { Navigate, useParams } from "react-router";

import { EverydayLesson } from "@/components/content/EverydayLesson";
import { everydayLessonRegistry } from "@/data/learn/specific-purposes/everyday-activities/lesson-registry";

export default function EverydayLessonRoute() {
  const { lesson, step } = useParams();
  const current = lesson ? everydayLessonRegistry[lesson] : undefined;

  if (!current) return <Navigate to="/everyday-activities" replace />;

  return <EverydayLesson lesson={current} step={step} />;
}
