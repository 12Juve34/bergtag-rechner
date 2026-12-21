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
  alter: '',
  lernend: 'nein',
  ausruestung: 'mieten',
  essen: 'picknick',
  auto: 'nein',
  personen: '4',
  verkehr: 'zug',
  ticketPreis: '',
  mietePreis: '',
  parkPreis: '',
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
    lernend: ['ja', 'nein'],
    ausruestung: ['eigene', 'mieten'],
    essen: ['picknick', 'restaurant'],
    auto: ['ja', 'nein'],
    verkehr: ['zug', 'auto'],
  };
  for (const [key, erlaubt] of Object.entries(optionen))
    if (!erlaubt.includes(werte[key]))
      fehler[key] = 'Bitte wähle eine gültige Option.';
  if (!/^\d{1,3}$/.test(werte.alter) || Number(werte.alter) > 110)
    fehler.alter = 'Bitte gib dein Alter in ganzen Jahren von 0 bis 110 an.';
  for (const key of ['ticketPreis', 'mietePreis', 'parkPreis']) {
    if (
      werte[key] &&
      (!/^\d{1,4}([.,]\d{1,2})?$/.test(werte[key]) ||
        Number(werte[key].replace(',', '.')) > 1000)
    )
      fehler[key] = 'Bitte gib einen CHF-Betrag zwischen 0 und 1000 ein.';
  }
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

// Altersgrenzen gelten am Reisetag. Hoch-Ybrig verlangt zusätzlich einen Nachweis.
export function tarifgruppe(ziel, alter, lernend = 'nein') {
  const jahre = Number(alter);
  if (jahre < 6) return 'kleinkind';
  if (ziel === 'arosa') {
    if (jahre < 13) return 'kind';
    if (jahre < 18) return 'jugend';
    if (jahre < 27) return 'jungErwachsen';
    return 'erwachsen';
  }
  if (jahre < 16) return 'kind';
  if (ziel === 'hoch-ybrig') {
    if (jahre >= 60) return 'senior';
    if (jahre < 25 && lernend === 'ja') return 'lernend';
    return 'erwachsen';
  }
  if (ziel === 'laax')
    return jahre < 18 ? 'jugend' : jahre >= 64 ? 'senior' : 'erwachsen';
  if (ziel === 'flumserberg' || ziel === 'stoos') {
    if (jahre < 20) return 'jugend';
    if (ziel === 'stoos' && jahre >= 64) return 'senior';
    return 'erwachsen';
  }
  return jahre < 20 ? 'jugend' : 'erwachsen';
}

// Bezeichnung der Tarifgruppe für die Anzeige im Ergebnis.
export const tarifgruppenText = {
  kleinkind: 'Kleinkind',
  kind: 'Kind',
  jugend: 'Jugend',
  jungErwachsen: 'Junge Erwachsene',
  lernend: 'Lernende und Studierende mit Ausweis',
  senior: 'Senior',
  erwachsen: 'Erwachsene',
};

const runden = (wert) => Math.round((wert + Number.EPSILON) * 100) / 100;

