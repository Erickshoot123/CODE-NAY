if (window.Motion && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const { animate, inView } = window.Motion;
  const ease = [0.22, 1, 0.36, 1];
  inView('.case, .process-step', element => {
    const delay = element.matches('.case:last-child') && innerWidth > 768 ? 0.12 : 0;
    animate(element, { opacity: [0, 1], transform: ['translateY(28px)', 'translateY(0)'] },
      { duration: 0.65, ease, delay });
    const orbit = element.querySelector('.orbit');
    if (orbit) {
      const angle = element.querySelector('.anova') ? -18 : 18;
      animate(orbit, { rotate: [0, angle] }, { duration: 1.15, ease, delay });
    }
  }, { amount: 0.12 });
}
