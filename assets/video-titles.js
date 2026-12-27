/* Videotitel auf Handy & Tablet: fahren beim Scrollen hinter dem Thumbnail hervor (Styles in style.css) */
(function () {
  var grid = document.querySelector('.video-grid');
  var mq = window.matchMedia('(max-width: 768px), (hover: none)');
  if (!grid || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var items = [].slice.call(grid.querySelectorAll('.video-item')), queued = false;
  function update() {
    queued = false;
    grid.classList.toggle('titles-scroll', mq.matches);
    if (!mq.matches) return;
    var vh = window.innerHeight, from = vh * 0.92, to = vh * 0.68;
    items.map(function (el) { return el.querySelector('img').getBoundingClientRect().bottom; })
      .forEach(function (bottom, i) {
        var p = Math.min(1, Math.max(0, (from - bottom) / (from - to)));
        items[i].style.setProperty('--p', (p * p * (3 - 2 * p)).toFixed(3));
      });
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  window.addEventListener('load', queue);
  update();
})();
