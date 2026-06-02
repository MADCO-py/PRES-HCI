/* ============================================================
   SLIDES.JS — HCI Uber Eats Presentation
   ============================================================ */

(function () {
  'use strict';

  // Lucide needs to run AFTER all elements exist
  // We call it immediately since script is at bottom of body
  if (window.lucide) {
    lucide.createIcons();
  }

  var slides  = Array.from(document.querySelectorAll('.slide'));
  var total   = slides.length;
  var current = 0;

  // Build dot indicators
  var dotsContainer = document.getElementById('dots');
  slides.forEach(function (_, i) {
    var d = document.createElement('div');
    d.className = 'dot' + (i === 0 ? ' on' : '');
    d.addEventListener('click', function () { goTo(i); });
    dotsContainer.appendChild(d);
  });

  function updateUI() {
    var counter = document.getElementById('slide-counter');
    if (counter) counter.textContent = (current + 1) + ' / ' + total;
    document.querySelectorAll('.dot').forEach(function (d, i) {
      d.classList.toggle('on', i === current);
    });
  }

  function goTo(n) {
    if (n === current || n < 0 || n >= total) return;

    var prevSlide = slides[current];
    var nextSlide = slides[n];

    prevSlide.classList.remove('active');
    prevSlide.classList.add('exit');
    nextSlide.classList.add('active');

    setTimeout(function () {
      prevSlide.classList.remove('exit');
    }, 500);

    current = n;
    updateUI();

    // GSR bars on slide 4
    if (n === 4) {
      var fills = document.querySelectorAll('.bar-fill');
      fills.forEach(function (b) { b.style.width = '0'; });
      setTimeout(function () {
        fills.forEach(function (b) { b.style.width = (b.dataset.val || '0') + '%'; });
      }, 80);
    }

    // Gauge on slide 3
    if (n === 3) {
      var fill   = document.getElementById('gaugeFill');
      var needle = document.getElementById('gaugeNeedle');
      if (fill)   fill.style.strokeDashoffset = '251';
      if (needle) needle.style.transform = 'rotate(-130deg)';
      setTimeout(function () {
        if (fill)   fill.style.strokeDashoffset = '45';
        if (needle) needle.style.transform = 'rotate(46deg)';
      }, 80);
    }
  }

  document.getElementById('nextBtn').addEventListener('click', function () { goTo(current + 1); });
  document.getElementById('prevBtn').addEventListener('click', function () { goTo(current - 1); });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') { e.preventDefault(); goTo(current + 1); }
    if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')                    { e.preventDefault(); goTo(current - 1); }
  });

  var touchStartX = 0;
  document.addEventListener('touchstart', function (e) { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
  document.addEventListener('touchend',   function (e) {
    var dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) goTo(current + (dx < 0 ? 1 : -1));
  });

  updateUI();

})();
