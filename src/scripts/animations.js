// Animations de la page Accueil : reprise à l'identique des 7 interactions Webflow (IX3 / GSAP).
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
// Le script de page (public/js/accueil.js) rafraîchit ScrollTrigger après avoir posé ses écrans épinglés.
window.gsap = gsap;
window.ScrollTrigger = ScrollTrigger;

const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const once = 'play none none none';

// 1. Révélation au scroll : fondu + légère montée, une seule fois.
if (!RM) {
  gsap.utils.toArray('[data-rv]').forEach((el) => {
    gsap.fromTo(el, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: once } });
  });
}

// 2. Entrée du hero, déclenchée par le loader (événement « bloom-loaded »).
const hero = gsap.timeline({ paused: true });
const up = (y) => ({ from: { opacity: 0, y }, to: { opacity: 1, y: 0, ease: 'power3.out' } });
const add = (sel, from, to, pos) => { if (document.querySelector(sel)) hero.fromTo(sel, from, to, pos); };
add('.h-nav', up(-14).from, { ...up(-14).to, duration: 0.9 }, 0);
add('.h-hero-eyebrow', up(12).from, { ...up(12).to, duration: 0.8 }, 0.1);
add('.h-hero-title .h-line-in', { yPercent: 105 }, { yPercent: 0, duration: 1.1, ease: 'power4.out', stagger: 0.12 }, 0.2);
add('.h-hero-cta, .h-hero-intro', up(16).from, { ...up(16).to, duration: 0.9, stagger: 0.1 }, 0.75);
add('.h-hero-visual', up(28).from, { ...up(28).to, duration: 1.2 }, 0.9);
add('.h-hero-img', { scale: 1.12 }, { scale: 1.04, duration: 1.8, ease: 'power3.out' }, 0.9);
add('.h-sov-item', up(12).from, { ...up(12).to, duration: 0.8, stagger: 0.08 }, 1.3);
add('.h-hero-visual [data-anno]', { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out', stagger: 0.15 }, 1.7);
const playHero = () => (RM ? hero.progress(1) : hero.play());
if (window.__bloomLoaded) playHero();
else window.addEventListener('bloom-loaded', playHero, { once: true });

// 3. Parallaxe du visuel hero au scroll.
if (!RM && document.querySelector('.h-hero-visual')) {
  gsap.fromTo('.h-hero-img', { yPercent: -5 }, { yPercent: 5, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '.h-hero-visual', start: 'top 90%', end: 'bottom top', scrub: 0.6 } });
}

// 4. Hero à la souris (ordinateur uniquement) : l'image et les annotations glissent en sens opposés.
if (!RM && window.matchMedia('(min-width: 992px)').matches && document.querySelector('.h-hero-img')) {
  const q = (sel, prop) => gsap.quickTo(sel, prop, { duration: 0.6, ease: 'power3.out' });
  const ix = q('.h-hero-img', 'x'), iy = q('.h-hero-img', 'y');
  const annos = gsap.utils.toArray('.h-hero-visual [data-anno]');
  const ax = annos.map((a) => q(a, 'x')), ay = annos.map((a) => q(a, 'y'));
  const mix = gsap.utils.interpolate;
  window.addEventListener('mousemove', (e) => {
    const px = e.clientX / window.innerWidth, py = e.clientY / window.innerHeight;
    ix(mix(12, -12, px)); iy(mix(8, -8, py));
    ax.forEach((f) => f(mix(-10, 10, px))); ay.forEach((f) => f(mix(-6, 6, py)));
  }, { passive: true });
}

// 5. Titre du CTA : montée masquée.
if (document.querySelector('.h-cta-title')) {
  const t = gsap.fromTo('.h-cta-title .h-line-in', { yPercent: 105 }, { yPercent: 0, duration: 1.2, ease: 'power4.out', scrollTrigger: RM ? undefined : { trigger: '.h-cta-title', start: 'top 85%', toggleActions: once } });
  if (RM) t.progress(1);
}

// 6. Logo géant du pied de page, lié au scroll.
if (!RM && document.querySelector('.h-foot-giant')) {
  gsap.fromTo('.h-foot-giant-img', { yPercent: 38 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.h-foot-giant', start: 'top bottom', end: 'bottom bottom', scrub: 0.5 } });
}

// 7. Tracé du filet du constat.
if (!RM) {
  gsap.utils.toArray('.h-rule-top').forEach((el) => {
    gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 92%', toggleActions: once } });
  });
}

window.addEventListener('load', () => ScrollTrigger.refresh());
