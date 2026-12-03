"use strict";

const WEB3FORMS_ACCESS_KEY = "YOUR_ACCESS_KEY_HERE"; // TODO: paste my key.

/* ==========================================================
   CONTENT CONFIGURATION
   Only supplied facts are used.
   TODO: complete Smart Bin details and replace missing URLs.
   ========================================================== */

const PROJECTS = [
  {
    id: "smart-bin",
    title: "AI Smart Bin",
    featured: true,
    description:
      "Developed an AI-powered smart waste-management system designed to make waste monitoring more efficient. The project uses Python, AI, and API integration to process data and provide intelligent waste-management insights through a simple and user-friendly interface.",
    technologies: ["Python", "AI", "API Integration"],
    image: "",
    imageAlt: "",
    icon: "fa-solid fa-recycle",
    artClass: "art-bin",
    github: "#",
    demo: "#",
    note: "AI-powered waste management system leveraging Python, machine learning, and real-time API integrations."
  },
  {
    id: "electronics",
    title: "Consumer Electronics Sales Analytics",
    featured: false,
    description:
      "Analyzed consumer electronics sales data to identify seasonal trends and the effectiveness of promotional campaigns, giving insights to improve inventory and marketing decisions.",
    technologies: ["Python", "Excel"],
    image: "",
    imageAlt: "",
    icon: "fa-solid fa-chart-line",
    artClass: "art-sales",
    github: "#", // TODO: add this project's GitHub URL.
    demo: "#", // TODO: add this project's live demo URL.
    note: ""
  },
  {
    id: "road-accidents",
    title: "Indian Road Accident Analysis",
    featured: false,
    description:
      "Cleaned and transformed Indian road accident data with Python and built an interactive Power BI dashboard showing accident patterns by location, time and vehicle type, highlighting key trends.",
    technologies: ["Python", "Power BI"],
    image: "",
    imageAlt: "",
    icon: "fa-solid fa-road",
    artClass: "art-road",
    github: "#", // TODO: add this project's GitHub URL.
    demo: "#", // TODO: add this project's live demo URL.
    note: ""
  },
  {
    id: "drug-recommendation",
    title: "Symptom-Based Drug Recommendation System",
    featured: false,
    description:
      "Built a machine learning model that recommends medicines from user-provided symptoms, using data preprocessing and classification techniques on a public symptom-disease-medicine dataset.",
    technologies: ["Python", "Machine Learning"],
    image: "",
    imageAlt: "",
    icon: "fa-solid fa-brain",
    artClass: "art-ml",
    github: "#", // TODO: add this project's GitHub URL.
    demo: "#", // TODO: add this project's live demo URL.
    note: ""
  }
];

const TYPEWRITER_PHRASES = [
  "AI Enthusiast",
  "Python & SQL Enthusiast",
  "Power BI Dashboard Builder",
  "Problem Solver"
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
const reduceMotion = () => motionQuery.matches;
const finePointer = () => pointerQuery.matches;
const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

let lenis = null;
let toastTimer = null;
let typewriterTimer = null;
let scrollFrame = 0;
let previousScrollY = window.scrollY;

const dialogOpeners = new WeakMap();
const closingDialogs = new WeakSet();

/* ---------- Safe text helpers ---------- */

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[character]));
}

function safeProjectURL(value) {
  if (value === "#") return "#";
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) ? url.href : "#";
  } catch {
    return "#";
  }
}

function linkAttributes(value) {
  const url = safeProjectURL(value);
  if (url === "#") return 'href="#" data-placeholder';
  return `href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer"`;
}

function showToast(message, isError = false) {
  const toast = $("#toast");
  window.clearTimeout(toastTimer);
  $("span", toast).textContent = message;
  $("i", toast).className = isError
    ? "fa-solid fa-circle-exclamation"
    : "fa-solid fa-circle-check";
  toast.classList.toggle("error", isError);
  toast.classList.add("visible");
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 4500);
}

/* ---------- Image fallbacks: keep source photos unaltered ---------- */

function attachImageFallback(image) {
  const onError = () => {
    image.hidden = true;
    const parent = image.parentElement;
    const fallback = $(".project-image-fallback span", parent);
    if (fallback) fallback.textContent = "TODO: Add images/smart-bin.jpg";

    if (image.matches("[data-photo]")) {
      parent.setAttribute("role", "img");
      parent.setAttribute(
        "aria-label",
        "Williams A portrait placeholder. TODO: add images/williams.jpg."
      );
    }
  };

  image.addEventListener("error", onError, { once: true });
  if (image.complete && image.naturalWidth === 0) onError();
}

$$("img").forEach(attachImageFallback);

/* ---------- Project cards ---------- */

