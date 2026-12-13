import { Navigate } from "react-router";

/**
 * A antiga página de seleção de níveis deixou de existir: o navbar aponta
 * diretamente para cada nível. Quem chegar a /course entra no A1.
 */
export default function CourseRedirect() {
  return <Navigate to="/course/a1" replace />;
}
