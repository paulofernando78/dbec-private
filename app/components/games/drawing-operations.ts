import { MAX_STROKE_POINTS } from "../../../shared/draw.mjs";

export type Point = [number, number];
export type ShapeTool = "line" | "rectangle" | "ellipse";
export type DrawTool = "brush" | "eraser" | "bucket" | ShapeTool;
export type DrawOperation =
  | { tool: "brush" | "eraser" | ShapeTool; points: Point[]; color: string; width: number; filled?: boolean }
  | { tool: "bucket"; point: Point; color: string };

export const CANVAS_WIDTH = 1000;
export const CANVAS_HEIGHT = 600;

// Distância (em coordenadas normalizadas) que ainda conta como parte do traço.
// Abaixo disso o ponto é redundante e só ocuparia espaço na mensagem.
const SIMPLIFY_EPSILON = 0.0015;

const distanceToLine = (point: Point, start: Point, end: Point) => {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const length = Math.hypot(dx, dy);

  if (length === 0) return Math.hypot(point[0] - start[0], point[1] - start[1]);

  return (
    Math.abs(dy * point[0] - dx * point[1] + end[0] * start[1] - end[1] * start[0]) /
    length
  );
};

// Ramer–Douglas–Peucker: mantém os extremos e os pontos que realmente mudam a
// direção do traço. Um traço longo e rápido chega com centenas de pontos, mas a
// forma continua a mesma com poucos.
const simplifyPoints = (points: Point[], epsilon: number): Point[] => {
  if (points.length <= 2) return points;

  const start = points[0];
  const end = points[points.length - 1];
  let farthestIndex = 0;
  let farthestDistance = 0;

  for (let index = 1; index < points.length - 1; index += 1) {
    const distance = distanceToLine(points[index], start, end);
    if (distance > farthestDistance) {
      farthestDistance = distance;
      farthestIndex = index;
    }
  }

  if (farthestDistance <= epsilon) return [start, end];

  const left = simplifyPoints(points.slice(0, farthestIndex + 1), epsilon);
  const right = simplifyPoints(points.slice(farthestIndex), epsilon);
  return [...left.slice(0, -1), ...right];
};

// O servidor recusa traços com mais de MAX_STROKE_POINTS. Compactar aqui evita
// que um traço longo seja descartado em silêncio e nunca apareça para os outros.
export function compactStrokePoints(points: Point[]): Point[] {
  if (points.length <= MAX_STROKE_POINTS) return points;

  let compacted = simplifyPoints(points, SIMPLIFY_EPSILON);
  if (compacted.length <= MAX_STROKE_POINTS) return compacted;

  // Caso extremo: mantém início e fim e distribui o restante por igual.
  const step = (compacted.length - 1) / (MAX_STROKE_POINTS - 1);
  compacted = Array.from(
    { length: MAX_STROKE_POINTS },
    (_, index) => compacted[Math.round(index * step)],
  );
  return compacted;
}

function fillRegion(context: CanvasRenderingContext2D, point: Point, color: string) {
  const image = context.getImageData(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  const data = image.data;
  const x = Math.min(CANVAS_WIDTH - 1, Math.floor(point[0] * CANVAS_WIDTH));
  const y = Math.min(CANVAS_HEIGHT - 1, Math.floor(point[1] * CANVAS_HEIGHT));
  const start = (y * CANVAS_WIDTH + x) * 4;
  const target = [data[start], data[start + 1], data[start + 2], data[start + 3]];
  const fill = [1, 3, 5].map((offset) => Number.parseInt(color.slice(offset, offset + 2), 16));
  if (target[0] === fill[0] && target[1] === fill[1] && target[2] === fill[2] && target[3] === 255) return;

  const visited = new Uint8Array(CANVAS_WIDTH * CANVAS_HEIGHT);
  const queue = new Int32Array(CANVAS_WIDTH * CANVAS_HEIGHT);
  let head = 0;
  let tail = 0;
  queue[tail++] = y * CANVAS_WIDTH + x;
  visited[y * CANVAS_WIDTH + x] = 1;
  while (head < tail) {
    const pixel = queue[head++];
    const offset = pixel * 4;
    if (data[offset] !== target[0] || data[offset + 1] !== target[1] || data[offset + 2] !== target[2] || data[offset + 3] !== target[3]) continue;
    data[offset] = fill[0];
    data[offset + 1] = fill[1];
    data[offset + 2] = fill[2];
    data[offset + 3] = 255;
    const px = pixel % CANVAS_WIDTH;
    const neighbors = [px > 0 ? pixel - 1 : -1, px < CANVAS_WIDTH - 1 ? pixel + 1 : -1, pixel >= CANVAS_WIDTH ? pixel - CANVAS_WIDTH : -1, pixel < CANVAS_WIDTH * (CANVAS_HEIGHT - 1) ? pixel + CANVAS_WIDTH : -1];
    for (const neighbor of neighbors) {
      if (neighbor >= 0 && !visited[neighbor]) {
        visited[neighbor] = 1;
        queue[tail++] = neighbor;
      }
    }
  }
  context.putImageData(image, 0, 0);
}

export function renderDrawing(canvas: HTMLCanvasElement, operations: DrawOperation[]) {
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return;
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  for (const operation of operations) {
    if (operation.tool === "bucket") {
      fillRegion(context, operation.point, operation.color);
      continue;
    }
    if (operation.tool === "line" || operation.tool === "rectangle" || operation.tool === "ellipse") {
      const [start, end] = operation.points;
      if (!start || !end) continue;
      const x1 = start[0] * CANVAS_WIDTH;
      const y1 = start[1] * CANVAS_HEIGHT;
      const x2 = end[0] * CANVAS_WIDTH;
      const y2 = end[1] * CANVAS_HEIGHT;
      context.strokeStyle = operation.color;
      context.fillStyle = operation.color;
      context.lineWidth = operation.width;
      context.lineCap = "round";
      context.lineJoin = "round";
      context.beginPath();
      if (operation.tool === "line") {
        context.moveTo(x1, y1);
        context.lineTo(x2, y2);
      } else if (operation.tool === "rectangle") {
        context.rect(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1));
      } else {
        context.ellipse((x1 + x2) / 2, (y1 + y2) / 2, Math.abs(x2 - x1) / 2, Math.abs(y2 - y1) / 2, 0, 0, Math.PI * 2);
      }
      if (operation.filled && operation.tool !== "line") context.fill();
      context.stroke();
      continue;
    }
    context.strokeStyle = operation.tool === "eraser" ? "#ffffff" : operation.color;
    context.lineWidth = operation.width;
    context.lineCap = "round";
    context.lineJoin = "round";
    context.beginPath();
    operation.points.forEach(([x, y], index) => {
      if (index === 0) context.moveTo(x * CANVAS_WIDTH, y * CANVAS_HEIGHT);
      else context.lineTo(x * CANVAS_WIDTH, y * CANVAS_HEIGHT);
    });
    context.stroke();
  }
}
