// Scroll animations: reveal-on-scroll and gentle image parallax.
// Respects "reduce motion" settings; without JavaScript everything simply shows.

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1. Reveal: elements with data-reveal float up when they scroll into view.
//    Whatever is already on the first screen is shown straight away (no waiting).
const revealEls = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
if (!reduce && 'IntersectionObserver' in window) {
  const vh = window.innerHeight;
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -4% 0px', threshold: 0 },
  );
  for (const el of revealEls) {
    if (el.getBoundingClientRect().top < vh) el.classList.add('is-visible');
    else io.observe(el);
  }
  document.documentElement.classList.add('reveal-ready');
}

// 2. Fixed background: images with data-fixed stay still while the page scrolls over them,
//    like the hero photo in the Wix design. The image is pushed down by exactly the
//    amount its frame has scrolled up (below the sticky header), so it looks pinned.
const fixedEls = Array.from(document.querySelectorAll<HTMLElement>('[data-fixed]'));
if (!reduce && fixedEls.length) {
  const header = document.querySelector<HTMLElement>('.nav');
  // Phones and tablets show the photo above the text instead, so no pinning there.
  const small = window.matchMedia('(max-width: 900px)');
  let ticking = false;
  const update = () => {
    const top = header ? header.getBoundingClientRect().bottom : 0;
    for (const el of fixedEls) {
      if (small.matches) {
        el.style.transform = '';
        continue;
      }
      const box = el.parentElement!.getBoundingClientRect();
      if (box.bottom < 0) continue;
      const offset = Math.min(Math.max(0, top - box.top), box.height);
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    }
    ticking = false;
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
}

// 3. Parallax: images with data-parallax drift slower than the page as you scroll.
const parallaxEls = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
if (!reduce && parallaxEls.length) {
  let ticking = false;
  const update = () => {
    const vh = window.innerHeight;
    for (const el of parallaxEls) {
      const box = el.parentElement!.getBoundingClientRect();
      if (box.bottom < 0 || box.top > vh) continue;
      const speed = Number(el.dataset.parallax) || 0.12;
      const offset = (box.top + box.height / 2 - vh / 2) * -speed;
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.15)`;
    }
    ticking = false;
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
}

// 4. Gold lines draw themselves once they are well inside the screen.
const rules = Array.from(document.querySelectorAll<HTMLElement>('[data-rule]'));
const drawn = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-drawn'); drawn.unobserve(e.target); }
}, { rootMargin: '0px 0px -18% 0px' });
rules.forEach((r) => (reduce ? r.classList.add('is-drawn') : drawn.observe(r)));

// 5. Phones: the floating "Book now" steps aside whenever another booking button is on screen.
const floating = document.querySelector<HTMLElement>('.mobile-book');
if (floating) {
  const others = Array.from(document.querySelectorAll<HTMLElement>('main a[href="/book/"], footer a[href="/book/"]'));
  const seen = new Set<Element>();
  const watch = new IntersectionObserver((entries) => {
    for (const e of entries) e.isIntersecting ? seen.add(e.target) : seen.delete(e.target);
    place();
  });
  // Also hidden at the very top, so it never covers the first lines of a page.
  const place = () => floating.classList.toggle('is-away', seen.size > 0 || window.scrollY < 200);
  window.addEventListener('scroll', place, { passive: true });
  place();
  others.forEach((o) => watch.observe(o));
}
