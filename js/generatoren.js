// Kategorie-Filter auf /create/ (P1-04). Ohne JavaScript sind alle Karten zu sehen und der Filter bleibt versteckt.
(function () {
  var filter = document.querySelector('.filter');
  var karten = document.querySelectorAll('#generatoren .karte');
  if (!filter || !karten.length) return;
  filter.hidden = false;
  filter.addEventListener('click', function (e) {
    var knopf = e.target.closest('button');
    if (!knopf) return;
    var k = knopf.getAttribute('data-kategorie');
    filter.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b === knopf)); });
    karten.forEach(function (karte) {
      karte.hidden = Boolean(k) && karte.getAttribute('data-kategorien').split(' ').indexOf(k) < 0;
    });
  });
})();