function projectVisual(project) {
  if (project.image) {
    return `
      <div class="project-image-fallback" aria-hidden="true">
        <i class="${escapeHTML(project.icon)}"></i>
        <span>AI SMART BIN / PROJECT SCREENSHOT</span>
      </div>
      <img
        src="${escapeHTML(project.image)}"
        alt="${escapeHTML(project.imageAlt)}"
        width="1200"
        height="750"
        loading="lazy"
        decoding="async"
      >
    `;
  }

  return `
    <div class="project-art ${escapeHTML(project.artClass)}" aria-hidden="true">
      <div class="art-orbit"></div>
      <div class="art-core"><i class="${escapeHTML(project.icon)}"></i></div>
      <span class="art-label">DECORATIVE PROJECT COVER / NOT A DATA SCREENSHOT</span>
    </div>
  `;
}

function renderProjects() {
  $("#projects-grid").innerHTML = PROJECTS.map((project, index) => `
    <div class="project-shell reveal ${project.featured ? "featured" : ""}">
      <article class="project-card glass" data-tilt-card>
        <div class="project-visual">
          ${projectVisual(project)}
        </div>

        <div class="project-content">
          <div class="project-topline">
            <span class="project-index">PROJECT / ${String(index + 1).padStart(2, "0")}</span>
            ${project.featured ? '<span class="featured-label">NEWEST / FEATURED</span>' : ""}
          </div>

          <h3>${escapeHTML(project.title)}</h3>
          <p>${escapeHTML(project.description)}</p>

          <ul class="chips" aria-label="Project technologies">
            ${project.technologies.map((tech) => `<li>${escapeHTML(tech)}</li>`).join("")}
          </ul>

          <div class="project-actions">
            <button
              class="button button-secondary"
              type="button"
              data-project="${escapeHTML(project.id)}"
              aria-label="View details for ${escapeHTML(project.title)}"
              aria-haspopup="dialog"
            >
              View Details <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
            </button>

            <a class="mini-link" ${linkAttributes(project.github)}
               aria-label="GitHub for ${escapeHTML(project.title)}">
              <i class="fa-brands fa-github" aria-hidden="true"></i> GitHub
            </a>

            <a class="mini-link" ${linkAttributes(project.demo)}
               aria-label="Live demo for ${escapeHTML(project.title)}">
              Live Demo <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </article>
    </div>
  `).join("");

  $$("#projects-grid img").forEach(attachImageFallback);
}

renderProjects();

/* ---------- Native dialog accessibility + animated transitions ---------- */

function openDialog(dialog, opener = document.activeElement) {
  if (dialog.open || closingDialogs.has(dialog)) return;

  dialogOpeners.set(dialog, opener);
  dialog.showModal();
  document.body.classList.add("modal-open");
  $("#site-header").classList.remove("nav-hidden");
  lenis?.stop();

  if (dialog.id === "mobile-menu") {
    $("#menu-toggle").setAttribute("aria-expanded", "true");
  }

  const panel = $(".dialog-panel", dialog);

  if (window.gsap && !reduceMotion()) {
    window.gsap.killTweensOf(panel);
    window.gsap.fromTo(
      panel,
      { opacity: 0, scale: 0.95, y: 20, filter: "blur(7px)" },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.35,
        ease: "power3.out",
        clearProps: "transform,opacity,filter"
      }
    );

    if (dialog.id === "mobile-menu") {
      window.gsap.fromTo(
        $$(".mobile-nav a"),
        { y: 24, opacity: 0 },
        {
          y: 0, opacity: 1,
          stagger: 0.035,
          duration: 0.4,
          ease: "power3.out",
          clearProps: "transform,opacity"
        }
      );
    }
  }

  const closeButton = $("[data-close-dialog]", dialog);
  closeButton?.focus({ preventScroll: true });
}

function closeDialog(dialog) {
  return new Promise((resolve) => {
    if (!dialog.open || closingDialogs.has(dialog)) {
      resolve();
      return;
    }

    closingDialogs.add(dialog);
    const panel = $(".dialog-panel", dialog);

    const finish = () => {
      dialog.close();
      closingDialogs.delete(dialog);

      if (!document.querySelector("dialog[open]")) {
        document.body.classList.remove("modal-open");
        lenis?.start();
      }

      if (dialog.id === "mobile-menu") {
        $("#menu-toggle").setAttribute("aria-expanded", "false");
      }

      if (dialog.id === "resume-dialog") {
        $("#pdf-container").replaceChildren();
      }

      const opener = dialogOpeners.get(dialog);
      if (opener?.isConnected) opener.focus({ preventScroll: true });

      scheduleScrollUpdate();
      resolve();
    };

    if (window.gsap && !reduceMotion()) {
      window.gsap.killTweensOf(panel);
      window.gsap.to(panel, {
        opacity: 0,
        scale: 0.97,
        y: 12,
        filter: "blur(5px)",
        duration: 0.2,
        ease: "power2.in",
        onComplete: () => {
          window.gsap.set(panel, { clearProps: "transform,opacity,filter" });
          finish();
        }
      });
    } else {
      finish();
    }
  });
}

$$("dialog").forEach((dialog) => {
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeDialog(dialog);
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeDialog(dialog);
  });

  $$("[data-close-dialog]", dialog).forEach((button) => {
    button.addEventListener("click", () => closeDialog(dialog));
  });
});

