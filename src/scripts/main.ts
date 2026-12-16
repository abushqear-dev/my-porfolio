// All interaction for the page. Lenis smooths the scroll and snaps to sections;
// IntersectionObserver drives reveals and the sticky nav, pointer events the tilt.
import Lenis from "lenis";
import Snap from "lenis/snap";
import "lenis/dist/lenis.css";

const root = document.documentElement;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

/* Theme toggle ---------------------------------------------------------- */
const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
const paintThemeColor = () => {
  if (themeColor) themeColor.content = root.dataset.theme === "light" ? "#f1f2f5" : "#0c0e13";
};
paintThemeColor();

document.querySelector("[data-theme-toggle]")?.addEventListener("click", () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    /* storage can be blocked; the choice just won't persist */
  }
  paintThemeColor();
});

/* Nav gets a hairline once the page has moved ----------------------------- */
const nav = document.querySelector("[data-nav]");
const sentinel = document.getElementById("nav-sentinel");
if (nav && sentinel) {
  new IntersectionObserver(([entry]) => nav.classList.toggle("is-stuck", !entry.isIntersecting)).observe(
    sentinel,
  );
}

/* Reveal on enter ----------------------------------------------------------- */
const revealables = document.querySelectorAll<HTMLElement>("[data-reveal]");
if (reduceMotion || !("IntersectionObserver" in window)) {
  revealables.forEach((el) => el.classList.add("is-in"));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );
  revealables.forEach((el) => io.observe(el));
}

/* Band: drag or swipe it, it coasts and loops ------------------------------ */
const band = document.querySelector<HTMLElement>("[data-band]");
const bandDrag = band?.querySelector<HTMLElement>(".band-drag");
if (band && bandDrag) {
  let x = 0;
  let velocity = 0;
  let last = 0;
  let down = false;
  let raf = 0;
  const half = () => bandDrag.scrollWidth / 2;
  const apply = () => {
    const w = half();
    if (w > 0) x = ((x % w) - w) % w;
    bandDrag.style.setProperty("--drag", `${x}px`);
  };
  const coast = () => {
    if (down) return;
    x += velocity;
    velocity *= 0.95;
    apply();
    if (Math.abs(velocity) > 0.15) raf = requestAnimationFrame(coast);
  };
  band.addEventListener("pointerdown", (e) => {
    down = true;
    last = e.clientX;
    velocity = 0;
    cancelAnimationFrame(raf);
    band.setPointerCapture(e.pointerId);
    band.classList.add("is-dragging");
  });
  band.addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - last;
    last = e.clientX;
    x += dx;
    velocity = dx;
    apply();
  });
  const release = () => {
    if (!down) return;
    down = false;
    band.classList.remove("is-dragging");
    raf = requestAnimationFrame(coast);
  };
  band.addEventListener("pointerup", release);
  band.addEventListener("pointercancel", release);
}

/* Portrait tilt (fine pointers only) --------------------------------------- */
if (finePointer && !reduceMotion) {
  document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
    el.addEventListener("pointermove", (event) => {
      const rect = el.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      el.style.setProperty("--ry", `${x * 7}deg`);
      el.style.setProperty("--rx", `${-y * 7}deg`);
    });
    el.addEventListener("pointerleave", () => {
      el.style.setProperty("--ry", "0deg");
      el.style.setProperty("--rx", "0deg");
    });
  });

  /* Tile spotlight follows the cursor */
  document.querySelectorAll<HTMLElement>("[data-tile]").forEach((el) => {
    el.addEventListener("pointermove", (event) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      el.style.setProperty("--my", `${event.clientY - rect.top}px`);
    });
  });
}

/* Project dialogs ------------------------------------------------------------ */
document.querySelectorAll<HTMLElement>("[data-open]").forEach((button) => {
  button.addEventListener("click", () => {
    const dialog = document.getElementById(`dlg-${button.dataset.open}`);
    if (dialog instanceof HTMLDialogElement) dialog.showModal();
  });
});

