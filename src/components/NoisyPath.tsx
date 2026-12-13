import { useEffect, useRef } from "react";

// A Brownian bridge with noisy observations (noise shrinks over time),
// redrawn on each visit. Decorative only.
const N = 160;

function makePath() {
  let seed = Math.floor(Math.random() * 1e6) + 1;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const gauss = () => {
    const u = rnd() || 1e-9;
    const v = rnd();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };
  const w = [0];
  for (let i = 1; i <= N; i++) w.push(w[i - 1] + gauss() / Math.sqrt(N));
  const b = w.map((x, i) => x - (i / N) * w[N]);
  const obs = b.map((v, i) => v + gauss() * (0.02 + 0.55 * (1 - i / N) ** 2));
  return { b, obs };
}

const NoisyPath = () => {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const { b, obs } = makePath();
    const idx: number[] = [];
    for (let i = 6; i < N; i += 12) idx.push(i);
    const vis = [...b, ...idx.map((i) => obs[i])];
    const lo = Math.min(...vis);
    const hi = Math.max(...vis);

    const draw = () => {
      const W = svg.clientWidth;
      const H = svg.clientHeight;
      if (!W) return;
      const X = (i: number) => (i / N) * W;
      const Y = (v: number) => H - 16 - ((v - lo) / (hi - lo || 1)) * (H - 40);
      const d = b.map((v, i) => `${i ? "L" : "M"}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join("");
      const dots = idx
        .map((i) => `<circle cx="${X(i).toFixed(1)}" cy="${Y(obs[i]).toFixed(1)}" r="3" fill="#f3b62c" fill-opacity=".85"/>`)
        .join("");
      svg.innerHTML = `<path d="${d}" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/>${dots}`;
    };

    const ro = new ResizeObserver(draw);
    ro.observe(svg);
    return () => ro.disconnect();
  }, []);

  return <svg ref={ref} className="path" aria-hidden="true" />;
};

export default NoisyPath;