$("#menu-toggle").addEventListener("click", (event) => {
  openDialog($("#mobile-menu"), event.currentTarget);
});

/* ---------- Project modal ---------- */

function configureModalLink(link, value) {
  const url = safeProjectURL(value);
  link.href = url;
  link.removeAttribute("data-placeholder");
  link.removeAttribute("target");
  link.removeAttribute("rel");

  if (url === "#") {
    link.dataset.placeholder = "";
  } else {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
}

$("#projects-grid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-project]");
  if (!button) return;

  const project = PROJECTS.find((item) => item.id === button.dataset.project);
  if (!project) return;

  $("#project-modal-title").textContent = project.title;
  $("#project-modal-description").textContent = project.description;
  $("#project-modal-tech").innerHTML = project.technologies
    .map((tech) => `<li>${escapeHTML(tech)}</li>`)
    .join("");

  $("#project-modal-tech").hidden = project.technologies.length === 0;

  const note = $("#project-modal-note");
  note.textContent = project.note;
  note.hidden = !project.note;

  $("#project-modal-visual").innerHTML = projectVisual(project);
  $$("#project-modal-visual img").forEach(attachImageFallback);

  configureModalLink($("#project-github"), project.github);
  configureModalLink($("#project-demo"), project.demo);

  $(".project-modal-panel").scrollTop = 0;
  openDialog($("#project-dialog"), button);
});

/* ---------- Resume modal and downloads ---------- */

$("#view-resume").addEventListener("click", (event) => {
  const object = document.createElement("object");
  object.data = "Williams_A.pdf";
  object.type = "application/pdf";
  object.setAttribute("aria-label", "Williams A resume PDF");

  const fallback = document.createElement("div");
  fallback.className = "pdf-fallback";

  const paragraph = document.createElement("p");
  paragraph.textContent =
    "This browser could not embed the PDF. Open the resume in a new tab instead.";

  const link = document.createElement("a");
  link.href = "Williams_A.pdf";
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Open Williams_A.pdf";

  fallback.append(paragraph, link);
  object.append(fallback);
  $("#pdf-container").replaceChildren(object);

  openDialog($("#resume-dialog"), event.currentTarget);
});

$$("[data-download]").forEach((link) => {
  link.addEventListener("click", () => {
    link.classList.remove("downloading");
    void link.offsetWidth;
    link.classList.add("downloading");

    /*
      Browsers do not expose a reliable "file saved" event for download links.
      Do not falsely claim that the file was successfully downloaded.
    */
    showToast("Download requested — check your browser's downloads.");
    window.setTimeout(() => link.classList.remove("downloading"), 900);
  });
});

/* ---------- Smooth scrolling, hash navigation and active links ---------- */

function syncLenis() {
  if (reduceMotion() || !window.Lenis) {
    if (lenis) {
      lenis.destroy();
      lenis = null;
    }
    return;
  }

  if (!lenis) {
    lenis = new window.Lenis({
      duration: 1.05,
      smoothWheel: true,
      syncTouch: false,
      anchors: false
    });

    if (window.ScrollTrigger) {
      lenis.on("scroll", () => window.ScrollTrigger.update());
    }

    if (document.querySelector("dialog[open]")) lenis.stop();
  }
}

syncLenis();

if (window.gsap) {
  window.gsap.ticker.add((time) => lenis?.raf(time * 1000));
}

function goToSection(target, updateHash = true) {
  if (!target) return;

  $("#site-header").classList.remove("nav-hidden");

  if (lenis && !reduceMotion()) {
    lenis.scrollTo(target, { offset: -92, duration: 1.1 });
  } else {
    target.scrollIntoView({
      behavior: reduceMotion() ? "auto" : "smooth",
      block: "start"
    });
  }

  if (updateHash && target.id) {
    try {
      history.pushState(null, "", `#${target.id}`);
    } catch {
      // Scrolling still works if history updates are unavailable.
    }
  }

  /*
    Move focus with navigation so keyboard users resume in the target section,
    without creating an additional permanent tab stop.
  */
  target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
  target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
}

document.addEventListener("click", async (event) => {
  const anchor = event.target.closest('a[href^="#"]');
  if (!anchor) return;

  const hash = anchor.getAttribute("href");

  if (hash === "#" || anchor.hasAttribute("data-placeholder")) {
    event.preventDefault();
    showToast("This link hasn't been added yet.", true);
    return;
  }

  const target = document.getElementById(hash.slice(1));
  if (!target) return;

  event.preventDefault();

  if (anchor.closest("#mobile-menu")) {
    await closeDialog($("#mobile-menu"));
  }

  if (anchor.id === "back-top") {
    anchor.classList.remove("launching");
    void anchor.offsetWidth;
    anchor.classList.add("launching");
    window.setTimeout(() => anchor.classList.remove("launching"), 850);
  }

  goToSection(target);
});

const sections = $$("main > section[id]");
const navLinks = $$(".desktop-nav a, .mobile-nav a");

