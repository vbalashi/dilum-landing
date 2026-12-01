// Keep the anchor usable without JavaScript and respect reduced-motion settings.
document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element) || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest<HTMLAnchorElement>('[data-explore-scroll]');
  const target = document.getElementById('inside');
  if (!link || !target || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  event.preventDefault();
  history.pushState(history.state, '', link.hash);
  const start = window.scrollY;
  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  const end = Math.max(0, target.getBoundingClientRect().top + start - margin);
  const started = performance.now();
  const duration = 2800;
  let cancelled = false;
  const cancel = () => { cancelled = true; cleanup(); };
  const cleanup = () => {
    window.removeEventListener('wheel', cancel);
    window.removeEventListener('touchstart', cancel);
    window.removeEventListener('keydown', cancel);
  };
  window.addEventListener('wheel', cancel, {passive: true});
  window.addEventListener('touchstart', cancel, {passive: true});
  window.addEventListener('keydown', cancel);
  const frame = (now: number) => {
    if (cancelled) return;
    const progress = Math.min((now - started) / duration, 1);
    const eased = (1 - Math.cos(Math.PI * progress)) / 2;
    window.scrollTo(0, start + (end - start) * eased);
    if (progress < 1) requestAnimationFrame(frame);
    else cleanup();
  };
  requestAnimationFrame(frame);
}, {capture: true});
