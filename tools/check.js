// Деректерді тексеру: node tools/check.js
const fs = require("fs"), path = require("path"), root = path.join(__dirname, "..");
global.window = {};
for (const f of ["events", "ru"]) (0, eval)(fs.readFileSync(path.join(root, "data", f + ".js"), "utf8"));
const D = window.ALMATY_DATA, R = window.ALMATY_RU, err = [], seen = new Set();
const day = s => /^\d{4}-\d\d-\d\d$/.test(s) && !isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0, 10) === s;
const bad = (id, m) => err.push(id + ": " + m);
for (const e of [...D.events, ...D.plans]) {
  const id = e.id || "?", r = R.e[id];
  if (seen.has(id)) bad(id, "id қайталанған"); seen.add(id);
  for (const k of ["t", "c", "g", "v", "desc"]) if (!e[k]) bad(id, k + " жоқ");
  if (!["culture", "sport", "youth"].includes(e.c)) bad(id, "бағыты қате");
  if (!D.venues[e.v]) bad(id, "орны табылмады: " + e.v);
  if (!e.src || !e.src.length || e.src.some(s => !s[0] || !/^https:\/\//.test(s[1]))) bad(id, "дереккөз сілтемесі жоқ немесе қате");
  if (!r || !r.desc || !r.t && /[а-яәіңғүұқөһ]/i.test(e.t)) bad(id, "орысша аудармасы жоқ");
  for (const k of ["note", "sh", "pt"]) if (/[а-яәіңғүұқөһ]/i.test(e[k] || "") && r && !r[k]) bad(id, "орысша " + k + " жоқ");
  if (e.st) continue;
  if (!e.s && !e.r && !e.on) bad(id, "күні жоқ");
  for (const [d, t] of Object.entries(e.s || {})) if (!day(d) || !t.length || t.some(x => !/^([01]\d|2[0-3]):[0-5]\d$/.test(x))) bad(id, "күні не уақыты қате: " + d);
  for (const [a, b] of [e.r, e.on && [e.on.from, e.on.to]].filter(Boolean)) if (!day(a) || !day(b) || a > b) bad(id, "аралығы қате");
}
for (const v in D.venues) if (!R.v[v]) bad(v, "орнының орысша атауы жоқ");
if (/ё/i.test(JSON.stringify(R))) bad("ru.js", "«ё» әрпі бар");
if (/—/.test(JSON.stringify([D, R]))) bad("деректер", "ұзын сызықша бар");
console.log(err.length ? err.join("\n") : `Дұрыс: ${D.events.length} іс-шара, ${D.plans.length} жоспар, ${D.sources.length} дереккөз, жаңартылған ${D.updated}`);
process.exit(err.length ? 1 : 0);
