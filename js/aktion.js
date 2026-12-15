// Befristete Aktions-Hinweise (z. B. Aktionscode von Amazon). Der Kasten steht mit „hidden“ im HTML
// und wird nur gezeigt, solange die Endzeit in data-aktion-bis noch nicht erreicht ist.
// Ohne JavaScript bleibt er verborgen, damit nie ein abgelaufener Code sichtbar ist. Speichert nichts.
document.querySelectorAll('[data-aktion-bis]').forEach((kasten) => {
  const ende = Date.parse(kasten.dataset.aktionBis);
  if (!Number.isFinite(ende)) return;
  const rest = ende - Date.now();
  if (rest <= 0) { kasten.remove(); return; }
  kasten.hidden = false;
  if (rest < 2147483647) setTimeout(() => kasten.remove(), rest);
});
