export const geld = (wert) =>
  new Intl.NumberFormat('de-CH', { style: 'currency', currency: 'CHF' }).format(
    wert,
  );
export const datumText = (wert) =>
  new Intl.DateTimeFormat('de-CH', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${wert}T12:00:00Z`));
export const startorte = ['Zürich', 'Winterthur', 'St. Gallen'];
export const standard = {
  ziel: 'flumserberg',
  datum: '',
  start: 'Zürich',
  aktivitaet: 'ski',
  abo: 'keins',
  jugend: 'ja',
  ausruestung: 'mieten',
  essen: 'picknick',
  auto: 'nein',
  personen: '4',
  verkehr: 'zug',
  online: 'nein',
};

// Nur bekannte Felder übernehmen. Preise kommen nie aus dem Browser.
export function pruefeEingaben(daten, gebiete) {
  const werte = Object.fromEntries(
    Object.keys(standard).map((key) => [
      key,
      String(daten.get(key) ?? '').trim(),
    ]),
  );
  /** @type {Record<string, string>} */
  const fehler = {};
  if (!gebiete.some((g) => g.id === werte.ziel))
    fehler.ziel = 'Bitte wähle ein verfügbares Ziel.';
  const tag = new Date(`${werte.datum}T12:00:00Z`);
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(werte.datum) ||
    !Number.isFinite(tag.getTime()) ||
    tag.toISOString().slice(0, 10) !== werte.datum ||
    Number(werte.datum.slice(0, 4)) < 2026 ||
    Number(werte.datum.slice(0, 4)) > 2030
  )
    fehler.datum = 'Bitte gib ein gültiges Datum zwischen 2026 und 2030 an.';
  if (!startorte.includes(werte.start))
    fehler.start = 'Bitte wähle einen der drei Startorte.';
  const optionen = {
    aktivitaet: ['ski', 'wandern'],
    abo: ['keins', 'halbtax', 'ga'],
    jugend: ['ja', 'nein'],
    ausruestung: ['eigene', 'mieten'],
    essen: ['picknick', 'restaurant'],
    auto: ['ja', 'nein'],
    verkehr: ['zug', 'auto'],
    online: ['ja', 'nein'],
  };
  for (const [key, erlaubt] of Object.entries(optionen))
    if (!erlaubt.includes(werte[key]))
      fehler[key] = 'Bitte wähle eine gültige Option.';
  if (
    !/^\d+$/.test(werte.personen) ||
    Number(werte.personen) < 1 ||
    Number(werte.personen) > 5
  )
    fehler.personen = 'Bitte wähle 1 bis 5 Personen für ein Auto.';
  if (werte.auto === 'nein' && werte.verkehr === 'auto')
    fehler.verkehr =
      'Für die Anreise mit dem Auto muss ein Auto verfügbar sein.';
  return { werte, fehler };
}

const runden = (wert) => Math.round((wert + Number.EPSILON) * 100) / 100;
export function berechnePreis(werte, gebiet) {
  // Modellpreise für Hin- und Rückreise. Die Abos gelten nur für die berechnende Person.
  const faktor = { Zürich: 1, Winterthur: 1.1, 'St. Gallen': 0.9 }[werte.start];
  const zug = runden(
    gebiet.zug * faktor * { keins: 1, halbtax: 0.5, ga: 0 }[werte.abo],
  );
  const auto = runden(
    (gebiet.km * 2 * faktor * 0.74 + gebiet.parken) / Number(werte.personen),
  );
  const ticketBasis =
    werte.aktivitaet === 'ski'
      ? werte.jugend === 'ja'
        ? gebiet.skiJugend
        : gebiet.ski
      : gebiet.bahn;
  const ticket = runden(
    ticketBasis *
      (werte.online === 'ja' && werte.aktivitaet === 'ski' ? 0.8 : 1),
  );
  const miete =
    werte.aktivitaet === 'ski' && werte.ausruestung === 'mieten'
      ? gebiet.miete
      : 0;
  const essen = werte.essen === 'picknick' ? 10 : gebiet.essen;
  const anreise = werte.verkehr === 'auto' ? auto : zug;
  return {
    anreise,
    ticket,
    miete,
    essen,
    total: runden(anreise + ticket + miete + essen),
    zug,
    auto: werte.auto === 'ja' ? auto : null,
    zugTotal: runden(zug + ticket + miete + essen),
    autoTotal:
      werte.auto === 'ja' ? runden(auto + ticket + miete + essen) : null,
    ticketErsparnis: runden(ticketBasis * 0.2),
    gebietName: gebiet.name,
    modell: '2026-11-v1',
  };
}
