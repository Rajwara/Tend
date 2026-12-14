// Scroll-driven effects ported from the original js/main.js.
// init() wires everything up for the page currently in the DOM and returns a cleanup
// function, so it can be re-run after every client-side navigation.

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);

type Stop = { x: number; y: number; w: number; at?: number; hold?: number; tilt?: number };

export function initScrollFx(): () => void {
  const d = document;
  const root = d.documentElement;
  const $ = <T extends Element = HTMLElement>(s: string, c: ParentNode = d) => c.querySelector(s) as T | null;
  const $$ = <T extends Element = HTMLElement>(s: string, c: ParentNode = d) => Array.from(c.querySelectorAll(s)) as T[];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cleanups: (() => void)[] = [];

  /* ---------- reveal ---------- */
  const rvs = $$(".rv");
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    rvs.forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());
  } else rvs.forEach((el) => el.classList.add("in"));

  /* ---------- travelling jar: moves from slot to slot as the page scrolls ---------- */
  const slots = $$("[data-jar-stop]");
  const jar = $<HTMLImageElement>("#jar");
  let stops: Required<Omit<Stop, "tilt">>[] = [];
  let cur: (Stop & { tilt: number }) | null = null;
  const travelOn = () => !!jar && slots.length > 1 && !reduce && window.innerWidth >= 900;

  function measure() {
    root.classList.toggle("travel", travelOn());
    if (!travelOn() || !jar) return;
    const vh = window.innerHeight;
    stops = slots.map((el, i) => {
      const r = el.getBoundingClientRect();
      const y = r.top + window.scrollY;
      const at = i === 0 ? 0 : Math.max(0, y + r.height / 2 - vh * 0.55);
      return { x: r.left + window.scrollX, y, w: r.width, at, hold: i === 0 ? 0 : 110 };
    });
    jar.style.width = "1px";
  }

  function jarTarget(s: number): Stop {
    const n = stops.length;
    if (s <= stops[0].at) return stops[0];
    for (let i = 0; i < n - 1; i++) {
      const a = stops[i];
      const b = stops[i + 1];
      const from = a.at + a.hold;
      const to = b.at - (i + 1 < n - 1 ? b.hold : 0);
      if (s <= from) return a;
      if (s < to) {
        const t = ease((s - from) / (to - from));
        return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), w: lerp(a.w, b.w, t), tilt: Math.sin(t * Math.PI) * 3 };
      }
      if (s <= b.at + b.hold && i + 1 < n - 1) return b;
    }
    return stops[n - 1];
  }

  function drawJar(s: number) {
    if (!jar) return;
    const t = jarTarget(s);
    if (!cur) cur = { x: t.x, y: t.y, w: t.w, tilt: 0 };
    const k = 0.2;
    cur.x += (t.x - cur.x) * k;
    cur.y += (t.y - cur.y) * k;
    cur.w += (t.w - cur.w) * k;
    cur.tilt += ((t.tilt || 0) - cur.tilt) * k;
    jar.style.width = cur.w.toFixed(1) + "px";
    jar.style.transform = `translate3d(${cur.x.toFixed(1)}px,${cur.y.toFixed(1)}px,0) rotate(${cur.tilt.toFixed(2)}deg)`;
  }

  /* ---------- scroll-tied pieces ---------- */
  const st = $(".statement");
  const words = st ? $$(".w", st) : [];
  const ringSvg = $<SVGElement>(".ring svg");
  const hand = $(".hand");
  const leaves = $(".leaves");
  const corners = $$(".corner");
  const qimgs = $$(".q-img");
  const scoops = $$(".scoop");
  const pin = $(".partners");
  const pbg = $(".partners-bg");
  const giant = $(".giant");
  const logos = $(".logos");
  const itrack = $(".itrack");
  const view = (el: Element) => {
    const r = el.getBoundingClientRect();
    const v = window.innerHeight;
    return clamp((v - r.top) / (v + r.height), 0, 1);
  };

  let raf = 0;
  function onFrame() {
    const s = window.scrollY;
    const vh = window.innerHeight;
    const wide = window.innerWidth >= 900;
    if (root.classList.contains("travel") && stops.length) drawJar(s);
    if (st) {
      const r = st.getBoundingClientRect();
      const p = clamp((vh * 0.92 - r.top) / (vh * 0.55), 0, 1);
      const lit = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle("on", i < lit));
    }
    if (!reduce) {
      if (ringSvg && ringSvg.parentElement) ringSvg.style.transform = `rotate(${(view(ringSvg.parentElement) * 300 - 80).toFixed(1)}deg)`;
      if (hand && wide) hand.style.transform = `translateX(${((1 - clamp(view(hand) * 2.1, 0, 1)) * 40).toFixed(1)}%)`;
      if (leaves && wide)
        leaves.style.transform = `translateY(${((0.5 - view(leaves)) * 90).toFixed(1)}px) rotate(${((view(leaves) - 0.5) * 12).toFixed(1)}deg)`;
      corners.forEach((c) => {
        const dir = c.classList.contains("tl") ? -1 : 1;
        c.style.transform = `translate(${(dir * (1 - view(c)) * 40).toFixed(1)}px,${((0.5 - view(c)) * 40).toFixed(1)}px)`;
      });
      qimgs.forEach((q, i) => {
        q.style.transform = `translateY(${((0.5 - view(q)) * (i ? 90 : -70)).toFixed(1)}px)`;
      });
      if (wide)
        scoops.forEach((c, i) => {
          c.style.transform = `translateY(${((0.5 - view(c)) * (i % 2 ? 70 : 24)).toFixed(1)}px)`;
        });
      if (itrack) {
        const room = Math.max(0, itrack.scrollWidth - window.innerWidth + 36);
        itrack.style.transform = `translateX(${(-room * clamp((view(itrack) - 0.2) / 0.6, 0, 1)).toFixed(1)}px)`;
      }
      if (pin && pbg && giant && logos) {
        const pr = pin.getBoundingClientRect();
        const total = pin.offsetHeight - vh;
        const pp = clamp(-pr.top / total, 0, 1);
        const open = clamp((pp - 0.28) / 0.42, 0, 1);
        const rad = 72 + ease(open) * Math.hypot(window.innerWidth, vh) * 0.62;
        pbg.style.clipPath = `circle(${rad.toFixed(0)}px at 50% 50%)`;
        giant.style.transform = `translate(${(-pp * 40).toFixed(2)}%,-50%)`;
        giant.style.opacity = open < 1 ? "1" : "0";
        logos.style.opacity = String(clamp((pp - 0.62) / 0.14, 0, 1));
      }
    }
    raf = requestAnimationFrame(onFrame);
  }

  measure();
  const onResize = () => {
    cur = null;
    measure();
  };
  window.addEventListener("resize", onResize);
  window.addEventListener("load", measure);
  const pending = $$<HTMLImageElement>("img").filter((i) => !i.complete);
  pending.forEach((i) => i.addEventListener("load", measure));
  raf = requestAnimationFrame(onFrame);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("load", measure);
    pending.forEach((i) => i.removeEventListener("load", measure));
    cleanups.forEach((fn) => fn());
    root.classList.remove("travel");
  };
}