function updateScrollUI() {
  scrollFrame = 0;

  const y = window.scrollY;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progress = Math.min(1, Math.max(0, y / maxScroll));

  $(".scroll-progress").style.transform = `scaleX(${progress})`;

  const delta = y - previousScrollY;
  const header = $("#site-header");

  if (Math.abs(delta) > 4) {
    const shouldHide =
      delta > 0 &&
      y > 180 &&
      !document.querySelector("dialog[open]") &&
      !header.contains(document.activeElement);

    header.classList.toggle("nav-hidden", shouldHide);
    previousScrollY = y;
  }
  if (y < 80) header.classList.remove("nav-hidden");

  let activeId = sections[0].id;
  const threshold = window.innerHeight * 0.34;

  for (const section of sections) {
    if (section.getBoundingClientRect().top <= threshold) activeId = section.id;
  }
  if (progress > 0.99) activeId = "contact";

  navLinks.forEach((link) => {
    if (link.getAttribute("href") === `#${activeId}`) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function scheduleScrollUpdate() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollUI);
}

window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
window.addEventListener("resize", scheduleScrollUpdate, { passive: true });
updateScrollUI();

/* ---------- Typewriter: one timer, paused in background tabs ---------- */

let phraseIndex = 0;
let characterIndex = TYPEWRITER_PHRASES[0].length;
let deleting = true;

function typewriterTick() {
  if (reduceMotion() || document.hidden) return;

  const phrase = TYPEWRITER_PHRASES[phraseIndex];

  characterIndex += deleting ? -1 : 1;
  $("#typewriter").textContent = phrase.slice(0, characterIndex);

  let delay = deleting ? 38 : 70;

  if (!deleting && characterIndex === phrase.length) {
    deleting = true;
    delay = 1800;
  } else if (deleting && characterIndex === 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % TYPEWRITER_PHRASES.length;
    delay = 320;
  }

  typewriterTimer = window.setTimeout(typewriterTick, delay);
}

function syncTypewriter() {
  window.clearTimeout(typewriterTimer);

  if (reduceMotion()) {
    $("#typewriter").textContent = "AI Enthusiast";
    phraseIndex = 0;
    characterIndex = TYPEWRITER_PHRASES[0].length;
    deleting = true;
  } else if (!document.hidden) {
    typewriterTimer = window.setTimeout(typewriterTick, 1600);
  }
}

syncTypewriter();

/* ---------- Intro animation ---------- */

function playIntro() {
  return new Promise((resolve) => {
    if (reduceMotion()) {
      resolve();
      return;
    }

    const loader = $("#preloader");
    const fill = $("#loader-fill");
    const count = $("#loader-count");
    let finished = false;

    loader.hidden = false;

    function finish() {
      if (finished) return;
      finished = true;
      fill.style.transform = "scaleX(1)";
      count.textContent = "100%";
      loader.classList.add("leaving");

      window.setTimeout(() => {
        loader.hidden = true;
        resolve();
      }, reduceMotion() ? 0 : 750);
    }

    // A safety timeout guarantees this decorative overlay cannot remain stuck.
    const safetyTimer = window.setTimeout(finish, 2600);
    const start = performance.now();

    function tick(now) {
      if (finished) return;

      if (reduceMotion()) {
        window.clearTimeout(safetyTimer);
        finish();
        return;
      }

      const progress = Math.min(1, (now - start) / 1250);
      const value = Math.round((1 - Math.pow(1 - progress, 2)) * 100);

      count.textContent = `${value}%`;
      fill.style.transform = `scaleX(${value / 100})`;

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        window.clearTimeout(safetyTimer);
        window.setTimeout(finish, 150);
      }
    }

    requestAnimationFrame(tick);
  });
}

/* ---------- Accessible text splitting ---------- */

function splitHeading(element) {
  if (element.dataset.splitReady) return;
  element.dataset.splitReady = "true";

  const accessibleText = element.textContent.replace(/\s+/g, " ").trim();
  const accessibleSpan = document.createElement("span");
  accessibleSpan.className = "sr-only";
  accessibleSpan.textContent = accessibleText;

  function replaceTextNodes(root) {
    [...root.childNodes].forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const fragment = document.createDocumentFragment();
        const parts = node.textContent.split(/(\s+)/);

        parts.forEach((part) => {
          if (!part) return;

          if (/^\s+$/.test(part)) {
            fragment.append(document.createTextNode(" "));
            return;
          }

          const word = document.createElement("span");
          word.className = "split-word";
          word.setAttribute("aria-hidden", "true");

          [...part].forEach((character) => {
            const letter = document.createElement("span");
            letter.className = "split-char";
            letter.textContent = character;
            word.append(letter);
          });

          fragment.append(word);
        });

        node.replaceWith(fragment);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        node.setAttribute("aria-hidden", "true");
        replaceTextNodes(node);
      }
    });
  }

  replaceTextNodes(element);
  element.prepend(accessibleSpan);
}

