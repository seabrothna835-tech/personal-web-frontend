import { useEffect, useRef } from "react";

/**
 * Twinkling starfield with occasional shooting stars.
 * Fills its positioned parent. Colors come from the --star CSS variable.
 */
function Starfield({ theme, density = 0.00018 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDark = theme === "dark";
    const rgb = getComputedStyle(document.documentElement).getPropertyValue("--star").trim() || "220, 232, 255";

    let width = 0;
    let height = 0;
    let stars = [];
    let shooting = null;
    let frame = 0;
    let nextShot = performance.now() + 2500;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(width * height * density * (isDark ? 1 : 0.55));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        // keep most stars in the "sky" (upper 70%)
        y: Math.pow(Math.random(), 1.4) * height * 0.78,
        r: Math.random() * 1.2 + 0.2,
        base: Math.random() * 0.6 + 0.25,
        speed: Math.random() * 0.002 + 0.0006,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        const twinkle = reduceMotion ? 1 : 0.55 + 0.45 * Math.sin(time * star.speed + star.phase);
        const alpha = star.base * twinkle * (isDark ? 1 : 0.45);
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
        ctx.fill();
        if (isDark && star.r > 1.15) {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.r * 3.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(120, 180, 255, ${alpha * 0.12})`;
          ctx.fill();
        }
      }

      if (isDark && !reduceMotion) {
        if (!shooting && time > nextShot) {
          shooting = {
            x: Math.random() * width * 0.7 + width * 0.2,
            y: Math.random() * height * 0.3,
            len: Math.random() * 120 + 80,
            speed: Math.random() * 6 + 7,
            life: 0,
          };
        }
        if (shooting) {
          shooting.life += 1;
          shooting.x -= shooting.speed;
          shooting.y += shooting.speed * 0.45;
          const fade = Math.max(0, 1 - shooting.life / 60);
          const gradient = ctx.createLinearGradient(
            shooting.x, shooting.y,
            shooting.x + shooting.len, shooting.y - shooting.len * 0.45,
          );
          gradient.addColorStop(0, `rgba(200, 235, 255, ${fade})`);
          gradient.addColorStop(1, "rgba(200, 235, 255, 0)");
          ctx.strokeStyle = gradient;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(shooting.x, shooting.y);
          ctx.lineTo(shooting.x + shooting.len, shooting.y - shooting.len * 0.45);
          ctx.stroke();
          if (fade <= 0) {
            shooting = null;
            nextShot = time + 3500 + Math.random() * 5000;
          }
        }
      }

      if (!reduceMotion) frame = requestAnimationFrame(draw);
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [theme, density]);

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />;
}

export default Starfield;
