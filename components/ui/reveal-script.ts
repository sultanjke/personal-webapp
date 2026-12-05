// The page's reveal script. The root layout inlines it at the end of <body>, so it runs as soon as the HTML (and the
// CSS, which inline scripts wait for) is in, without waiting for React to hydrate, which takes seconds on a slow
// phone. It does three things:
//
// 1. Scroll reveals (.scroll-reveal from ScrollReveal, [data-reveal-group] from RevealGroup; their CSS is under
//    "Reveal on scroll" in styles/globals.css). It sets data-revealed="" on an element once a fifth of it (or its
//    data-reveal-amount) is on screen, which fades it up, and data-revealed="instant" when the page is already past
//    it, e.g. after a fast flick or a jump to #contact, so sections never wait, blank, to fade in when you scroll
//    back. A group's items get their place in its stagger as --reveal-i.
// 2. It holds the reveals, and the hero's entrance (html.reveal-ready), until the fonts are in (1.5 s at most), so
//    nothing fades in with a fallback font and then changes font. React components call __revealStart() when they
//    hydrate, so nothing starts later than it used to.
// 3. Endless decorative animations pause while their section is off screen: it sets data-offscreen on <section>s
//    and the <footer> 200px beyond the screen.
//
// Components that mount later hand their elements over with window.__reveal(element) (revealOnScroll in
// scroll-reveal.tsx). Everything it marks before React hydrates carries suppressHydrationWarning: <html>, the
// reveal elements and tiles, and every <section> and the <footer>.
//
// Plain JavaScript in a string, since it runs before any bundle loads; keep it small and self-contained.
export const REVEAL_SCRIPT = `(function () {
  var doc = document;
  var hasIO = "IntersectionObserver" in window;
  var started = false;
  var waiting = [];
  var inView = null;
  var passed = null;

  function show(el, how) {
    if (el.hasAttribute("data-revealed")) return;
    if (inView) {
      inView.unobserve(el);
      passed.unobserve(el);
    }
    el.setAttribute("data-revealed", how);
  }

  function watch(el) {
    if (el.hasAttribute("data-revealed")) return;
    if (el.hasAttribute("data-reveal-group")) {
      for (var i = 0; i < el.children.length; i++) el.children[i].style.setProperty("--reveal-i", String(i));
    }
    if (!started) {
      waiting.push(el);
    } else if (!inView) {
      show(el, "instant");
    } else {
      inView.observe(el);
      passed.observe(el);
    }
  }

  function start() {
    if (started) return;
    started = true;
    doc.documentElement.classList.add("reveal-ready");
    if (hasIO) {
      inView = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (e) {
            var amount = parseFloat(e.target.getAttribute("data-reveal-amount")) || 0.2;
            if (e.isIntersecting && e.intersectionRatio >= amount - 0.001) show(e.target, "");
          });
        },
        { threshold: [0.15, 0.2] }
      );
      // everything above the top of the screen: what ends up there has been scrolled past
      passed = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) show(e.target, "instant");
          });
        },
        { rootMargin: "100000px 0px -100% 0px" }
      );
    }
    var list = waiting;
    waiting = [];
    list.forEach(watch);
  }

  window.__reveal = watch;
  window.__revealStart = start;
  doc.querySelectorAll(".scroll-reveal, [data-reveal-group]").forEach(watch);

  setTimeout(start, 1500);
  // after the first frame has been laid out, when the fonts it needs are loading
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(start, start);
      else start();
    });
  });

  if (hasIO) {
    var sections = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          e.target.toggleAttribute("data-offscreen", !e.isIntersecting);
        });
      },
      { rootMargin: "200px 0px" }
    );
    doc.querySelectorAll("main section, footer").forEach(function (el) {
      sections.observe(el);
    });
  }
})();`;