function splitHeroName() {
  const name = $("[data-hero-name]");
  const text = name.textContent;
  name.textContent = "";

  const accessible = document.createElement("span");
  accessible.className = "sr-only";
  accessible.textContent = text;
  name.append(accessible);

  [...text].forEach((character) => {
    const span = document.createElement("span");
    span.className = "hero-char";
    span.setAttribute("aria-hidden", "true");
    span.textContent = character;
    name.append(span);
  });
}

function initScrollAnimations() {
  if (!window.gsap || !window.ScrollTrigger) return;

  const gsap = window.gsap;
  gsap.registerPlugin(window.ScrollTrigger);
  $$("[data-split]").forEach(splitHeading);
  splitHeroName();

  /*
    matchMedia reverts transform/opacity changes automatically when the
    user enables reduced motion. Content remains visible without GSAP.
  */
  const context = gsap.matchMedia();

  context.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from(".hero-char", {
      y: 55, rotationX: -55, opacity: 0,
      stagger: 0.055, duration: 0.9,
      ease: "power3.out",
      clearProps: "transform,opacity"
    });

    gsap.from(".hero-enter", {
      y: 22, opacity: 0, stagger: 0.09,
      duration: 0.8, delay: 0.15,
      ease: "power3.out",
      clearProps: "transform,opacity"
    });

    $$("[data-split]").forEach((heading) => {
      gsap.from($$(".split-char", heading), {
        yPercent: 80, opacity: 0, rotationX: -35,
        stagger: 0.018, duration: 0.65,
        ease: "power3.out",
        scrollTrigger: { trigger: heading, start: "top 90%", once: true }
      });
    });

    /*
      batch produces staggered groups without creating separate scroll
      listeners for every card.
    */
    window.ScrollTrigger.batch(".reveal", {
      start: "top 94%",
      once: true,
      onEnter: (batch) => {
        gsap.fromTo(batch,
          { y: 35, opacity: 0 },
          {
            y: 0, opacity: 1,
            stagger: 0.085, duration: 0.7,
            ease: "power3.out",
            clearProps: "transform,opacity"
          }
        );
      }
    });

    $$(".skill-card").forEach((card) => {
      gsap.from($$(".skill-chips li", card), {
        scale: 0.88, y: 14, opacity: 0,
        stagger: 0.055, duration: 0.4,
        ease: "back.out(1.5)",
        scrollTrigger: { trigger: card, start: "top 88%", once: true }
      });
    });

    gsap.fromTo(".about-photo-reveal",
      { clipPath: "inset(0 0 100% 0 round 17px)" },
      {
        clipPath: "inset(0 0 0% 0 round 17px)",
        duration: 1.1,
        ease: "power3.inOut",
        scrollTrigger: { trigger: ".about-photo", start: "top 88%", once: true }
      }
    );

    $$(".timeline").forEach((timeline) => {
      gsap.fromTo($(".timeline-rail span", timeline),
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timeline,
            start: "top 75%",
            end: "bottom 75%",
            scrub: 0.6
          }
        }
      );

      $$(".timeline-card", timeline).forEach((card, index) => {
        gsap.from(card, {
          x: index % 2 === 0 ? -30 : 30,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 90%", once: true }
        });
      });
    });

    // Parallax on a background container, separate from each shape's CSS motion.
    gsap.to(".ambient-grid", {
      y: -85,
      ease: "none",
      scrollTrigger: {
        trigger: "main",
        start: "top top",
        end: "bottom bottom",
        scrub: 1
      }
    });
  });

  document.fonts?.ready.then(() => window.ScrollTrigger.refresh());
  window.addEventListener("load", () => window.ScrollTrigger.refresh(), { once: true });
}

/* ---------- Real, fixed counters ---------- */

function initCounters() {
  const counters = $$("[data-count]");

  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const element = entry.target;
      const finalValue = Number(element.dataset.count);
      observer.unobserve(element);

      if (reduceMotion()) {
        element.textContent = String(finalValue);
        return;
      }

      /*
        Screen readers receive the final value once, rather than repeated
        announcements as the visual counter animates.
      */
      element.setAttribute("aria-label", String(finalValue));
      const start = performance.now();

      function animate(now) {
        if (reduceMotion()) {
          element.textContent = String(finalValue);
          return;
        }

        const progress = Math.min(1, (now - start) / 950);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = String(Math.round(finalValue * eased));

        if (progress < 1) requestAnimationFrame(animate);
      }

      requestAnimationFrame(animate);
    });
  }, { threshold: 0.55 });

  counters.forEach((counter) => observer.observe(counter));
}

initCounters();

/* ---------- Tilt, spotlight, magnetic buttons and ripples ---------- */

function syncTilt() {
  $$("[data-tilt-card]").forEach((card) => card.vanillaTilt?.destroy());

  if (!reduceMotion() && finePointer() && window.VanillaTilt) {
    window.VanillaTilt.init($$("[data-tilt-card]"), {
      max: 5,
      speed: 650,
      perspective: 1100,
      scale: 1.01,
      glare: false,
      gyroscope: false
    });
  }
}

syncTilt();

