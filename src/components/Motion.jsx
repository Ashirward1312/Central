import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Marks every [data-r] element with data-in once it scrolls into view.
   The transitions themselves live in index.css. */
export function RevealOnScroll() {
  const { pathname } = useLocation();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.setAttribute("data-in", "");
          io.unobserve(entry.target);
        }),
      { rootMargin: "0px 0px -12% 0px" }
    );
    document.querySelectorAll("[data-r]:not([data-in])").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}

/* Heading whose words rise in one after another. */
export function Title({ as: Tag = "h2", children, className = "" }) {
  return (
    <Tag className={`title ${className}`} data-r="words" key={children}>
      {children.split(" ").map((word, i) => (
        <span key={i}>
          <span className="word" style={{ "--i": i }}>{word}</span>{" "}
        </span>
      ))}
    </Tag>
  );
}

/* Counts up to `value` the first time it is seen. */
export function Count({ value }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (reduced()) return;
    let frame;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min((now - start) / 1400, 1);
        el.textContent = Math.round(value * (1 - (1 - t) ** 4)).toLocaleString("en-IN");
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value.toLocaleString("en-IN");
    };
  }, [value]);

  return <span ref={ref}>{value.toLocaleString("en-IN")}</span>;
}
