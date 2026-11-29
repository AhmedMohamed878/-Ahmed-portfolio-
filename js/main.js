/* =========================================================
   Portfolio behavior (plain JavaScript, no build step)
   1. Fade-in on scroll
   2. Highlight the current section in the nav
   3. Hide the side nav while scrolling
   4. Mobile menu: label + close on click
   5. Footer year
   ========================================================= */

/* 1. Fade-in on scroll — any element with class="reveal" */
(function () {
  var items = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // animate once
      }
    });
  }, { rootMargin: '0px 0px -60px 0px', threshold: 0 });

  items.forEach(function (el) { observer.observe(el); });
})();

/* 2. Active section in nav */
(function () {
  var sectionIds = ['about', 'skills', 'work', 'education', 'contact'];
  var links = document.querySelectorAll('.nav-link-plain[href^="#"]');

  function setActive(id) {
    links.forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('href') === '#' + id);
    });
  }

  if (!('IntersectionObserver' in window)) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) setActive(entry.target.id);
    });
  }, { rootMargin: '-20% 0px -60% 0px', threshold: 0 });

  sectionIds.forEach(function (id) {
    var el = document.getElementById(id);
    if (el) observer.observe(el);
  });

  setActive('about');
})();

/* 3. Hide the bottom-right nav while scrolling, show it again when you stop */
(function () {
  var nav = document.getElementById('desktopNav');
  if (!nav) return;

  var lastY = window.scrollY;
  var timer = null;

  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    if (Math.abs(y - lastY) > 5) nav.classList.add('is-hidden');
    lastY = y;

    clearTimeout(timer);
    timer = setTimeout(function () { nav.classList.remove('is-hidden'); }, 150);
  }, { passive: true });
})();

/* 4. Mobile menu */
(function () {
  var menu = document.getElementById('mobileMenu');
  var toggle = document.getElementById('mobileMenuToggle');
  if (!menu || !toggle) return;

  menu.addEventListener('show.bs.collapse', function () { toggle.textContent = 'Close'; });
  menu.addEventListener('hide.bs.collapse', function () { toggle.textContent = 'Menu'; });

  // Close the menu after tapping a link
  menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      var instance = window.bootstrap && bootstrap.Collapse.getInstance(menu);
      if (instance) instance.hide();
    });
  });
})();

/* 5. Footer year */
(function () {
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
