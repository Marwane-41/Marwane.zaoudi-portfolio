import { useEffect, useRef } from "react";
// Sample a continuous height field in rows from the far ridge to the foreground.
export function Terrain() {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = ref.current.getContext("2d");
    const bell = (x) => Math.exp(-x * x);
    let seed = 42;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    ctx.scale(2, 2);
    ctx.clearRect(0, 0, 600, 420);
    for (let j = 0; j < 100; j++) {
      const z = j / 100;
      for (let i = 0; i < 190; i++) {
        const x = i * 3.25 + 15 * Math.sin(z * 5);
        const height =
          165 * bell((x - 357 + 65 * z) / 101) * bell((z - 0.34) / 0.25) +
          86 * bell((x - 161) / 82) * bell((z - 0.58) / 0.27) +
          72 * bell((x - 505) / 85) * bell((z - 0.64) / 0.23) +
          24 * Math.sin(x * 0.023 + z * 8) +
          12 * Math.cos(x * 0.041 - z * 9);
        const y = 194 + z * 181 - height;
        const strength = Math.min(
          1,
          x / 100,
          (600 - x) / 100,
          z * 5,
          (1 - z) * 4,
        );
        ctx.globalAlpha = Math.max(
          0,
          strength * (0.28 + random() * 0.55 + height / 650),
        );
        ctx.fillStyle = height > 110 ? "#ffb37d" : "#ff8040";
        ctx.beginPath();
        ctx.arc(x, y, 0.55 + random() * 0.7, 0, Math.PI * 2);
        ctx.fill();
        if (random() < 0.115) {
          ctx.globalAlpha *= 0.62;
          ctx.fillRect(x, y - random() * 125, 1.4, 1.4);
        }
      }
    }
  }, []);
  return <canvas aria-hidden="true" width="1200" height="840" ref={ref} />;
}
