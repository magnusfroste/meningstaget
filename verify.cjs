#!/usr/bin/env node
/* verify.cjs – kontrollerar Meningstågets data, röst och innehåll. Kör: node verify.cjs */
const fs = require("fs");
const path = require("path");
let fel = 0, n = 0;
function ok(namn, villkor, extra) {
  n++;
  if (!villkor) { fel++; console.log("FEL:", namn, extra === undefined ? "" : extra); }
}

global.window = {};
require("./public/data.js");
const D = window.MEN;
const S = D.UPPGIFTER;

ok("15 uppgifter", S.length === 15, S.length);
for (const niv of [1, 2, 3]) {
  ok("nivå " + niv + " har 5 uppgifter", S.filter(u => u.niva === niv).length === 5);
}
ok("unika svenska meningar", new Set(S.map(u => u.sv)).size === 15);
ok("unika engelska meningar", new Set(S.map(u => u.ord.join(" "))).size === 15);

S.forEach(u => {
  const mening = u.ord.join(" ");
  ok("första ordet är versalt: " + mening, /^[A-Z]/.test(u.ord[0]));
  ok("inga dubbla mellanslag: " + mening, !/\s{2}/.test(mening));
  ok("inga skiljetecken i vagnarna: " + mening, u.ord.every(o => !/[.,!?]/.test(o)));
  ok("förklaringen börjar med meningen: " + mening, u.forklaring.startsWith(mening));
  ok("förklaringen är längre än meningen: " + mening, u.forklaring.length > mening.length + 10);
  ok("inga upprepade ord i samma mening: " + mening,
    new Set(u.ord.map(o => o.toLowerCase())).size === u.ord.length);
  ok("minst tre ord: " + mening, u.ord.length >= 3);
});

/* nivåernas svårighetsgrad: fler ord högre upp */
const medel = niv => S.filter(u => u.niva === niv).reduce((a, u) => a + u.ord.length, 0) / 5;
ok("nivå 2 längre än nivå 1", medel(2) > medel(1), medel(1) + " / " + medel(2));
ok("nivå 3 längre än nivå 2", medel(3) > medel(2), medel(2) + " / " + medel(3));

/* innehållskontroll: kända engelska former */
const FASTA = {
  "Hon bor i Stockholm.": "She lives in Stockholm",
  "Han äter frukost.": "He eats breakfast",
  "De läser böcker.": "They read books",
  "Gillar du glass?": "Do you like ice cream",
  "Jag tycker inte om fisk.": "I do not like fish",
  "Var bor du?": "Where do you live",
  "Vad heter du?": "What is your name",
  "Har du en hund?": "Do you have a dog",
  "Hon spelar fotboll på måndagar.": "She plays football on Mondays",
  "Vi åker till skolan med buss.": "We go to school by bus",
  "Han läser en bok i sängen.": "He reads a book in bed",
  "De ska åka till London i sommar.": "They will go to London this summer",
  "Jag brukar äta frukost klockan sju.": "I usually eat breakfast at seven",
  "Jag gillar äpplen.": "I like apples",
  "Vi spelar fotboll.": "We play football"
};
Object.keys(FASTA).forEach(sv => {
  const u = S.find(x => x.sv === sv);
  ok("finns: " + sv, !!u);
  if (u) ok("rätt engelska: " + sv, u.ord.join(" ") === FASTA[sv], u.ord.join(" "));
});

/* rösten: varje replik appen säger har en mp3 */
global.window = {};
require("./public/ljud/lines.js");
const ROST = window.__ROST;
const repliker = [];
D.NIVAER.forEach(x => repliker.push(x.intro));
S.forEach(u => { repliker.push(u.sv); repliker.push(u.forklaring); });
D.FEL.forEach(x => repliker.push(x));
repliker.push(D.NIVA_KLAR, D.ALLA_KLARA);
const unika = [...new Set(repliker)];
ok("rösten har alla " + unika.length + " repliker", unika.every(t => ROST[t]), unika.filter(t => !ROST[t]));
ok("inga döda röstnycklar", Object.keys(ROST).length === unika.length, Object.keys(ROST).length);
Object.keys(ROST).forEach(t => {
  const f = path.join(__dirname, "public", "ljud", ROST[t] + ".mp3");
  ok("mp3 finns: " + t.slice(0, 24), fs.existsSync(f) && fs.statSync(f).size > 400);
});

/* koden */
const app = fs.readFileSync(path.join(__dirname, "public", "app.js"), "utf8");
const html = fs.readFileSync(path.join(__dirname, "public", "index.html"), "utf8");
ok("ingen talsyntes i app.js", !/speechSynthesis|SpeechSynthesisUtterance/.test(app));
ok("ingen talsyntes i index.html", !/speechSynthesis/.test(html));
ok("appen talar bara via __rost", /window\.__rost\(text\)/.test(app));
ok("kodsnutten finns", /www\.skolappar\.org\/kotten\.js/.test(html));
ok("manifest finns", /site\.webmanifest/.test(html));
ok("lang=sv", /<html lang="sv">/.test(html));
ok("kotten-meta finns", /skolappar:kotten/.test(html));
ok("scriptordning: data, lines, rosten, app", (() => {
  const a = html.indexOf("data.js"), b = html.indexOf("ljud/lines.js"),
    c = html.indexOf("ljud/rosten.js"), d = html.indexOf("app.js");
  return a > -1 && a < b && b < c && c < d;
})());
ok("inga länkar ut", !/<a\s+href="https?:\/\/(?!www\.skolappar\.org\/)/.test(html));
ok("Lgr22-citatet ordagrant", html.includes("Språkliga företeelser, däribland uttal, ord, artighetsfraser, tilltalsord och andra fasta språkliga uttryck, samt grammatiska strukturer och stavning i elevernas egen produktion och interaktion."));
ok("prefers-reduced-motion", /prefers-reduced-motion/.test(fs.readFileSync(path.join(__dirname, "public", "styles.css"), "utf8")));
["icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "favicon-48.png", "favicon.svg", "kort.png"].forEach(f => {
  ok("fil finns: " + f, fs.existsSync(path.join(__dirname, "public", f)));
});

console.log(n + " kontroller, " + fel + " fel");
process.exit(fel ? 1 : 0);