$$(".project-card").forEach((card) => {
  let spotlightFrame = 0;
  let latestEvent = null;

  card.addEventListener("pointermove", (event) => {
    if (reduceMotion() || !finePointer()) return;
    latestEvent = event;

    if (spotlightFrame) return;
    spotlightFrame = requestAnimationFrame(() => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${latestEvent.clientX - rect.left}px`);
      card.style.setProperty("--spot-y", `${latestEvent.clientY - rect.top}px`);
      spotlightFrame = 0;
    });
  }, { passive: true });
});

$$(".magnetic").forEach((button) => {
  let frame = 0;
  let pointer = null;

  button.addEventListener("pointermove", (event) => {
    if (reduceMotion() || !finePointer()) return;
    pointer = event;

    if (frame) return;
    frame = requestAnimationFrame(() => {
      const rect = button.getBoundingClientRect();
      const x = (pointer.clientX - rect.left - rect.width / 2) * 0.12;
      const y = (pointer.clientY - rect.top - rect.height / 2) * 0.18;
      button.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame = 0;
    });
  }, { passive: true });

  button.addEventListener("pointerleave", () => {
    cancelAnimationFrame(frame);
    frame = 0;
    button.style.transform = "";
  });

  button.addEventListener("blur", () => {
    button.style.transform = "";
  });
});

document.addEventListener("pointerover", (event) => {
  const button = event.target.closest(".button");
  if (!button || reduceMotion() || !finePointer()) return;
  if (event.relatedTarget && button.contains(event.relatedTarget)) return;

  const rect = button.getBoundingClientRect();
  const ripple = document.createElement("span");
  ripple.className = "button-ripple";
  ripple.style.left = `${event.clientX - rect.left}px`;
  ripple.style.top = `${event.clientY - rect.top}px`;
  ripple.setAttribute("aria-hidden", "true");
  button.append(ripple);

  window.setTimeout(() => ripple.remove(), 700);
});

/* ---------- Bounded particle network and trailing cursor ---------- */

function initAmbientCanvas() {
  const canvas = $("#network-canvas");
  const ctx = canvas.getContext("2d", { alpha: true });
  const dot = $(".cursor-dot");
  const ring = $(".cursor-ring");

  let width = 0;
  let height = 0;
  let particles = [];
  let frameId = 0;
  let previousTime = 0;
  let mouseX = -1000;
  let mouseY = -1000;
  let trailX = -1000;
  let trailY = -1000;
  let cursorScale = 1;
  let desiredScale = 1;
  let pointerInside = false;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Small, bounded particle counts keep pairwise link work inexpensive.
    const count = finePointer()
      ? Math.min(64, Math.max(28, Math.floor(width / 24)))
      : 22;

    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      radius: 0.8 + Math.random() * 1.2
    }));

    scheduleScrollUpdate();
  }

  function drawParticles(delta) {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    for (const point of particles) {
      point.x += point.vx * delta;
      point.y += point.vy * delta;

      if (pointerInside && finePointer()) {
        const dx = point.x - mouseX;
        const dy = point.y - mouseY;
        const distance = Math.hypot(dx, dy);

        if (distance > 0 && distance < 115) {
          const force = (1 - distance / 115) * 0.7 * delta;
          point.x += (dx / distance) * force;
          point.y += (dy / distance) * force;
        }
      }

      if (point.x < -10) point.x = width + 10;
      if (point.x > width + 10) point.x = -10;
      if (point.y < -10) point.y = height + 10;
      if (point.y > height + 10) point.y = -10;

      ctx.fillStyle = "rgba(75, 191, 255, 0.65)";
      ctx.beginPath();
      ctx.arc(point.x, point.y, point.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    const linkDistance = finePointer() ? 125 : 95;
    const linkDistanceSquared = linkDistance * linkDistance;

    ctx.lineWidth = 0.65;

    for (let i = 0; i < particles.length; i += 1) {
      for (let j = i + 1; j < particles.length; j += 1) {
        const a = particles[i];
        const b = particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const squaredDistance = dx * dx + dy * dy;

        if (squaredDistance < linkDistanceSquared) {
          const alpha = (1 - squaredDistance / linkDistanceSquared) * 0.2;
          ctx.strokeStyle = `rgba(0, 180, 255, ${alpha})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
  }

  function frame(time) {
    frameId = 0;
    if (document.hidden || reduceMotion()) return;

    const delta = previousTime ? Math.min((time - previousTime) / 16.667, 2) : 1;
    previousTime = time;

    // Fallback timing source if GSAP failed to load.
    if (!window.gsap) lenis?.raf(time);

    drawParticles(delta);

    if (finePointer() && pointerInside) {
      trailX += (mouseX - trailX) * 0.16;
      trailY += (mouseY - trailY) * 0.16;
      cursorScale += (desiredScale - cursorScale) * 0.16;

      dot.style.transform = `translate3d(${mouseX - 3}px, ${mouseY - 3}px, 0)`;
      ring.style.transform =
        `translate3d(${trailX - 16}px, ${trailY - 16}px, 0) scale(${cursorScale})`;
    }

    frameId = requestAnimationFrame(frame);
  }

  function syncAnimation() {
    cancelAnimationFrame(frameId);
    frameId = 0;
    previousTime = 0;

    if (!reduceMotion() && !document.hidden) {
      frameId = requestAnimationFrame(frame);
    } else {
      ctx?.clearRect(0, 0, width, height);
      document.body.classList.remove("cursor-visible");
    }
  }

  window.addEventListener("pointermove", (event) => {
    if (!finePointer() || reduceMotion() || event.pointerType === "touch") return;

    mouseX = event.clientX;
    mouseY = event.clientY;

    if (!pointerInside) {
      trailX = mouseX;
      trailY = mouseY;
    }

    pointerInside = true;
    document.body.classList.add("cursor-visible");
    desiredScale = event.target.closest("a, button, input, textarea") ? 1.7 : 1;
  }, { passive: true });

  document.addEventListener("pointerout", (event) => {
    if (event.relatedTarget) return;
    pointerInside = false;
    document.body.classList.remove("cursor-visible");
  });

  window.addEventListener("blur", () => {
    pointerInside = false;
    document.body.classList.remove("cursor-visible");
  });

  let resizeTimer;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(resize, 120);
  }, { passive: true });

  document.addEventListener("visibilitychange", syncAnimation);
  motionQuery.addEventListener("change", syncAnimation);
  pointerQuery.addEventListener("change", resize);

  resize();
  syncAnimation();
}

initAmbientCanvas();

/* ---------- Contact-card copy actions ---------- */

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  // Fallback for local/insecure previews where Clipboard API is unavailable.
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  textarea.style.pointerEvents = "none";
  textarea.setAttribute("readonly", "");
  document.body.append(textarea);
  textarea.select();

  let successful = false;
  try {
    successful = document.execCommand("copy");
  } finally {
    textarea.remove();
  }

  if (!successful) throw new Error("Clipboard unavailable");
}

