// All interaction for the page. No scroll listeners: IntersectionObserver for
// reveals and the sticky nav, pointer events for tilt and spotlight.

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

/* Keyboard focus inside the pinned work track ------------------------------ */
// The track is moved by scroll, so a focused panel that is off-screen needs the
// page scrolled to where that panel sits.
const work = document.querySelector<HTMLElement>("[data-work]");
if (work && CSS.supports("animation-timeline: view()")) {
  work.addEventListener("focusin", (event) => {
    if (!matchMedia("(min-width: 761px)").matches || reduceMotion) return;
    const panel = (event.target as HTMLElement).closest<HTMLElement>("[data-panel]");
    if (!panel) return;
    const panels = [...work.querySelectorAll("[data-panel]")];
    const index = panels.indexOf(panel);
    const shift = work.offsetHeight - window.innerHeight;
    const top = work.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (shift * index) / Math.max(1, panels.length - 1) });
  });
}
