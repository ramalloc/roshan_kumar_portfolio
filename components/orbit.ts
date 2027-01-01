import { satellite } from "./satellite";
import { Vector3, PerspectiveCamera } from "three";
import { projects } from "@/lib/portfolio";
export function mountOrbit(
  canvas: HTMLCanvasElement,
  setIndex: (i: number) => void,
  pause: { current: boolean },
) {
  const c = canvas.getContext("2d")!;
  const chapters = Array.from(document.querySelectorAll<HTMLElement>(".stop"));
  const images = Array.from({ length: projects.length + 2 }, (_, i) => {
    const img = new Image();
    img.src = "/orbit/" + i + ".webp";
    return img;
  });
  const camera = new PerspectiveCamera(36, 1, 0.01, 100);
  const axis = new Vector3(0, 0, 1),
    up = new Vector3(0, 1, 0);
  let width = 0,
    height = 0,
    r = 0,
    x = 0,
    y = 0,
    angle = 0,
    time = 0,
    last = 0,
    raf = 0,
    progress = 0,
    active = -1,
    hover = -1,
    px = 0,
    py = 0,
    drag: number | null = null,
    travel = 0;
  let targets: { x: number; y: number; r: number }[] = [];
  // Each point has its own depth. Scrolling moves the camera through the field.
  const dust = Array.from({ length: 440 }, (_, i) => ({
    a: i * 2.399963,
    radius: 0.08 + ((i * 0.618034) % 1),
    depth: (i * 0.38197) % 1,
  }));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const d = Math.min(2, devicePixelRatio);
    canvas.width = width * d;
    canvas.height = height * d;
    c.setTransform(d, 0, 0, d, 0, 0);
    const mobile = width <= 780;
    x = width * (mobile ? 0.5 : 0.71);
    y = height * (mobile ? 0.52 : 0.49);
    r = Math.min(
      width * (mobile ? 0.197 : 0.149),
      height * (mobile ? 0.26 : 0.245),
    );
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    scroll();
  }
  function scroll() {
    const tops = chapters.map((el) => el.getBoundingClientRect().top);
    let i = 0;
    while (i < projects.length && tops[i + 1] <= 0) i++;
    const t =
      i === projects.length
        ? 0
        : Math.min(1, Math.max(0, -tops[i] / (tops[i + 1] - tops[i])));
    progress = reduced.matches ? Math.round(i + t) : i + t * t * (3 - 2 * t);
    canvas.parentElement!.style.setProperty(
      "--travel",
      String(progress / projects.length),
    );
    chapters.forEach((el, n) => {
      const delta = Math.abs(progress - n);
      el.style.setProperty(
        "--fade",
        String(
          reduced.matches
            ? 1
            : 1 - Math.min(0.8, Math.max(0, delta - 0.28) * 1.55),
        ),
      );
    });
    if (Math.round(progress) !== active) {
      active = Math.round(progress);
      setIndex(active);
      hover = -1;
    }
    request();
  }
  function glow(a: number, b: number, s: number, color: string) {
    const g = c.createRadialGradient(a, b, 0, a, b, s);
    g.addColorStop(0, color);
    g.addColorStop(1, "transparent");
    c.fillStyle = g;
    c.fillRect(a - s, b - s, 2 * s, 2 * s);
  }
  function sphere(i: number, a: number, b: number, s: number) {
    if (!images[i].naturalWidth) return;
    c.save();
    c.translate(a, b);
    c.rotate(-0.39 + 0.035 * Math.sin(time));
    c.drawImage(images[i], -s, -s, s * 2, s * 2);
    c.restore();
  }
  function rings(front: boolean) {
    c.save();
    c.rotate(-0.39);
    c.scale(1, 0.26);
    for (let j = 0; j < 174; j++) {
      const n = Math.sin(j * 817) * 0.5 + 0.5;
      if ((j > 109 && j < 118) || j === 158) continue;
      c.beginPath();
      c.arc(
        0,
        0,
        r * (1.13 + j * 0.0046),
        front ? 0 : Math.PI,
        front ? Math.PI : 2 * Math.PI,
      );
      c.lineWidth = r * 0.005;
      c.strokeStyle =
        "rgba(255,210,158," +
        (0.24 + 0.71 * n) *
          (j < 45 ? j / 60 : j > 159 ? 0.26 : j > 118 ? 0.68 : 1) +
        ")";
      c.stroke();
    }
    c.restore();
  }
  function request() {
    if (!raf && !document.hidden) raf = requestAnimationFrame(draw);
  }
  function draw(now: number) {
    raf = 0;
    const still = reduced.matches || pause.current;
    if (!still && drag === null && now - last < 24) {
      request();
      return;
    }
    if (!still && hover < 0) time += Math.min(0.05, (now - last) / 1000);
    last = now;
    const box = canvas.getBoundingClientRect();
    if (box.bottom <= 0 || box.top >= innerHeight) return;
    c.clearRect(0, 0, width, height);
    const zoom = Math.min(1, progress);
    const tilt = 0.28 * Math.sin(angle) + (still ? 0 : px * 0.09);
    const stars = projects.map((_, i) => {
      const t =
        (i * 2 * Math.PI) / projects.length + time * 0.035 + angle + 2.92;
      return new Vector3(
        1.97 * Math.cos(t),
        1.48 * Math.sin(t),
        0.33 * Math.sin(t),
      )
        .applyAxisAngle(up, tilt)
        .applyAxisAngle(axis, -0.38);
    });
    const center = new Vector3();
    if (progress > 0)
      center.lerpVectors(
        stars[Math.floor(progress) - 1] || new Vector3(),
        stars[Math.ceil(progress) - 1],
        progress % 1 || 1,
      );
    const dist = height / (2 * r * Math.tan(Math.PI / 10));
    const approach =
      progress <= 1
        ? zoom
        : Math.pow(Math.abs(Math.cos(Math.PI * progress)), 3);
    camera.position.copy(center);
    camera.position.z += dist / (1 + approach * 3.8);
    camera.updateMatrixWorld();
    const project = (v: Vector3) => {
      const p = v.clone().project(camera);
      return {
        x: (p.x * width) / 2,
        y: (-p.y * height) / 2,
        r: (r * dist) / (camera.position.z - v.z),
      };
    };
    c.save();
    c.translate(x + (still ? 0 : px * 9), y + (still ? 0 : py * 8));
    for (const point of dust) {
      const depth = 0.12 + ((point.depth + 6 - progress * 0.53) % 1);
      const radius = (point.radius * height * 0.79) / depth;
      const sx = Math.cos(point.a) * radius + (still ? 0 : (px * 21) / depth);
      const sy = Math.sin(point.a) * radius + (still ? 0 : (py * 15) / depth);
      if (sx < -x || sx > width - x || Math.abs(sy) > height * 0.55) continue;
      c.fillStyle = point.depth > 0.5 ? "#a2caff" : "#ffe1bb";
      c.globalAlpha =
        (0.24 + 0.16 * Math.cos(point.a + time * 1.2)) *
        (sx < -r * 1.7 ? 0.35 : 1);
      c.fillRect(sx, sy, 0.64 / depth, 0.64 / depth);
    }
    c.globalAlpha = 1;
    if (zoom < 1) {
      c.save();
      c.globalAlpha = 1 - zoom;
      const sun = project(new Vector3());
      c.translate(sun.x, sun.y);
      c.scale(sun.r / r, sun.r / r);
      glow(-r * 0.38, -r * 0.4, r * 2.05, "#ff934eaf");
      c.strokeStyle = "#ffdab84a";
      c.lineWidth = 0.8;
      for (const radius of [2.14, 2.86, 3.82]) {
        c.beginPath();
        c.ellipse(0, 0, r * radius, r * radius * 0.73, -0.38, 0, Math.PI * 2);
        c.stroke();
      }
      rings(false);
      sphere(0, 0, 0, r);
      rings(true);
      c.globalCompositeOperation = "lighter";
      glow(-0.84 * r, -0.54 * r, 0.44 * r, "#ff8739ce");
      glow(-0.84 * r, -0.54 * r, 0.085 * r, "#fff9de");
      c.restore();
    }
    const colors = [
      "#629dff",
      "#49dbbe",
      "#ff733a",
      "#b58fff",
      "#ffb644",
      "#ff7cad",
    ];
    targets = stars.map((v, i) => {
      const p = project(v);
      if (zoom < 1) {
        const limit = (a: number, l: number) => Math.max(-l, Math.min(l, a));
        p.x = p.x * zoom + limit(p.x, width - x - r * 0.29) * (1 - zoom);
        p.y =
          p.y * zoom +
          limit(p.y, height * 0.49 - r * 0.26 - (width <= 780 ? 0 : 70)) *
            (1 - zoom);
      }
      const focus = Math.max(0, 1 - Math.abs(progress - i - 1));
      const size = p.r * [0.2, 0.19, 0.224, 0.18, 0.2, 0.204][i];
      if (p.r < 0 || size > r * 3) return { x: 0, y: 0, r: 0 };
      c.save();
      c.translate(p.x, p.y);
      c.globalAlpha = Math.max(1 - approach, focus);
      if (!c.globalAlpha) {
        c.restore();
        return { x: 0, y: 0, r: 0 };
      }
      if (focus > 0) {
        glow(-size * 0.22, -size * 0.15, size * 1.9, colors[i] + "a0");
        for (let k = 0; k < 3; k++) {
          const phase = time * (0.3 + k * 0.08) + k * 2.1 + angle;
          c.save();
          c.rotate(-0.6 + k * 0.8);
          c.strokeStyle = colors[i] + "75";
          c.lineWidth = 0.9;
          c.beginPath();
          c.ellipse(
            0,
            0,
            size * (1.27 + k * 0.2),
            size * 1.14,
            0,
            0,
            Math.PI * 2,
          );
          c.stroke();
          sphere(
            projects.length + 1,
            size * (1.27 + k * 0.2) * Math.cos(phase),
            size * 1.14 * Math.sin(phase),
            size * (0.04 + k * 0.023),
          );
          c.restore();
        }
      }
      sphere(i + 1, 0, 0, size);
      if (focus > 0.5) {
        const on =
          chapters[i + 1].querySelector('[data-active="true"]') !== null;
        const phase = time * 0.21 + angle + i;
        c.save();
        c.translate(
          Math.cos(phase) * size * 1.13,
          Math.sin(phase) * size * 0.81,
        );
        satellite(c, size * 0.117, phase * 2.2, on);
        c.restore();
        if (on) {
          c.strokeStyle = "#89fdd3";
          c.lineWidth = 1.3;
          c.beginPath();
          c.arc(0, 0, size * 1.04, 0, Math.PI * 2);
          c.stroke();
        }
      }
      if (zoom < 0.3) {
        c.strokeStyle = hover === i ? "white" : "#ffffff66";
        c.lineWidth = 1;
        c.beginPath();
        c.arc(0, 0, size + 5, 0, Math.PI * 2);
        c.stroke();
        if (width >= 960 || hover === i) {
          const selected = hover === i;
          c.font = (selected ? "bold " : "") + "12px Inter, sans-serif";
          const label = projects[i].name;
          const w = c.measureText(label).width + 22;
          const dx = Math.min(0, width - x - p.x - w / 2 - 16);
          const dy = (p.y < 0 ? 1 : -1) * (size + 24);
          c.beginPath();
          c.roundRect(dx - w / 2, dy - 12, w, 24, 12);
          c.fillStyle = selected ? "#fff6eb" : "#070a13e0";
          c.fill();
          c.strokeStyle = selected ? "#fff6eb" : "#ffffff35";
          c.stroke();
          c.fillStyle = selected ? "#080a12" : "#f1f2ff";
          c.textAlign = "center";
          c.textBaseline = "middle";
          c.fillText(label, dx, dy + 1);
        }
      }
      c.restore();
      return {
        x: p.x + x + (still ? 0 : px * 9),
        y: p.y + y + (still ? 0 : py * 8),
        r: size,
      };
    });
    c.restore();
    if (!still) request();
  }
  function move(e: PointerEvent) {
    const a = e.offsetX,
      b = e.offsetY;
    if (drag !== null) {
      const dx = a - drag;
      angle += dx * 0.009;
      travel += Math.abs(dx);
      drag = a;
    }
    px = a / width - 0.5;
    py = b / height - 0.5;
    hover =
      progress < 0.3
        ? targets.findIndex(
            (p) =>
              p.r &&
              (Math.hypot(a - p.x, b - p.y) < Math.max(23, p.r + 12) ||
                (width >= 960 &&
                  Math.abs(a - Math.min(p.x, width - 53)) < 44 &&
                  Math.abs(b - p.y - (p.y < y ? 1 : -1) * (p.r + 24)) < 14)),
          )
        : -1;
    canvas.style.cursor =
      drag !== null ? "grabbing" : hover >= 0 ? "pointer" : "grab";
    request();
  }
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    travel = 0;
    drag = e.offsetX;
    move(e);
  };
  canvas.onpointermove = move;
  canvas.onpointerup = (e) => {
    move(e);
    if (travel < 6 && hover >= 0) location.hash = projects[hover].slug;
    drag = null;
    canvas.style.cursor = "grab";
  };
  canvas.onpointercancel = () => {
    drag = null;
  };
  canvas.onpointerleave = () => {
    hover = -1;
    request();
  };
  const change = new MutationObserver(request);
  change.observe(canvas.closest(".journey")!, {
    attributes: true,
    attributeFilter: ["data-active"],
    subtree: true,
  });
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  images.forEach((img) => (img.onload = request));
  window.addEventListener("scroll", scroll);
  document.addEventListener("visibilitychange", request);
  reduced.addEventListener("change", scroll);
  return () => {
    change.disconnect();
    observer.disconnect();
    cancelAnimationFrame(raf);
    window.removeEventListener("scroll", scroll);
    document.removeEventListener("visibilitychange", request);
    reduced.removeEventListener("change", scroll);
    images.forEach((img) => (img.onload = null));
    canvas.onpointerdown =
      canvas.onpointermove =
      canvas.onpointerup =
      canvas.onpointerleave =
      canvas.onpointercancel =
        null;
  };
}
