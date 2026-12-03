(function () {
  'use strict';

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* smooth scrolling only after the page has settled, so a refresh on a
     #hash lands where it should instead of gliding there */
  var root = document.documentElement;
  ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(function (type) {
    window.addEventListener(type, function () {
      root.classList.remove('is-booting');
    }, { once: true, passive: true });
  });

  /* ---- nav: mark the section in view ---- */
  var sectionLinks = [];
  Array.prototype.forEach.call(document.querySelectorAll('.nav-links a[href^="#"]'), function (a) {
    var section = document.querySelector(a.getAttribute('href'));
    if (section) sectionLinks.push({ link: a, el: section });
  });

  var ticking = false;

  function markActive() {
    if (!sectionLinks.length) return;
    var probe = window.scrollY + window.innerHeight * 0.3;
    var current = null;
    sectionLinks.forEach(function (s) {
      if (s.el.offsetTop <= probe) current = s;
    });
    sectionLinks.forEach(function (s) {
      s.link.classList.toggle('is-active', s === current);
    });
  }

  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      markActive();
      ticking = false;
    });
  }, { passive: true });

  markActive();
})();
