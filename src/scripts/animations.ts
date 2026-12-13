import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

/** Altura del header fijo, para que las anclas no queden tapadas. */
const HEADER_OFFSET = 72;

const mm = gsap.matchMedia();

mm.add(
  { motion: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" },
  (ctx) => {
    if (ctx.conditions?.reduce) {
      gsap.set("[data-anim]", { autoAlpha: 1 });
      return;
    }

    // ---- Scroll suave (en táctiles se mantiene casi nativo) ----
    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.1,
      smoothTouch: 0.1,
      effects: true,
    });

    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) smoother.scrollTo(target, false, `top ${HEADER_OFFSET}px`);
    }

    // ---- Intro del hero ----
    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .fromTo("[data-hero-bg]", { scale: 1.3 }, { scale: 1.12, duration: 2.4, ease: "power2.out" }, 0)
      .fromTo("[data-anim='logo']", { autoAlpha: 0, y: 40, rotate: -6 }, { autoAlpha: 1, y: 0, rotate: 0, duration: 1.2 }, 0.2)
      .fromTo("[data-anim='eyebrow']", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8 }, 0.3)
      .set("[data-anim='title']", { autoAlpha: 1 }, 0.4)
      .fromTo("[data-hero-line] > span", { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.14 }, 0.4)
      .fromTo("[data-anim='text']", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9 }, 0.8)
      .fromTo("[data-anim='cta']", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9 }, 0.95)
      .fromTo("[data-anim='facts']", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1 }, 1.1);

    // ---- Hero al hacer scroll: fondo en parallax, contenido se desvanece ----
    const heroScroll = { trigger: "#inicio", start: "top top", end: "bottom top", scrub: true };
    gsap.to("[data-hero-bg]", { yPercent: 20, ease: "none", scrollTrigger: heroScroll });
    gsap.to("[data-hero-content]", { yPercent: -30, opacity: 0, ease: "none", scrollTrigger: { ...heroScroll, end: "bottom 30%" } });

    // ---- Aparición de elementos al entrar en pantalla ----
    gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
      gsap.from(el, {
        autoAlpha: 0,
        y: 50,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      });
    });

    gsap.utils.toArray<HTMLElement>("[data-reveal-stagger]").forEach((group) => {
      gsap.from(group.children, {
        autoAlpha: 0,
        y: 60,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: group, start: "top 80%", once: true },
      });
    });

    // ---- Bolsas de café: flotan suavemente mientras se hace scroll ----
    gsap.utils.toArray<HTMLElement>("[data-float]").forEach((el, i) => {
      const dir = i % 2 === 0 ? 1 : -1;
      gsap.fromTo(
        el,
        { y: 40, rotate: -4 * dir },
        { y: -30, rotate: 3 * dir, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
      );
    });

    // ---- Imágenes con parallax interno ----
    gsap.utils.toArray<HTMLElement>("[data-parallax-img]").forEach((img) => {
      gsap.fromTo(
        img,
        { yPercent: -12 },
        { yPercent: 0, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } },
      );
    });

    // ---- Contadores ----
    gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
      const counter = { value: 0 };
      gsap.to(counter, {
        value: Number(el.dataset.count),
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
        onUpdate: () => (el.textContent = String(Math.round(counter.value))),
      });
    });

    // ---- Barra de progreso de lectura ----
    gsap.to("[data-progress]", {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
    });

    return () => smoother.kill();
  },
);

// ---- Anclas: usar el scroll suave cuando está activo ----
document.addEventListener("click", (event) => {
  const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
  const hash = link?.getAttribute("href");
  const smoother = ScrollSmoother.get();
  if (!hash || hash === "#" || !smoother) return;

  const target = document.querySelector(hash);
  if (!target) return;

  event.preventDefault();
  smoother.scrollTo(target.id === "inicio" ? 0 : target, true, `top ${HEADER_OFFSET}px`);
  history.pushState(null, "", hash);
});

// ---- Enlace activo del menú según la sección visible ----
const navLinks = document.querySelectorAll<HTMLAnchorElement>("[data-nav-link]");
document.querySelectorAll<HTMLElement>("main section[id]").forEach((section) => {
  ScrollTrigger.create({
    trigger: section,
    start: "top center",
    end: "bottom center",
    onToggle: ({ isActive }) => {
      if (!isActive) return;
      navLinks.forEach((link) => link.toggleAttribute("data-active", link.hash === `#${section.id}`));
    },
  });
});
