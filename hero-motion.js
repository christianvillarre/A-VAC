(() => {
  const hero = document.querySelector('.section-hero');
  if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const landscape = hero.querySelector('.hero-media');
  const sun = hero.querySelector('.hero-sun img');
  const title = hero.querySelector('.hero-title');
  const card = hero.querySelector('.hero-ui');
  const truck = hero.querySelector('.hero-col--art');
  const bottomArt = hero.querySelector('.hero-pinned');
  if (![landscape, sun, title, card, truck, bottomArt].every(Boolean)) return;

  if (!Element.prototype.animate) {
    hero.dataset.motionEngine = 'static';
    return;
  }
  hero.dataset.motionEngine = 'web-animations';
  const easing = 'cubic-bezier(.22,1,.36,1)';
  const motions = [
    [landscape, [{ transform: 'translateY(95px)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], 2000, 0, 'ease-in-out'],
    [sun, [{ transform: 'translateY(65px) scale(.78)', opacity: 0 }, { transform: 'translateY(0) scale(1)', opacity: 1 }], 2600, 180, 'ease-in-out'],
    [title, [{ transform: 'translateY(30px)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], 850, 250],
    [card, [{ transform: 'translateY(26px)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], 850, 430],
    [truck, [{ transform: 'translateX(120px) scale(.9)' }, { transform: 'translateX(0) scale(1)' }], 1350, 500],
    [truck, [{ opacity: 0 }, { opacity: 1 }], 2400, 500, 'ease-in-out'],
    [bottomArt, [{ transform: 'translateY(65px)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], 1100, 380],
  ];
  const playFallback = () => {
    Promise.all(motions.map(([element, frames, duration, delay, motionEasing = easing]) =>
      element.animate(frames, { duration, delay, easing: motionEasing, fill: 'both' }).finished
    )).then(() => { hero.dataset.motionComplete = 'true'; });
  };
  playFallback();
})();
