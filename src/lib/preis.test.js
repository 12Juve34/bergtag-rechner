import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  standard,
  pruefeEingaben,
  berechnePreis,
  tarifgruppe,
  tarifVorschau,
} from './preis.js';
import { beispielGebiete } from './server/katalog.js';

const basis = { ...standard, datum: '2026-12-12', alter: '18' };
const flumserberg = beispielGebiete[0];
function validiere(werte) {
  return pruefeEingaben(new Map(Object.entries(werte)), beispielGebiete);
}
test('Altersgrenzen und Nachweise gelten je Anbieter', () => {
  assert.equal(tarifgruppe('flumserberg', 19), 'jugend');
  assert.equal(tarifgruppe('flumserberg', 20), 'erwachsen');
  assert.equal(tarifgruppe('flumserberg', 24), 'erwachsen');
  assert.equal(tarifgruppe('hoch-ybrig', 24, 'ja'), 'lernend');
  assert.equal(tarifgruppe('hoch-ybrig', 24, 'nein'), 'erwachsen');
  assert.equal(tarifgruppe('hoch-ybrig', 25, 'ja'), 'erwachsen');
  assert.equal(tarifgruppe('hoch-ybrig', 60), 'senior');
  assert.equal(tarifgruppe('laax', 18), 'erwachsen');
  assert.equal(tarifgruppe('arosa', 26), 'jungErwachsen');
  assert.equal(tarifgruppe('arosa', 27), 'erwachsen');
  // Das Ergebnis nennt die verwendete Tarifgruppe.
  assert.equal(
    berechnePreis({ ...basis, alter: '19' }, flumserberg).tarifgruppe,
    'jugend',
  );
  assert.equal(
    berechnePreis({ ...basis, alter: '20' }, flumserberg).tarifgruppe,
    'erwachsen',
  );
});
test('Flumserberg berücksichtigt Alter, Wochenende und Feiertage', () => {
  const preis = (datum, alter) =>
    tarifVorschau({ ...basis, datum, alter }, flumserberg).ticket;
  assert.equal(preis('2026-12-11', '19'), 57.5);
  assert.equal(preis('2026-12-12', '19'), 61);
  assert.equal(preis('2026-12-11', '20'), 72);
  assert.equal(preis('2026-12-25', '20'), 76);
  assert.equal(preis('2027-03-29', '20'), 76);
  assert.equal(preis('2028-01-01', '20'), null);
});
test('Hoch-Ybrig verlangt einen Nachweis für Lernendentarif', () => {
  const g = beispielGebiete[1];
  assert.equal(
    berechnePreis({ ...basis, alter: '24', lernend: 'ja' }, g).ticket,
    56,
  );
  assert.equal(
    berechnePreis({ ...basis, alter: '24', lernend: 'nein' }, g).ticket,
    62,
  );
  assert.equal(berechnePreis({ ...basis, alter: '60' }, g).ticket, 56);
});
test('Bergbahn berücksichtigt Abos nur bei belegten Ermässigungen', () => {
  const p = berechnePreis(
    { ...basis, aktivitaet: 'wandern', abo: 'halbtax' },
    flumserberg,
  );
  assert.equal(p.ticket, 15.5);
  assert.equal(p.miete, 0);
  assert.equal(p.zug, 12.5);
  assert.equal(
    berechnePreis(
      { ...basis, aktivitaet: 'wandern', abo: 'ga' },
      beispielGebiete[3],
    ).ticket,
    51,
  );
});
test('Dynamische Preise bleiben offen oder werden als manuell markiert', () => {
  const laax = beispielGebiete[2];
  const offen = berechnePreis(basis, laax);
  assert.equal(offen.ticket, null);
  assert.equal(offen.vollstaendig, false);
  const erfasst = berechnePreis({ ...basis, ticketPreis: '84,50' }, laax);
  assert.equal(erfasst.ticket, 84.5);
  assert.equal(erfasst.vollstaendig, true);
  assert.deepEqual(erfasst.manuellePreise, ['Ticket']);
  assert.equal(
    berechnePreis({ ...basis, ticketPreis: '1' }, flumserberg).ticket,
    61,
  );
});
test('Autokosten enthalten Parkplatz und werden aufgeteilt', () => {
  const p = berechnePreis(
    { ...basis, auto: 'ja', verkehr: 'auto' },
    flumserberg,
  );
  assert.equal(p.auto, 39);
  assert.equal(p.miete, 68);
  assert.equal(p.total, 178);
  assert.equal(p.zugTotal, 164);
});
test('Eingaben werden serverseitig validiert', () => {
  assert.deepEqual(validiere(basis).fehler, {});
  for (const alter of ['', '-1', '19.5', '111', 'abc'])
    assert.ok(validiere({ ...basis, alter }).fehler.alter);
  for (const personen of ['0', '6', '2.5', 'NaN', ''])
    assert.ok(validiere({ ...basis, personen }).fehler.personen);
  for (const datum of ['2026-02-30', '2026-13-01', '', '2031-01-01'])
    assert.ok(validiere({ ...basis, datum }).fehler.datum);
  for (const ticketPreis of ['-1', 'Infinity', '1001', '1.234', 'abc'])
    assert.ok(validiere({ ...basis, ticketPreis }).fehler.ticketPreis);
  assert.ok(validiere({ ...basis, ziel: 'fremd' }).fehler.ziel);
  assert.ok(validiere({ ...basis, abo: 'gratis' }).fehler.abo);
  assert.ok(
    validiere({ ...basis, verkehr: 'auto', auto: 'nein' }).fehler.verkehr,
  );
});
test('Alle Gebiete liefern endliche Summen und weisen fehlende Preise aus', () => {
  for (const gebiet of beispielGebiete)
    for (const aktivitaet of ['ski', 'wandern'])
      for (const abo of ['keins', 'halbtax', 'ga']) {
        const p = berechnePreis({ ...basis, aktivitaet, abo }, gebiet);
        assert.ok(Number.isFinite(p.total) && p.total >= 0);
        assert.equal(p.vollstaendig, p.offen.length === 0);
      }
});
