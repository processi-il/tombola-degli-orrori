// Logica comune dei 4 tabelloni: 90 numeri in 6 tabelle da 15 (3 righe x 5 colonne).
// Il clic su un numero lo segna come estratto (di nuovo per annullare). Lo stato resta salvato nel browser.
(function () {
  const chiave = 'tombola-orrori-' + (document.body.dataset.tema || 'base');
  const griglia = document.getElementById('griglia');
  const elUltimo = document.getElementById('ultimo');
  const elConto = document.getElementById('conteggio');
  const elStorico = document.getElementById('storico');

  let estratti = [];
  try { estratti = JSON.parse(localStorage.getItem(chiave)) || []; } catch (e) { estratti = []; }

  const celle = {};
  for (let t = 0; t < 6; t++) {
    const tab = document.createElement('div');
    tab.className = 'tabella';
    for (let i = 1; i <= 15; i++) {
      const n = t * 15 + i;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'cella';
      b.dataset.n = n;
      b.setAttribute('aria-pressed', 'false');
      b.innerHTML = '<span class="num">' + n + '</span>';
      b.addEventListener('click', () => alterna(n));
      tab.appendChild(b);
      celle[n] = b;
    }
    griglia.appendChild(tab);
  }

  function salva() { try { localStorage.setItem(chiave, JSON.stringify(estratti)); } catch (e) {} }

  function alterna(n) {
    const i = estratti.indexOf(n);
    if (i >= 0) estratti.splice(i, 1); else estratti.push(n);
    salva();
    disegna(n);
  }

  function disegna(cambiato) {
    for (let n = 1; n <= 90; n++) {
      const e = estratti.includes(n);
      celle[n].classList.toggle('estratto', e);
      celle[n].setAttribute('aria-pressed', e ? 'true' : 'false');
      celle[n].classList.toggle('ultima', e && n === estratti[estratti.length - 1]);
    }
    const ultimo = estratti[estratti.length - 1];
    elUltimo.textContent = ultimo === undefined ? '—' : ultimo;
    elUltimo.classList.remove('colpo');
    if (cambiato && estratti.includes(cambiato)) { void elUltimo.offsetWidth; elUltimo.classList.add('colpo'); }
    elConto.textContent = estratti.length + ' / 90';
    elStorico.innerHTML = '';
    estratti.slice(-6, -1).reverse().forEach(n => {
      const s = document.createElement('span');
      s.textContent = n;
      elStorico.appendChild(s);
    });
  }

  document.getElementById('azzera').addEventListener('click', () => {
    if (estratti.length && confirm('Azzerare il tabellone? Tutti i numeri estratti verranno cancellati.')) {
      estratti = []; salva(); disegna();
    }
  });
  document.getElementById('schermo').addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen();
  });

  disegna();
})();
