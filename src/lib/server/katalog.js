// Tarife für den Winter 2026/27, geprüft am 21.12.2026.
// Die Anbieterlinks und die verwendeten Leistungen stehen bei jedem Gebiet.
// null bedeutet, dass kein allgemein verwendbarer Festpreis vorliegt.
export const beispielGebiete = [
  {
    id: 'flumserberg',
    name: 'Flumserberg',
    region: 'St. Gallen',
    km: 100,
    zug: 25,
    essen: 28,
    tarife: {
      ski: {
        werktag: { kind: 36, jugend: 57.5, erwachsen: 72 },
        wochenende: { kind: 38, jugend: 61, erwachsen: 76 },
      },
      bahn: { kind: 19.5, jugend: 31, erwachsen: 39 },
      bahnAbo: { kind: 0, jugend: 15.5, erwachsen: 19.5 },
      mieteText: 'Economy-Ski und Schuhe, 15 Jahre und älter; Stöcke inklusive',
      mieteAlter: [
        [6, 26],
        [14, 38],
        [110, 68],
      ],
      parkplatz: 8,
      bahnText: 'Tannenboden–Maschgenkamm retour',
      parkText: 'Zonen 1–13, 4–10 Stunden, maximal CHF 8',
      skiUrl:
        'https://www.flumserberg.ch/de/informationen/Tarife-Tickets/Ein-Mehrtages-Skitickets',
      bahnUrl:
        'https://www.flumserberg.ch/de/informationen/Tarife-Tickets/Skitouren-Winterwandern-Schneeschuhlaufen',
      mieteUrl:
        'https://dok.intersportflumserberg.ch/intersport_flumserberg_rent.pdf',
      parkUrl: 'https://www.flumserberg.ch/parkplatz',
    },
  },
  {
    id: 'hoch-ybrig',
    name: 'Hoch-Ybrig',
    region: 'Schwyz',
    km: 65,
    zug: 32,
    essen: 27,
    tarife: {
      ski: { kind: 35, lernend: 56, senior: 56, erwachsen: 62 },
      bahn: { kind: 19, lernend: 30, senior: 30, erwachsen: 30 },
      mieteText: 'Standard-Ski und Schuhe der Grössengruppe 37–48, ohne Stöcke',
      miete: { lernend: 55, erwachsen: 55, senior: 55 },
      parkplatz: 0,
      bahnText: '3S-Bahn Hoch-Ybrig retour',
      parkText: 'Gratis für Bahnbenutzer',
      skiUrl:
        'https://www.hoch-ybrig.ch/winter/tarife/tages-nachmittagskarten/',
      bahnUrl: 'https://www.hoch-ybrig.ch/winter/tarife/einzeltickets/',
      mieteUrl: 'https://www.holdener-sport.ch/vermietung/tagesmiete/',
      parkUrl: 'https://www.hoch-ybrig.ch/winter/gebiet/anreise/',
    },
  },
  {
    id: 'laax',
    name: 'LAAX',
    region: 'Graubünden',
    km: 145,
    zug: 60,
    essen: 32,
    tarife: {
      ski: null,
      bahn: { kind: 30, jugend: 30, erwachsen: 60, senior: 54 },
      mieteText: 'Ski und Schuhe inklusive 10 % Schutzgebühr, ohne Stöcke',
      miete: { erwachsen: 79.97, senior: 79.97 },
      parkplatz: 13.6,
      bahnText: 'Fussgänger-Tageskarte, ohne FlemX',
      parkText: 'Parkhaus Laax Murschetg, regulär 6–12 Stunden',
      skiUrl: 'https://shop.laax.com/products/ski-daytickets',
      bahnUrl: 'https://www.laax.com/de/tickets',
      mieteUrl: 'https://laaxrental.com/angebot/ski-oder-snowboard',
      schuheUrl: 'https://laaxrental.com/angebot/ski-oder-snowboardschuhe',
      parkUrl: 'https://www.laax.com/de/transportation',
    },
  },
  {
    id: 'engelberg',
    name: 'Engelberg–TITLIS',
    region: 'Obwalden',
    km: 90,
    zug: 48,
    essen: 30,
    tarife: {
      ski: null,
      bahn: { kleinkind: 0, kind: 51, jugend: 102, erwachsen: 102 },
      mieteText: 'Online-Skiset mit Schuhen und Stöcken, ab Preis',
      mieteAlter: [
        [1, null],
        [15, 30],
        [110, 55],
      ],
      mieteAb: true,
      bahnAbo: { kleinkind: 0, kind: 51, jugend: 51, erwachsen: 51 },
      parkplatz: 10,
      bahnText: 'Engelberg–TITLIS retour, Onlinepreis',
      parkText: 'Parkplätze 1–3, Wintertag',
      skiUrl: 'https://shop.titlis.ch/ski-and-snowboard',
      bahnUrl: 'https://www.titlis.ch/de/informationen/preise',
      mieteUrl: 'https://achermannsport.ch/mieten/engelberg/',
      parkUrl: 'https://www.titlis.ch/de/informationen/zusatzangebote',
    },
  },
  {
    id: 'stoos',
    name: 'Stoos',
    region: 'Schwyz',
    km: 65,
    zug: 34,
    essen: 26,
    tarife: {
      ski: null,
      bahn: { kind: 13.2, jugend: 36, erwachsen: 36, senior: 36 },
      mieteText: 'Basic-Ski und Schuhe, ohne Stöcke',
      miete: { kind: 40, jugend: 60, erwachsen: 60, senior: 60 },
      parkplatz: 13,
      bahnText: 'Stoos–Fronalpstock retour, ab Stoos',
      parkText: 'Tagespreis bei Zahlung vor Ort',
      skiUrl:
        'https://www.stoos.ch/de/pages/wintersportticket-tages-mehrtageskarte',
      bahnUrl:
        'https://stoos.axess.shop/de/Products/Tickets/Quantity/357/205/2896',
      mieteUrl:
        'https://www.stoos.ch/de/pages/miete-skidepot-und-wintersportausruestung',
      parkUrl: 'https://www.stoos.ch/en/pages/prices-parking',
    },
  },
  {
    id: 'arosa',
    name: 'Arosa Lenzerheide',
    region: 'Graubünden',
    km: 150,
    zug: 64,
    essen: 30,
    tarife: {
      ski: { kind: 29, jugend: 59, jungErwachsen: 75, erwachsen: 89 },
      bahn: { kind: 19, jugend: 37, jungErwachsen: 48, erwachsen: 56 },
      mieteText:
        'Budget-Ski und Schuhe bei Erwachsenen, ohne Stöcke und optionale Versicherung',
      mieteAlter: [
        [12, 22],
        [15, 33],
        [110, 62],
      ],
      parkplatz: 8,
      bahnText: 'Winterwander-Tageskarte',
      parkText: 'Lenzerheide Bergbahnen, über 5 Stunden',
      skiUrl:
        'https://arosalenzerheide.swiss/2-pdf/03_bergbahnen/unternehmen/B2B/tarife/winter/de/ABB-LBB_Ticket-Flyer-Individualtarif_Winter_DE.pdf',
      bahnUrl:
        'https://arosalenzerheide.swiss/de/Skigebiet/Bergbahnen/Tickets-Tarife-Winter',
      mieteUrl: 'https://www.intersport-arosa.ch/mieten/',
      parkUrl:
        'https://arosalenzerheide.zendesk.com/hc/de/articles/45531065415441-Parkplatz',
    },
  },
];
