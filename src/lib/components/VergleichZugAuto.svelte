<script>
  import { geld } from '#lib/preis.js';
  let { preis, werte } = $props();
</script>

<section class="karte">
  <h2>Zug oder Auto?</h2>
  <p class="leise">
    {preis.vollstaendig === false
      ? 'Bekannte Kosten pro Person'
      : 'Gesamter Tag pro Person'}
  </p>
  <div class="vergleich">
    <div
      class:empfohlen={preis.vollstaendig !== false &&
        (preis.autoTotal === null || preis.zugTotal <= preis.autoTotal)}
    >
      <span>Mit dem Zug</span><strong>{geld(preis.zugTotal)}</strong><small>
        {werte.abo === 'ga'
          ? 'Anreise mit bestehendem GA: CHF 0'
          : werte.abo === 'halbtax'
            ? 'Mit Halbtax: halber Zugpreis'
            : 'Ohne Abo, voller Zugpreis'}
      </small>
    </div>
    <div
      class:empfohlen={preis.vollstaendig !== false &&
        preis.autoTotal !== null &&
        preis.autoTotal < preis.zugTotal}
    >
      <span>Mit dem Auto</span><strong>
        {werte.auto !== 'ja'
          ? 'Kein Auto'
          : preis.autoTotal === null
            ? 'Parkpreis fehlt'
            : geld(preis.autoTotal)}
      </strong><small>
        {werte.auto !== 'ja'
          ? 'Du hast kein Auto angegeben'
          : `Autokosten durch ${werte.personen} geteilt`}
      </small>
    </div>
  </div>
  <p class="klein">
    Auto: CHF 0.74/km nach dem TCS-Richtwert 2026 für Gesamtkosten, plus
    Parkplatz. Die Kosten werden auf alle Mitfahrenden verteilt. Der Zugpreis
    gilt für dich mit deinem Abo.
    <a
      href="https://www.tcs.ch/assets/docs/presse/2026/250106-medienmitteilung-kilometerkosten.pdf"
      target="_blank"
      rel="noreferrer"
    >
      Quelle: TCS (PDF, öffnet in neuem Tab)
    </a>
  </p>
</section>
