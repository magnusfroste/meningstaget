/* Meningståget – bygg engelska meningar.
   Engelska åk 4–6: språkliga företeelser, ordföljd (EN.4-6.3.4, EN.4-6.2.8). */
(function () {
  "use strict";

  var D = window.MEN;
  var S = {
    lage: "start",      // start | spela | nivaklar | slut
    niva: 1,
    i: 0,
    stjarnor: 0,
    nivaStjarnor: 0,
    ljud: true,
    uppgift: null,
    byggt: [],          // ord som lagts på tåget
    kvar: [],           // ord kvar i lådan (blandade)
    fel: 0,
    last: 0
  };

  var els = {};
  ["startskarm", "spela", "hudniva", "hudupg", "hudstjarnor", "fragrad", "tag", "ladan", "svar",
   "nivaklar", "niva-titel", "niva-stjarnor", "niva-vidare", "niva-kott",
   "slutskarm", "slut-stjarnor", "spela-igen", "slut-kott", "ljudknapp", "hjalpknapp", "nastarad", "nasta"].forEach(function (id) {
    els[id] = document.getElementById(id);
  });

  /* ---------- rösten: bara mp3, aldrig talsyntes ---------- */
  function sag(text) {
    if (!S.ljud || !text) return;
    if (!window.__rost(text)) console.warn("saknar mp3:", text);
  }
  function event(namn, varde) {
    if (window.skolappar && window.skolappar.event) {
      try { window.skolappar.event(namn, varde); } catch (e) { /* kodsnutten saknas lokalt */ }
    }
  }

  /* ---------- Kotten ---------- */
  function kottSVG(humor) {
    humor = humor || "glad";
    var mun = humor === "tänker" ? "M40 70 L60 70"
      : humor === "förvånad" ? "M50 70 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0"
      : humor === "firar" ? "M34 64 C42 80 58 80 66 64"
      : "M38 66 C44 74 56 74 62 66";
    var ogon = humor === "firar"
      ? '<path d="M33 46 Q38 41 43 46" fill="none" stroke="#6b4423" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M57 46 Q62 41 67 46" fill="none" stroke="#6b4423" stroke-width="3" stroke-linecap="round"/>'
      : '<circle cx="38" cy="46" r="7" fill="#fff" stroke="#6b4423" stroke-width="2"/>' +
        '<circle cx="62" cy="46" r="7" fill="#fff" stroke="#6b4423" stroke-width="2"/>' +
        '<circle cx="' + (humor === "tänker" ? 40 : 38) + '" cy="47" r="3" fill="#2b2b2b"/>' +
        '<circle cx="' + (humor === "tänker" ? 64 : 62) + '" cy="47" r="3" fill="#2b2b2b"/>';
    return '<svg viewBox="0 0 100 104" role="img" aria-label="Kotten">' +
      '<path d="M50 8 C20 8 8 30 8 58 C8 86 24 96 50 96 C76 96 92 86 92 58 C92 30 80 8 50 8 Z" fill="#a97142" stroke="#6b4423" stroke-width="3"/>' +
      '<path d="M28 34 L50 12 L72 34 Z" fill="#5b8c4a" stroke="#3e6134" stroke-width="2"/>' +
      ogon +
      '<path d="' + mun + '" fill="none" stroke="#6b4423" stroke-width="3" stroke-linecap="round"/>' +
      '</svg>';
  }

  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function uppgifterFor(n) {
    return D.UPPGIFTER.filter(function (u) { return u.niva === n; });
  }

  /* ---------- spela ---------- */
  function startaNiva(n) {
    S.niva = n; S.i = 0; S.nivaStjarnor = 0; S.lage = "spela";
    els.startskarm.hidden = true;
    els.nivaklar.hidden = true;
    els.slutskarm.hidden = true;
    els.spela.hidden = false;
    els.hudniva.textContent = "Nivå " + n;
    visaUppgift();
  }

  function visaUppgift() {
    var lista = uppgifterFor(S.niva);
    var u = lista[S.i];
    S.uppgift = u;
    S.byggt = [];
    S.kvar = shuffle(u.ord);
    S.fel = 0;
    els.fragrad.textContent = u.sv;
    els.svar.hidden = true;
    els.svar.textContent = "";
    els.svar.className = "svar";
    els.nastarad.hidden = true;
    els.hudupg.textContent = (S.i + 1) + "/" + lista.length;
    els.hudstjarnor.textContent = S.stjarnor + " ★";
    ritaTag();
    ritaLada();
    sag(u.sv);
    event("round_start", S.i + 1);
  }

  function ritaTag() {
    var h = '<span class="lok" aria-hidden="true">🚂</span>';
    if (!S.byggt.length) h += '<span class="tom">Tryck på orden i rätt ordning</span>';
    S.byggt.forEach(function (o) {
      h += '<span class="vagn ny">' + o + '</span>';
    });
    els.tag.innerHTML = h;
  }

  function ritaLada() {
    els.ladan.innerHTML = "";
    S.kvar.forEach(function (o, idx) {
      var b = document.createElement("button");
      b.className = "ordknapp";
      b.type = "button";
      b.textContent = o;
      b.setAttribute("aria-label", "Ordet " + o);
      b.addEventListener("click", function () { valj(idx); });
      els.ladan.appendChild(b);
    });
  }

  function valj(idx) {
    if (S.lage !== "spela" || !S.uppgift) return;
    var o = S.kvar[idx];
    if (o === undefined) return;
    var ratt = S.uppgift.ord[S.byggt.length];

    if (o !== ratt) {
      S.fel++;
      var knapp = els.ladan.children[idx];
      if (knapp) {
        knapp.classList.remove("skaka");
        void knapp.offsetWidth;
        knapp.classList.add("skaka");
      }
      sag(D.FEL[Math.min(S.fel - 1, D.FEL.length - 1)]);
      els.svar.hidden = false;
      els.svar.className = "svar fel";
      els.svar.textContent = D.FEL[Math.min(S.fel - 1, D.FEL.length - 1)];
      if (S.fel >= 2) pulsaRatt();
      return;
    }

    S.kvar.splice(idx, 1);
    S.byggt.push(o);
    ritaTag();
    ritaLada();
    if (S.byggt.length === S.uppgift.ord.length) klarUppgift();
    else if (S.fel >= 2) pulsaRatt();
  }

  function pulsaRatt() {
    var ratt = S.uppgift.ord[S.byggt.length];
    Array.prototype.forEach.call(els.ladan.children, function (b) {
      if (b.textContent === ratt) b.classList.add("puls");
    });
  }

  function klarUppgift() {
    var forstaForsok = S.fel === 0;
    if (forstaForsok) { S.stjarnor++; S.nivaStjarnor++; }
    els.hudstjarnor.textContent = S.stjarnor + " ★";
    els.svar.hidden = false;
    els.svar.className = "svar";
    els.svar.textContent = S.uppgift.forklaring;
    sag(S.uppgift.forklaring);
    event("round_done", Math.round((S.i + 1) / uppgifterFor(S.niva).length * 100));
    S.lage = "vila";
    visaNasta();
  }

  /* Nästa: rösten får läsa klart förklaringen tills eleven trycker. Ingen klocka går vidare. */
  function visaNasta() {
    els.nastarad.hidden = false;
    els.nasta.scrollIntoView({ block: "nearest" });
  }

  function nasta() {
    if (S.lage !== "vila") return;
    els.nastarad.hidden = true;
    S.lage = "spela";
    S.i++;
    if (S.i >= uppgifterFor(S.niva).length) nivaKlar();
    else visaUppgift();
  }

  function nivaKlar() {
    S.lage = "nivaklar";
    els["niva-kott"].innerHTML = kottSVG("firar");
    els["niva-titel"].textContent = S.niva === 3 ? D.ALLA_KLARA : D.NIVA_KLAR;
    els["niva-stjarnor"].textContent = S.nivaStjarnor + " av 5 stjärnor";
    els["niva-vidare"].textContent = S.niva === 3 ? "Se resultatet" : "Nästa nivå";
    els.nivaklar.hidden = false;
    event("level", S.niva);
    sag(S.niva === 3 ? D.ALLA_KLARA : D.NIVA_KLAR);
  }

  function slut() {
    S.lage = "slut";
    els.nivaklar.hidden = true;
    els.spela.hidden = true;
    els["slut-kott"].innerHTML = kottSVG("firar");
    els["slut-stjarnor"].textContent = "★ " + S.stjarnor + " av 15";
    els.slutskarm.hidden = false;
  }

  /* ---------- start ---------- */
  function starta() {
    S.stjarnor = 0;
    els.startskarm.hidden = true;
    els.slutskarm.hidden = true;
    startaNiva(1);
    sag(D.NIVAER[0].intro);
  }

  document.querySelector("#startskarm .play").addEventListener("click", function () {
    event("round_start", 1);
    starta();
  });
  els.nasta.addEventListener("click", nasta);
  els["niva-vidare"].addEventListener("click", function () {
    if (S.niva >= 3) { slut(); return; }
    startaNiva(S.niva + 1);
    sag(D.NIVAER[S.niva - 1].intro);
  });
  els["spela-igen"].addEventListener("click", function () {
    S.stjarnor = 0;
    els.slutskarm.hidden = true;
    startaNiva(1);
  });
  els.hjalpknapp.addEventListener("click", function () {
    if (S.uppgift && S.lage === "spela") { sag(S.uppgift.sv); event("hint"); }
  });
  els.ljudknapp.addEventListener("click", function () {
    S.ljud = !S.ljud;
    els.ljudknapp.textContent = S.ljud ? "🔊" : "🔇";
    els.ljudknapp.setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Sätt på ljud");
    if (!S.ljud) { if (window.__rostStopp) window.__rostStopp(); event("sound_off"); }
  });

  els.start_kott = document.getElementById("start-kott");
  els.start_kott.innerHTML = kottSVG("glad");

  window.__game = {
    S: S,
    startaNiva: startaNiva,
    valj: valj,
    uppgifterFor: uppgifterFor,
    klarUppgift: klarUppgift,
    sag: sag
  };
})();
