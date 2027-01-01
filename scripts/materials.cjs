// Bake shaded spherical textures for the software 3D renderer. Deterministic value noise.
const sharp = require("sharp");
let seed = 7151;
const rand = () =>
  (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
const grid = Float32Array.from({ length: 512 * 512 }, () => rand() - 0.5);
function noise(x, y) {
  const i = Math.floor(x),
    j = Math.floor(y),
    u = x - i,
    v = y - j,
    a = u * u * (3 - 2 * u),
    b = v * v * (3 - 2 * v);
  const l = (j & 511) * 512,
    h = ((j + 1) & 511) * 512,
    k = i & 511,
    m = (i + 1) & 511;
  return (
    (grid[l + k] * (1 - a) + grid[l + m] * a) * (1 - b) +
    (grid[h + k] * (1 - a) + grid[h + m] * a) * b
  );
}
function fb(x, y, n = 6) {
  let f = 0,
    w = 1;
  while (n--) {
    f += noise(x, y) * w;
    w *= 0.57;
    x = x * 2.07 + 16.7;
    y = y * 2.11 + 4.2;
  }
  return f;
}
const clamp = (x) => Math.max(0, Math.min(1, x));
function render(name, N, pixel) {
  const data = Buffer.alloc(N * N * 4);
  for (let j = 0; j < N; j++)
    for (let i = 0; i < N; i++) {
      const v = pixel((i / N) * 2 - 1, (j / N) * 2 - 1);
      if (v)
        for (let c = 0; c < 4; c++)
          data[4 * (j * N + i) + c] = Math.round(
            clamp((v[c] ?? 255) / 255) * 255,
          );
    }
  return sharp(data, { raw: { width: N, height: N, channels: 4 } })
    .webp({ quality: 92 })
    .toFile("public/orbit/" + name + ".webp");
}
const colors = [
  [246, 159, 83],
  [129, 198, 244],
  [77, 210, 184],
  [242, 97, 54],
  [178, 147, 238],
  [242, 193, 118],
  [234, 103, 156],
  [190, 184, 169],
];
async function run() {
  for (let p = 0; p < colors.length; p++) {
    const N = p ? 600 : 1120;
    await render(p, N, (x, y) => {
      let r = x * x + y * y;
      if (r >= 1) return;
      let z = Math.sqrt(1 - r),
        u = Math.atan2(x, z) + p * 3,
        v = Math.asin(y);
      let f = fb(u * 3, v * 5),
        g = fb(13 * u + 3 * f, 13 * v + f, 7),
        h = fb(80 * u, 80 * v, 4);
      let light = clamp(-0.79 * x - 0.48 * y + 0.29 * z),
        rim = Math.pow(1 - z, 3),
        tint = colors[p],
        tone = 0.76 + 0.42 * f + 0.4 * g + 0.25 * h,
        white = 0;
      if (p === 0 || p === 4) {
        let a = v + 0.036 * f + 0.017 * g + 0.003 * h;
        let b = fb(u * 1.1, 16 * a, 7),
          q = fb(u * 2, 90 * a, 5);
        tone =
          0.91 +
          0.36 * b +
          0.24 * q +
          0.11 * Math.cos(37 * a) +
          0.06 * h +
          0.06 * (rand() - 0.5);
        white = clamp(0.34 + b * 0.72 + q * 0.32 + 0.18 * Math.sin(24 * a));
      } else if (p === 1 || p === 2 || p === 6) {
        let sea = clamp(8 * (f + 0.23 * g));
        tone = 0.56 + sea * 0.5 + 0.36 * g + 0.28 * h;
        white = clamp(2 * (fb(u * 5 + g, v * 12 + f) - 0.21) + 0.34 * sea);
      }
      const ambient = 0.055 + 0.13 * clamp(-x - y) + 0.025 * h,
        shine = Math.pow(light, 0.69);
      return tint.map(
        (c, i) =>
          (c * (1 - white) + [255, 234, 202][i] * white) *
            tone *
            (ambient + shine * 1.16) +
          (1 - shine) * [3, 9, 19][i] +
          rim * (0.21 + light) * [180, 157, 120][i] +
          Math.pow(1 - z, 12) * [112, 90, 70][i],
      );
    });
  }
  await render("sky", 1536, (x, y) => {
    let a = fb(x * 2 + 7, y * 2),
      b = fb(x * 4 + a, y * 4 + a),
      f = fb(x * 11 + b, y * 10 + b),
      v =
        Math.pow(clamp(0.41 + b * 0.41 + a * 0.52 + f * 0.31), 2) *
        Math.exp(-Math.pow(y + 0.37 * x - 0.1, 2) * 4);
    let star = rand() > 0.995 ? Math.pow(rand(), 3) * 216 : 0;
    return [5 + v * 42 + star, 9 + v * 65 + star, 18 + v * 97 + star];
  });
}
run();
