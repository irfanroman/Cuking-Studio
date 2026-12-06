import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let isInitialized = false;

export function initEditorialMotion() {
  if (typeof window === 'undefined' || isInitialized) return;
  isInitialized = true;

  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();

  // Only execute motion choreography when user has NOT requested reduced motion
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // The poster stays fully visible if JavaScript or font loading fails.
    const hero = document.querySelector('[data-architectural-hero]');
    if (hero) {
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro
        .from('[data-hero-type]', { clipPath: 'inset(100% 0 0 0)', duration: 1.15 }, 0)
        .from('[data-hero-reveal]', { clipPath: 'inset(100% 0 0 0)', duration: 1.4 }, 0.12)
        .from('[data-hero-studio]', { opacity: 0, y: 8, duration: .75, clearProps: 'opacity,transform' }, .6)
        .from('[data-hero-nav], [data-hero-meta]', { opacity: 0, y: 5, stagger: .035, duration: .6, clearProps: 'opacity,transform' }, .55);

      // Both photographic copies move together to keep their edges registered.
      gsap.to('[data-hero-image]', {
        y: -22,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: .65 },
      });
      gsap.to('[data-hero-studio]', {
        y: 12,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: .65 },
      });
    }

    // Section Display Headings
    gsap.utils.toArray('[data-animate="heading"]').forEach((heading) => {
      const lines = heading.querySelectorAll('.reveal-line');
      if (!lines.length) return;

      gsap.from(lines, {
        yPercent: 100,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: heading,
          start: 'top 88%',
          once: true,
        },
      });
    });

    // Structural Hairline Rules
    gsap.utils.toArray('[data-animate="rule"]').forEach((rule) => {
      gsap.from(rule, {
        scaleX: 0,
        duration: 0.85,
        ease: 'power3.inOut',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: rule,
          start: 'top 92%',
          once: true,
        },
      });
    });

    // Editorial Content & Image Blocks
    gsap.utils.toArray('[data-animate="fade"], [data-animate="image"]').forEach((el) => {
      gsap.from(el, {
        y: 20,
        opacity: 0,
        duration: 0.65,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      });
    });

    // Desktop-Only Watermark Parallax & Cursor-Tracking Case Badge
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('[data-watermark-parallax]').forEach((numeral) => {
        gsap.fromTo(
          numeral,
          { y: 0 },
          {
            y: 16,
            ease: 'none',
            scrollTrigger: {
              trigger: numeral,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          }
        );
      });

      const cursorBadge = document.querySelector('[data-case-cursor]');
      const caseTargets = document.querySelectorAll('[data-cursor-case]');

      if (cursorBadge && caseTargets.length > 0 && window.matchMedia('(pointer: fine)').matches) {
        const moveX = gsap.quickTo(cursorBadge, 'left', { duration: 0.16, ease: 'power3.out' });
        const moveY = gsap.quickTo(cursorBadge, 'top', { duration: 0.16, ease: 'power3.out' });

        window.addEventListener('pointermove', (e) => {
          moveX(e.clientX);
          moveY(e.clientY);
        });

        caseTargets.forEach((card) => {
          card.addEventListener('pointerenter', () => {
            cursorBadge.classList.add('is-active');
          });
          card.addEventListener('pointerleave', () => {
            cursorBadge.classList.remove('is-active');
          });
        });
      }
    });
  });
}
