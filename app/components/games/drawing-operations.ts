export type Point = [number, number];
export type DrawOperation =
  | { tool: "brush" | "eraser"; points: Point[]; color: string; width: number }
  | { tool: "bucket"; point: Point; color: string };

export const CANVAS_WIDTH = 1000;
export const CANVAS_HEIGHT = 600;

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