document.querySelectorAll<HTMLDialogElement>("dialog.sheet").forEach((dialog) => {
  dialog.querySelector("[data-close]")?.addEventListener("click", () => dialog.close());
  // A click on the backdrop lands on the dialog element itself.
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

/* Stats count up once when they scroll into view ---------------------------- */
const counters = document.querySelectorAll<HTMLElement>("[data-count]");
if (!reduceMotion && "IntersectionObserver" in window) {
  const countIo = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        countIo.unobserve(el);
        const end = Number(el.dataset.count);
        const start = performance.now();
        const run = (now: number) => {
          const t = Math.min(1, (now - start) / 1100);
          el.textContent = String(Math.round(end * (1 - Math.pow(1 - t, 3))));
          if (t < 1) requestAnimationFrame(run);
        };
        el.textContent = "0";
        requestAnimationFrame(run);
      }
    },
    { threshold: 0.6 },
  );
  counters.forEach((el) => countIo.observe(el));
}

/* Smooth scroll that settles on sections --------------------------------------- */
// Lenis keeps the native scrollbar and honours reduced motion by itself. Touch
// devices keep their own momentum, so snapping is for mouse and trackpad only.
const lenis = new Lenis({ autoRaf: true, lerp: 0.09, wheelMultiplier: 0.9 });

let snap: Snap | undefined;
const work = document.querySelector<HTMLElement>("[data-work]");
// The work stage is only pinned when the browser can link animation to scroll.
const stagePinned = () =>
  !!work && !reduceMotion && CSS.supports("animation-timeline: view()") && matchMedia("(min-width: 761px)").matches;

if (finePointer && !reduceMotion) {
  snap = new Snap(lenis, { type: "proximity", distanceThreshold: "40%", debounce: 450 });
  snap.addElements([...document.querySelectorAll<HTMLElement>(".hero, #about, #studio, #skills, #contact")], {
    align: ["start"],
  });

  // Each project owns one screen of scroll while the stage is pinned; otherwise the
  // panels are ordinary cards and snap to their centres.
  let panelSnaps: Array<() => void> = [];
  const placeWorkSnaps = () => {
    panelSnaps.forEach((remove) => remove());
    panelSnaps = [];
    if (!work || !snap) return;
    if (stagePinned()) {
      const top = work.getBoundingClientRect().top + window.scrollY;
      const count = work.querySelectorAll("[data-panel]").length;
      for (let i = 0; i < count; i++) panelSnaps.push(snap.add(Math.round(top + i * window.innerHeight)));
    } else {
      panelSnaps.push(
        snap.addElements([...work.querySelectorAll<HTMLElement>("[data-panel]")], { align: ["center"] }),
      );
    }
  };
  placeWorkSnaps();
  window.addEventListener("load", placeWorkSnaps);
  let resizeTimer: number | undefined;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(placeWorkSnaps, 200);
  });
}

// Keyboard focus can land on a project that is still hidden; bring its screen into view.
work?.addEventListener("focusin", (event) => {
  if (!stagePinned()) return;
  const panel = (event.target as HTMLElement).closest<HTMLElement>("[data-panel]");
  if (!panel) return;
  const index = [...work.querySelectorAll("[data-panel]")].indexOf(panel);
  lenis.scrollTo(work.getBoundingClientRect().top + window.scrollY + index * window.innerHeight);
});

// Anchor links glide to the section. The sticky bar's height comes from the page's
// scroll-padding-top, which Lenis already honours. Snapping waits until the glide ends.
document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const id = link.getAttribute("href")?.slice(1);
    const el = id && id !== "top" ? document.getElementById(id) : null;
    if (id !== "top" && !el) return;
    event.preventDefault();
    const gap = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
    const top = el ? Math.max(0, el.getBoundingClientRect().top + window.scrollY - gap) : 0;
    snap?.stop();
    lenis.scrollTo(top, { onComplete: () => snap?.start() });
    if (id && id !== "top") history.replaceState(null, "", `#${id}`);
  });
});

// A dialog scrolls on its own; the page behind it stands still.
document.querySelectorAll<HTMLDialogElement>("dialog.sheet").forEach((dialog) => {
  dialog.setAttribute("data-lenis-prevent", "");
  new MutationObserver(() => (dialog.open ? lenis.stop() : lenis.start())).observe(dialog, {
    attributes: true,
    attributeFilter: ["open"],
  });
});