// Veröffentlichte Wintertarife. Ein fehlender Wert wird nie als kostenlos behandelt.
export function tarifVorschau(werte, gebiet) {
  const t = gebiet?.tarife;
  const keineMiete =
    werte.aktivitaet !== 'ski' || werte.ausruestung !== 'mieten';
  if (!t || !/^\d{4}-\d{2}-\d{2}$/.test(werte.datum || ''))
    return { ticket: null, miete: keineMiete ? 0 : null, parkplatz: null };
  // Der vorliegende Katalog gilt nur für diese Wintersaison.
  if (werte.datum < '2026-11-01' || werte.datum > '2027-04-30')
    return { ticket: null, miete: keineMiete ? 0 : null, parkplatz: null };
  const gruppe = tarifgruppe(gebiet.id, werte.alter, werte.lernend);
  const alter = Number(werte.alter);
  const tag = new Date(werte.datum + 'T12:00:00Z').getUTCDay();
  // Flumserberg verwendet an kantonalen Feiertagen den Wochenendtarif.
  const feiertage = [
    '2026-12-25',
    '2026-12-26',
    '2027-01-01',
    '2027-01-02',
    '2027-03-26',
    '2027-03-29',
  ];
  const wochenende = tag === 0 || tag === 6 || feiertage.includes(werte.datum);
  const ski = t.ski?.werktag
    ? t.ski[wochenende ? 'wochenende' : 'werktag']
    : t.ski;
  const bahn =
    werte.abo !== 'keins' && t.bahnAbo ? t.bahnAbo[gruppe] : t.bahn?.[gruppe];
  const miete = t.mieteAlter
    ? t.mieteAlter.find(([bis]) => alter <= bis)?.[1]
    : t.miete?.[gruppe];
  return {
    ticket: (werte.aktivitaet === 'ski' ? ski?.[gruppe] : bahn) ?? null,
    miete:
      werte.aktivitaet === 'ski' && werte.ausruestung === 'mieten'
        ? (miete ?? null)
        : 0,
    parkplatz: t.parkplatz ?? null,
  };
}

export function berechnePreis(werte, gebiet) {
  const t = tarifVorschau(werte, gebiet);
  const manuell = (wert) =>
    wert === '' || wert == null ? null : Number(String(wert).replace(',', '.'));
  const ticket = t.ticket ?? manuell(werte.ticketPreis);
  const miete = t.miete ?? manuell(werte.mietePreis);
  const parkplatz = t.parkplatz ?? manuell(werte.parkPreis);
  const faktor = { Zürich: 1, Winterthur: 1.1, 'St. Gallen': 0.9 }[werte.start];
  const zug = runden(
    gebiet.zug * faktor * { keins: 1, halbtax: 0.5, ga: 0 }[werte.abo],
  );
  const auto =
    parkplatz === null
      ? null
      : runden(
          (gebiet.km * 2 * faktor * 0.74 + parkplatz) / Number(werte.personen),
        );
  const essen = werte.essen === 'picknick' ? 10 : gebiet.essen;
  const anreise = werte.verkehr === 'auto' ? auto : zug;
  const offen = [
    ...(ticket === null ? ['Ticket'] : []),
    ...(miete === null ? ['Miete'] : []),
    ...(anreise === null ? ['Parkplatz'] : []),
  ];
  const ohneAnreise = (ticket ?? 0) + (miete ?? 0) + essen;
  return {
    anreise,
    ticket,
    miete,
    essen,
    total: runden((anreise ?? 0) + ohneAnreise),
    zug,
    auto: werte.auto === 'ja' ? auto : null,
    zugTotal: runden(zug + ohneAnreise),
    autoTotal:
      werte.auto === 'ja' && auto !== null ? runden(auto + ohneAnreise) : null,
    vollstaendig: offen.length === 0,
    offen,
    manuellePreise: [
      ...(t.ticket === null && ticket !== null ? ['Ticket'] : []),
      ...(t.miete === null && miete !== null ? ['Miete'] : []),
      ...(t.parkplatz === null && parkplatz !== null ? ['Parkplatz'] : []),
    ],
    gebietName: gebiet.name,
    tarifgruppe: tarifgruppe(gebiet.id, werte.alter, werte.lernend),
    tarifInfo: {
      bahnText: gebiet.tarife?.bahnText,
      parkText: gebiet.tarife?.parkText,
      mieteAb: gebiet.tarife?.mieteAb || false,
      mieteText: gebiet.tarife?.mieteText,
      skiUrl: gebiet.tarife?.skiUrl,
      bahnUrl: gebiet.tarife?.bahnUrl,
      mieteUrl: gebiet.tarife?.mieteUrl,
      schuheUrl: gebiet.tarife?.schuheUrl,
      parkUrl: gebiet.tarife?.parkUrl,
    },
    modell: '2026-12-v2',
  };
}
