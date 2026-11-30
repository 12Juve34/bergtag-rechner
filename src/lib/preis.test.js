import { test } from 'node:test';
import assert from 'node:assert/strict';
import { standard, pruefeEingaben, berechnePreis } from './preis.js';
import { beispielGebiete } from './server/katalog.js';
const g = beispielGebiete[0];
const basis = { ...standard, datum: '2026-12-12' };
function validiere(werte) {
  const f = new FormData();
  for (const [k, v] of Object.entries(werte)) f.set(k, String(v));
  return pruefeEingaben(f, beispielGebiete);
}
test('Mockup: 130, Online-Tipp 118, eigene Ausrüstung 83', () => {
  assert.equal(berechnePreis(basis, g).total, 130);
  assert.equal(berechnePreis({ ...basis, online: 'ja' }, g).total, 118);
  assert.equal(
    berechnePreis({ ...basis, online: 'ja', ausruestung: 'eigene' }, g).total,
    83,
  );
});
test('Halbtax und GA betreffen die Anreise, nicht Skipass oder Essen', () => {
  const h = berechnePreis({ ...basis, abo: 'halbtax' }, g),
    ga = berechnePreis({ ...basis, abo: 'ga' }, g);
  assert.equal(h.zug, 12.5);
  assert.equal(h.total, 117.5);
  assert.equal(ga.zug, 0);
  assert.equal(ga.total, 105);
  assert.equal(ga.ticket, 60);
});
test('Auto: Hin- und Rückfahrt plus Parkplatz auf Personen aufgeteilt', () => {
  const p = berechnePreis(
    { ...basis, auto: 'ja', verkehr: 'auto', personen: '4' },
    g,
  );
  assert.equal(p.auto, 39.5);
  assert.equal(p.total, 144.5);
  assert.equal(
    berechnePreis({ ...basis, auto: 'ja', verkehr: 'auto', personen: '1' }, g)
      .auto,
    158,
  );
  assert.equal(berechnePreis(basis, g).auto, null);
});
test('Wandern enthält Bergbahn und keine Skimiete oder Skirabatte', () => {
  const p = berechnePreis({ ...basis, aktivitaet: 'wandern', online: 'ja' }, g);
  assert.equal(p.ticket, 32);
  assert.equal(p.miete, 0);
  assert.equal(p.total, 67);
});
test('Eingaben werden strikt validiert, auch ausserhalb des Browsers', () => {
  assert.deepEqual(validiere(basis).fehler, {});
  for (const personen of ['0', '6', '2.5', 'NaN', 'Infinity', ''])
    assert.ok(validiere({ ...basis, personen }).fehler.personen);
  for (const datum of [
    '2026-02-30',
    '2026-13-01',
    '',
    'not-a-date',
    '2031-01-01',
  ])
    assert.ok(validiere({ ...basis, datum }).fehler.datum);
  assert.ok(validiere({ ...basis, ziel: 'fremd' }).fehler.ziel);
  assert.ok(validiere({ ...basis, abo: 'gratis' }).fehler.abo);
  assert.ok(
    validiere({ ...basis, verkehr: 'auto', auto: 'nein' }).fehler.verkehr,
  );
});
test('Alle Gebiete, Aktivitäten, Abos und Personen: endliche Kosten und korrekte Summe', () => {
  for (const gebiet of beispielGebiete)
    for (const aktivitaet of ['ski', 'wandern'])
      for (const abo of ['keins', 'halbtax', 'ga'])
        for (const personen of ['1', '4', '5']) {
          const p = berechnePreis(
            {
              ...basis,
              aktivitaet,
              abo,
              personen,
              auto: 'ja',
              verkehr: 'auto',
            },
            gebiet,
          );
          assert.ok(Number.isFinite(p.total) && p.total >= 0);
          assert.ok(
            Math.abs(p.total - (p.anreise + p.ticket + p.miete + p.essen)) <
              0.001,
          );
        }
});
