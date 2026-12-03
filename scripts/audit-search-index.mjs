import { readFileSync } from "node:fs";
import { join } from "node:path";

// A busca global monta o índice de várias fontes automáticas (navbar, aulas,
// audiobooks, músicas...). Só `pageItems` é escrito à mão, então é o único lugar
// onde uma rota pode apodrecer em silêncio: a busca continuaria oferecendo um
// link que não existe mais. Este script compara cada href de `pageItems` com as
// rotas declaradas em `app/routes.ts`.

const cwd = process.cwd();
const indexPath = join(cwd, "app", "search", "index-data.ts");
const routesPath = join(cwd, "app", "routes.ts");
const issues = [];

const readRoutes = () => {
  const source = readFileSync(routesPath, "utf8");
  const paths = [...source.matchAll(/\broute\(\s*"([^"]+)"/g)].map(
    ([, path]) => path,
  );

  // `index("routes/home.tsx")` é a rota "/".
  if (/\bindex\(\s*"/.test(source)) paths.push("/");

  return paths;
};

const readPageItems = () => {
  const source = readFileSync(indexPath, "utf8");
  const block = source.match(/const pageItems[^=]*=\s*\[([\s\S]*?)\n\];/);

  if (!block) {
    issues.push(`${indexPath}: could not find the pageItems array`);
    return [];
  }

  return [...block[1].matchAll(/href:\s*"([^"]+)"/g)].map(([, href]) => href);
};

const segments = (path) => path.split("/").filter(Boolean);

const matchesRoute = (href, routePath) => {
  const hrefSegments = segments(href);
  const routeSegments = segments(routePath);

  for (let index = 0; index < routeSegments.length; index += 1) {
    const segment = routeSegments[index];

    // "/levels/*" aceita qualquer continuação.
    if (segment === "*") return true;

    if (!segment.startsWith(":")) {
      if (hrefSegments[index] !== segment) return false;
      continue;
    }

    // Parâmetro opcional: "/vocabulary/como-se-diz/:entry?" aceita a rota base.
    if (segment.endsWith("?")) {
      if (hrefSegments.length === index) return true;
      continue;
    }

    if (index >= hrefSegments.length) return false;
  }

  return hrefSegments.length === routeSegments.length;
};

const routes = readRoutes();
const pageItems = readPageItems();
const seen = new Map();

for (const href of pageItems) {
  if (seen.has(href)) {
    issues.push(`pageItems: "${href}" appears more than once`);
    continue;
  }
  seen.set(href, true);

  if (!routes.some((routePath) => matchesRoute(href, routePath))) {
    issues.push(`pageItems: "${href}" does not match any route in app/routes.ts`);
  }
}

if (issues.length > 0) {
  console.error(`Search index audit found ${issues.length} blocking issue(s):`);
  for (const issue of issues) console.error(`- ${issue}`);
  process.exitCode = 1;
} else {
  console.log(
    `Search index audit passed: ${pageItems.length} manual page item(s) match a declared route.`,
  );
}