$$("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    try {
      await copyText(button.dataset.copy);
      button.classList.add("copied");
      button.focus({ preventScroll: true });
      showToast("Copied!");
      window.setTimeout(() => button.classList.remove("copied"), 1700);
    } catch {
      showToast("Copy isn't available here. Please select and copy the text.", true);
    }
  });
});

/* ---------- Live form validation ---------- */

const form = $("#contact-form");
const sendButton = $("#send-button");
const formStatus = $("#form-status");
const formFields = $$("input:not([name='botcheck']), textarea", form);
let isSending = false;

function fieldMessage(input) {
  const value = input.value.trim();

  if (!value) return "Please complete this field.";

  if (input.name === "name" && value.length < 2) {
    return "Please enter at least 2 characters.";
  }
  if (input.name === "email" && input.validity.typeMismatch) {
    return "Please enter a valid email address.";
  }
  if (input.name === "subject" && value.length < 3) {
    return "Please use at least 3 characters.";
  }
  if (input.name === "message" && value.length < 10) {
    return "Please write at least 10 characters.";
  }
  if (input.maxLength > 0 && value.length > input.maxLength) {
    return `Please use no more than ${input.maxLength} characters.`;
  }

  return "";
}

function validateField(input) {
  const message = fieldMessage(input);
  const field = input.closest(".field");
  const hint = document.getElementById(input.getAttribute("aria-describedby"));

  input.setAttribute("aria-invalid", String(Boolean(message)));
  field.classList.toggle("has-error", Boolean(message));
  hint.textContent = message;

  return !message;
}

formFields.forEach((input) => {
  input.addEventListener("blur", () => {
    input.dataset.touched = "true";
    validateField(input);
  });

  input.addEventListener("input", () => {
    if (input.dataset.touched === "true") validateField(input);
  });
});

function resetValidation() {
  formFields.forEach((input) => {
    delete input.dataset.touched;
    input.removeAttribute("aria-invalid");
    input.closest(".field").classList.remove("has-error");
    document.getElementById(input.getAttribute("aria-describedby")).textContent = "";
  });
}

function setSendState(state) {
  sendButton.classList.remove("is-sending", "is-plane", "is-success");
  const label = $(".send-label", sendButton);

  if (state === "sending") {
    sendButton.classList.add("is-sending");
    label.textContent = "Sending…";
  } else if (state === "plane") {
    sendButton.classList.add("is-plane");
    label.textContent = "Message accepted";
  } else if (state === "success") {
    sendButton.classList.add("is-success");
    label.textContent = "Message sent!";
  } else {
    label.textContent = "Send Message";
  }
}

function showFormError(message) {
  formStatus.className = "form-status error";
  formStatus.textContent = message;

  if (!reduceMotion()) {
    form.classList.remove("shake");
    void form.offsetWidth;
    form.classList.add("shake");
    window.setTimeout(() => form.classList.remove("shake"), 450);
  }
}

