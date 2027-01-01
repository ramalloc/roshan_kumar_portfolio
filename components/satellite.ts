import { BoxGeometry, Vector3, Euler } from "three";
// Project the six faces of each satellite part and paint them from back to front.
const box = new BoxGeometry();
const position = box.getAttribute("position");
const parts: [number, number, number, number, number, number, string][] = [
  [0, 0, 0, 1, 0.88, 0.83, "#e6a249"],
  [0, 0.02, 0.49, 0.7, 0.68, 0.18, "#d0dbea"],
  [0, 0.02, 0.62, 0.46, 0.46, 0.16, "#1f3147"],
  [0, 0, 0, 4, 0.12, 0.12, "#f1dbb1"],
  [0, -0.65, 0, 0.08, 0.55, 0.08, "#d4d6df"],
];
for (const side of [-1, 1]) {
  parts.push([side * 1.76, 0, 0, 1.9, 1.04, 0.09, "#b2c6d6"]);
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 2; j++)
      parts.push([
        side * (1.09 + i * 0.45),
        j * 0.48 - 0.24,
        0.065,
        0.413,
        0.432,
        0.035,
        "#3c68ae",
      ]);
}
export function satellite(
  c: CanvasRenderingContext2D,
  scale: number,
  phase: number,
  on: boolean,
) {
  const rotation = new Euler(
    0.37 * Math.cos(phase),
    0.58 * Math.sin(phase),
    -0.35 + 0.34 * Math.cos(phase),
  );
  const faces = [];
  for (const [x, y, z, w, h, d, color] of parts) {
    for (let face = 0; face < 6; face++) {
      const vertices = [0, 1, 3, 2].map((i) => {
        const v = new Vector3().fromBufferAttribute(position, face * 4 + i);
        v.set(x + v.x * w, y + v.y * h, z + v.z * d).applyEuler(rotation);
        return v;
      });
      const [a, b, f] = vertices;
      const n = b.clone().sub(a).cross(f.clone().sub(a)).normalize();
      if (n.z >= 0) continue;
      faces.push({
        vertices,
        depth: vertices.reduce((s, p) => s + p.z, 0),
        color,
        light: Math.max(0.05, Math.min(0.7, 0.35 - 0.4 * n.x - 0.55 * n.y)),
      });
    }
  }
  c.save();
  c.scale(scale, scale);
  for (const face of faces.sort((a, b) => a.depth - b.depth)) {
    c.beginPath();
    for (const v of face.vertices)
      c.lineTo((v.x * 12) / (12 - v.z), (v.y * 12) / (12 - v.z));
    c.closePath();
    c.fillStyle = face.color;
    c.fill();
    c.fillStyle = "rgba(1,7,22," + face.light + ")";
    c.fill();
  }
  const beacon = new Vector3(0, -0.96, 0).applyEuler(rotation);
  c.fillStyle = on ? "#78ffbb" : "#ffb358";
  c.shadowColor = c.fillStyle;
  c.shadowBlur = on ? 24 : 9;
  c.beginPath();
  c.arc(beacon.x, beacon.y, on ? 0.24 : 0.12, 0, Math.PI * 2);
  c.fill();
  c.restore();
}
