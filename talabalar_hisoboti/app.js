/* ============================================================
   Talabalar hisoboti — brauzer versiyasi
   Elementar programming · Loyiha 5
   struct Talaba { ism, baholar[] }, o'rtacha, eng yaxshi,
   o'chirish. Sof JavaScript, kutubxonasiz.
   ============================================================ */

(() => {
  'use strict';

  /* ---------- holat ---------- */

  let talabalar = [];   // [{ ism: "Ali", baholar: [5, 4, 5] }]
  let xatolar = 0;
  let jurnal = [];      // dastur chiqishi qatorlari

  /* ---------- DOM ---------- */

  const $ = (id) => document.getElementById(id);

  const addForm = $('addForm');
  const ismInput = $('ism');
  const soniInput = $('soni');
  const baholarEl = $('baholar');
  const delForm = $('delForm');
  const delInput = $('delInput');
  const reportBody = $('reportBody');
  const reportCount = $('reportCount');
  const msgEl = $('msg');
  const outBox = $('outBox');
  const stateBadge = $('stateBadge');
  const statTalabalar = $('statTalabalar');
  const statXatolar = $('statXatolar');
  const statEngYaxshi = $('statEngYaxshi');
  const statEngOrtacha = $('statEngOrtacha');

  /* ---------- yordamchi: son o'qish (throw bilan) ---------- */

  function sonOqi(matn, kichik, katta) {
    const s = String(matn).trim();
    if (s === '' || !/^[+-]?\d+$/.test(s)) {
      throw new Error('Son kiriting!');
    }
    const qiymat = Number(s);
    if (qiymat < kichik || qiymat > katta) {
      throw new Error(`Son ${kichik} dan ${katta} gacha bo'lishi kerak!`);
    }
    return qiymat;
  }

  /* ---------- mantiq ---------- */

  // O'rtacha ball (double, kasr)
  function ortacha(t) {
    let yig = 0;
    for (const b of t.baholar) yig += b;
    return yig / t.baholar.length;
  }

  // Kasrni har doim 2 xonada chiqarish: fixed + setprecision(2)
  function ikki(t) {
    return t.toFixed(2);
  }

  // Eng yaxshi talaba; teng bo'lsa — birinchisi
  function engYaxshi() {
    if (talabalar.length === 0) throw new Error('Ro\'yxat bo\'sh!');
    let eng = 0;
    for (let i = 1; i < talabalar.length; i++) {
      if (ortacha(talabalar[i]) > ortacha(talabalar[eng])) eng = i;
    }
    return { index: eng, talaba: talabalar[eng] };
  }

  /* ---------- chiqish yozuvlari (konsol bilan aynan) ---------- */

  function yoz(matn, tur = '') {
    jurnal.push({ matn, tur });
    chizJurnal();
  }

  function chizJurnal() {
    outBox.innerHTML = '';
    if (jurnal.length === 0) {
      const s = document.createElement('span');
      s.className = 'dim';
      s.textContent = '// natijalar shu yerda to\'planadi';
      outBox.appendChild(s);
      return;
    }
    for (const q of jurnal) {
      const div = document.createElement('div');
      if (q.tur) div.className = 'line-' + q.tur;
      div.textContent = q.matn;
      outBox.appendChild(div);
    }
    outBox.scrollTop = outBox.scrollHeight;
  }

  function xabar(matn, tur = '') {
    msgEl.textContent = matn;
    msgEl.className = 'msg' + (tur ? ' is-' + tur : '');
  }

  // Xato: throw qilingan xabarni "Xato: ..." qilib chiqarish
  function xato(matn) {
    xatolar++;
    statXatolar.textContent = String(xatolar);
    statXatolar.classList.add('is-bad');
    const toliq = 'Xato: ' + matn;
    yoz(toliq, 'bad');
    xabar(toliq, 'bad');
  }

  /* ---------- 1. Qo'shish ---------- */

  // Baholar soniga qarab maydonlarni qurish
  function baholarMaydonlari() {
    baholarEl.innerHTML = '';
    const s = soniInput.value.trim();

    if (s === '') {
      const p = document.createElement('p');
      p.className = 'grades-note';
      p.textContent = 'Avval baholar sonini kiriting.';
      baholarEl.appendChild(p);
      return;
    }

    let n;
    try {
      n = sonOqi(s, 1, 10);
    } catch (x) {
      const p = document.createElement('p');
      p.className = 'grades-note is-bad';
      p.textContent = 'Xato: ' + x.message;
      baholarEl.appendChild(p);
      return;
    }

    for (let i = 0; i < n; i++) {
      const wrap = document.createElement('div');
      wrap.className = 'grade';
      const label = document.createElement('label');
      label.htmlFor = 'baho-' + i;
      label.textContent = `${i + 1}-baho`;
      const input = document.createElement('input');
      input.id = 'baho-' + i;
      input.className = 'baho-input';
      input.type = 'text';
      input.inputMode = 'numeric';
      input.maxLength = 1;
      input.placeholder = '1–5';
      input.autocomplete = 'off';
      wrap.appendChild(label);
      wrap.appendChild(input);
      baholarEl.appendChild(wrap);
    }
  }

  function talabaQosh(ism, soniMatn, bahoMatnlar) {
    const nom = ism.trim();
    if (nom === '') throw new Error('Ism kiriting!');

    const n = sonOqi(soniMatn, 1, 10);
    const baholar = [];
    for (let i = 0; i < n; i++) {
      baholar.push(sonOqi(bahoMatnlar[i], 1, 5));
    }

    talabalar.push({ ism: nom, baholar });
    yoz('Talaba qo\'shildi.', 'ok');
    xabar('Talaba qo\'shildi.', 'ok');
  }

  addForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const inputs = Array.from(baholarEl.querySelectorAll('.baho-input'));
    const bahoMatnlar = inputs.map((el) => el.value);
    try {
      talabaQosh(ismInput.value, soniInput.value, bahoMatnlar);
      addForm.reset();
      baholarMaydonlari();
      ismInput.focus();
    } catch (x) {
      xato(x.message);
    }
    chizAll();
  });

  soniInput.addEventListener('input', baholarMaydonlari);

  addForm.addEventListener('reset', () => {
    setTimeout(() => {
      baholarMaydonlari();
      chizAll();
      xabar('Kiritish maydonlari tozalandi.');
    }, 0);
  });

  /* ---------- 2. Hisobot ---------- */

  function hisobotSatrlari() {
    if (talabalar.length === 0) return ['Ro\'yxat bo\'sh'];
    return talabalar.map((t, i) =>
      `${i + 1}. ${t.ism} - o'rtacha baho: ${ikki(ortacha(t))} (${t.baholar.length} ta baho)`
    );
  }

  function hisobotChiqar() {
    if (talabalar.length === 0) {
      yoz('Ro\'yxat bo\'sh');
      xabar('Ro\'yxat bo\'sh');
      return;
    }
    for (const satr of hisobotSatrlari()) yoz(satr);
    xabar('Hisobot chiqarildi.');
  }

  /* ---------- 3. Eng yaxshi talaba ---------- */

  function engYaxshiChiqar() {
    try {
      const { talaba } = engYaxshi();
      const satr = `Eng yaxshi talaba: ${talaba.ism} (${ikki(ortacha(talaba))})`;
      yoz(satr, 'ok');
      xabar(satr, 'ok');
    } catch (x) {
      xato(x.message);
    }
  }

  /* ---------- 4. O'chirish ---------- */

  delForm.addEventListener('submit', (event) => {
    event.preventDefault();
    try {
      // Son bo'lmasa — "Son kiriting!", ro'yxat bo'sh bo'lsa — "Ro'yxat bo'sh!"
      if (talabalar.length === 0) throw new Error('Ro\'yxat bo\'sh!');
      const s = delInput.value.trim();
      if (s === '' || !/^[+-]?\d+$/.test(s)) {
        throw new Error('Son kiriting!');
      }
      const raqam = Number(s);
      if (raqam < 1 || raqam > talabalar.length) {
        throw new Error('Bunday raqam yo\'q!');
      }
      talabalar.splice(raqam - 1, 1);
      yoz('O\'chirildi.', 'ok');
      xabar('O\'chirildi.', 'ok');
      delInput.value = '';
    } catch (x) {
      xato(x.message);
    }
    chizAll();
  });

  /* ---------- 5. Ko'rinishni chizish ---------- */

  function chizHisobot() {
    reportCount.textContent = `${talabalar.length} talaba`;
    reportBody.innerHTML = '';

    if (talabalar.length === 0) {
      const p = document.createElement('p');
      p.className = 'empty';
      p.textContent = 'Ro\'yxat bo\'sh';
      reportBody.appendChild(p);
      return;
    }

    // jadval
    const table = document.createElement('table');
    table.className = 'report-table';
    table.innerHTML = `
      <thead>
        <tr>
          <th class="col-no">#</th>
          <th>Talaba</th>
          <th>Baholar</th>
          <th class="col-avg">O'rtacha</th>
        </tr>
      </thead>`;
    const tbody = document.createElement('tbody');
    talabalar.forEach((t, i) => {
      const tr = document.createElement('tr');
      const baholar = t.baholar
        .map((b) => `<span class="grade-chip">${b}</span>`)
        .join('');
      tr.innerHTML = `
        <td class="col-no">${i + 1}</td>
        <td class="col-ism">${escapeHtml(t.ism)}</td>
        <td class="col-baholar">${baholar} <small>(ta ${t.baholar.length})</small></td>
        <td class="col-avg"><strong>${ikki(ortacha(t))}</strong></td>`;
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    reportBody.appendChild(table);

    // ustunli diagramma
    const chart = document.createElement('div');
    chart.className = 'chart';
    for (const t of talabalar) {
      const o = ortacha(t);
      const col = document.createElement('div');
      col.className = 'bar-col';
      col.innerHTML = `
        <span class="bar-val">${ikki(o)}</span>
        <div class="bar-track">
          <div class="bar-fill" style="height:${Math.round((o / 5) * 100)}%"></div>
        </div>
        <span class="bar-name">${escapeHtml(t.ism)}</span>`;
      chart.appendChild(col);
    }
    reportBody.appendChild(chart);

    // konsol satrlari
    const pre = document.createElement('div');
    pre.className = 'report-lines';
    pre.innerHTML = hisobotSatrlari()
      .map((s) => `<div>${escapeHtml(s)}</div>`)
      .join('');
    reportBody.appendChild(pre);
  }

  function chizHolat() {
    statTalabalar.textContent = String(talabalar.length);
    statXatolar.textContent = String(xatolar);

    if (talabalar.length === 0) {
      stateBadge.textContent = 'Ro\'yxat bo\'sh';
      stateBadge.className = 'badge';
      statEngYaxshi.textContent = '—';
      statEngOrtacha.textContent = '—';
    } else {
      const eng = engYaxshi().talaba;
      stateBadge.textContent = `${talabalar.length} talaba`;
      stateBadge.className = 'badge ok';
      statEngYaxshi.textContent = eng.ism;
      statEngOrtacha.textContent = ikki(ortacha(eng));
    }
  }

  function chizAll() {
    chizHisobot();
    chizHolat();
  }

  function escapeHtml(s) {
    return String(s)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
  }

  /* ---------- 6. Menyu ---------- */

  document.querySelectorAll('.menu-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const amal = btn.dataset.amal;
      if (amal === '1') {
        ismInput.focus();
        ismInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        xabar('1 — Qo\'shish: ism, baholar soni va baholarni kiriting.');
      } else if (amal === '2') {
        hisobotChiqar();
      } else if (amal === '3') {
        engYaxshiChiqar();
      } else if (amal === '4') {
        delInput.focus();
        delInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        xabar('4 — O\'chirish: talaba raqamini kiriting.');
      } else if (amal === '0') {
        talabalar = [];
        xatolar = 0;
        jurnal = [];
        addForm.reset();
        delInput.value = '';
        baholarMaydonlari();
        statXatolar.classList.remove('is-bad');
        chizAll();
        chizJurnal();
        xabar('Ro\'yxat tozalandi. Ro\'yxat bo\'sh');
      }
    });
  });

  /* ---------- 7. Ishga tushirish ---------- */

  baholarMaydonlari();
  chizJurnal();
  chizAll();
})();