/* ---------- Web3Forms AJAX submission ---------- */

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (isSending) return;

  formFields.forEach((input) => {
    input.value = input.value.trim();
    input.dataset.touched = "true";
  });

  const validity = formFields.map(validateField);
  if (validity.includes(false)) {
    showFormError("Please check the highlighted fields.");
    formFields.find((input) => input.getAttribute("aria-invalid") === "true")?.focus();
    return;
  }

  const botcheck = form.elements.namedItem("botcheck");

  if (botcheck.checked) {
    showFormError("This message couldn't be submitted. Please email me directly.");
    return;
  }

  if (
    !WEB3FORMS_ACCESS_KEY.trim() ||
    WEB3FORMS_ACCESS_KEY === "YOUR_ACCESS_KEY_HERE"
  ) {
    showFormError(
      "The contact form isn't configured yet. Please use the direct email link below."
    );
    return;
  }

  if (!navigator.onLine) {
    showFormError(
      "You appear to be offline. Reconnect and try again, or email me directly."
    );
    return;
  }

  const name = form.elements.namedItem("name").value;
  const email = form.elements.namedItem("email").value;
  const visitorSubject = form.elements.namedItem("subject").value;
  const message = form.elements.namedItem("message").value;

  /*
    The access key determines the recipient inbox.
    Create the key using mrwilliams014@gmail.com.
    "visitor_subject" preserves the visitor's subject, while "subject" controls
    the email notification subject required by this portfolio.
  */
  const payload = {
    access_key: WEB3FORMS_ACCESS_KEY.trim(),
    subject: `New portfolio message from ${name}`,
    from_name: "Portfolio Contact Form",
    name,
    email,
    replyto: email,
    visitor_subject: visitorSubject,
    message,
    botcheck: botcheck.checked
  };

  isSending = true;
  sendButton.disabled = true;
  form.setAttribute("aria-busy", "true");
  setSendState("sending");
  formStatus.className = "form-status";
  formStatus.textContent = "Sending your message securely…";

  // Prevent field edits during a request from being erased by a later reset.
  formFields.forEach((input) => { input.readOnly = true; });

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 20000);
  let accepted = false;

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(payload),
      signal: controller.signal
    });

    const result = await response.json();
    window.clearTimeout(timeout);

    // Never show success for a failed response or a merely truthy string.
    if (!response.ok || result.success !== true) {
      throw new Error("SUBMISSION_REJECTED");
    }

    accepted = true;
  } catch (error) {
    if (error.name === "AbortError") {
      showFormError(
        "The request timed out, so delivery couldn't be confirmed. Your message may have arrived; please avoid repeated submissions or email me directly."
      );
    } else {
      showFormError(
        "I couldn't confirm that your message was sent. Please check your connection and try again, or email me directly."
      );
    }
  } finally {
    window.clearTimeout(timeout);
  }

  /*
    Keep presentation failures separate from the network result.
    A confetti/CDN failure must never turn an accepted message into a
    misleading "not sent" result.
  */
  if (accepted) {
    formStatus.className = "form-status success";
    formStatus.textContent = "Message sent! I'll get back to you soon.";

    try {
      setSendState("plane");
      await wait(reduceMotion() ? 0 : 550);
      setSendState("success");

      if (window.confetti && !reduceMotion()) {
        const rect = sendButton.getBoundingClientRect();

        try {
          window.confetti({
            particleCount: 75,
            spread: 65,
            startVelocity: 26,
            gravity: 0.95,
            scalar: 0.85,
            ticks: 160,
            origin: {
              x: (rect.left + rect.width / 2) / window.innerWidth,
              y: Math.min(0.95, Math.max(0.1, rect.top / window.innerHeight))
            },
            colors: ["#00D1FF", "#0A7CFF", "#2EDC6B", "#FF3D8B"],
            disableForReducedMotion: true,
            zIndex: 600
          });
        } catch {
          // The message was accepted; confetti is nonessential.
        }
      }

      showToast("Message sent! I'll get back to you soon.");
      await wait(reduceMotion() ? 0 : 850);
    } finally {
      form.reset();
      resetValidation();
    }
  }

  formFields.forEach((input) => { input.readOnly = false; });
  form.removeAttribute("aria-busy");
  sendButton.disabled = false;
  isSending = false;
  setSendState("idle");
});

/* ---------- Motion preference / background-tab lifecycle ---------- */

function handleMotionChange() {
  syncLenis();
  syncTypewriter();
  syncTilt();

  if (reduceMotion()) {
    $$(".magnetic").forEach((button) => { button.style.transform = ""; });
    document.body.classList.remove("cursor-visible");
  }
}

motionQuery.addEventListener("change", handleMotionChange);
pointerQuery.addEventListener("change", syncTilt);

document.addEventListener("visibilitychange", () => {
  document.body.classList.toggle("page-hidden", document.hidden);
  syncTypewriter();
});

document.body.classList.toggle("page-hidden", document.hidden);

/* Start enhancements after the intro; the semantic page is visible without them. */
playIntro().then(() => {
  initScrollAnimations();
  scheduleScrollUpdate();
});
