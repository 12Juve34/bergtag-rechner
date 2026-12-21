<script>
  import { enhance } from '$app/forms';
  import { geld, datumText, tarifgruppenText } from '#lib/preis.js';
  import Preisaufteilung from './Preisaufteilung.svelte';
  import VergleichZugAuto from './VergleichZugAuto.svelte';
  import VersteckteAngaben from './VersteckteAngaben.svelte';
  let {
    werte,
    preis,
    gespeichert = false,
    bearbeiten = false,
    id = '',
  } = $props();
  let beschaeftigt = $state(false);
  function senden() {
    beschaeftigt = true;
    return async ({ update }) => {
      try {
        await update();
      } finally {
        beschaeftigt = false;
      }
    };
  }
</script>

<div class="ergebnis-kopf">
  <p class="uebertitel">
    {preis.gebietName} · {werte.aktivitaet === 'ski' ? 'Skifahren' : 'Wandern'}
  </p>
  <h1>Dein Bergtag im Überblick</h1>
  <p>{datumText(werte.datum)} · ab {werte.start}</p>
  {#if preis.tarifgruppe}
    <p class="klein">
      Tarif: {tarifgruppenText[preis.tarifgruppe]} ({werte.alter} Jahre am Reisetag)
    </p>
  {/if}
  <div class="grosspreis">{geld(preis.total)}</div>
  <p>
    {preis.vollstaendig === false ? 'Teilbetrag' : 'geschätzt'} pro Person · {werte.verkehr ===
    'zug'
      ? 'Anreise mit dem Zug'
      : 'Anreise mit dem Auto'}
  </p>
  <p class="klein">
    {preis.vollstaendig === false
      ? `Unvollständig. Es fehlen Preise für ${preis.offen.join(', ')}.`
      : 'Geschätzte Kosten. Bitte prüfe die Tarife vor deinem Ausflug.'}
  </p>
  <span class="plakette">
    {gespeichert ? 'Gespeicherter Plan' : 'Noch nicht gespeichert'}
  </span>
</div>
<div class="ergebnis-raster">
  <Preisaufteilung {preis} aktivitaet={werte.aktivitaet} /><VergleichZugAuto
    {preis}
    {werte}
  />
</div>
{#if !gespeichert}
  <section class="karte spartipp">
    <p class="uebertitel">Eine Idee zum Sparen</p>
    {#if werte.aktivitaet === 'ski' && preis.tarifInfo?.skiUrl}
      <h2>Skipass online prüfen</h2>
      <p>
        Die Anbieter können je nach Datum und Buchungszeitpunkt unterschiedliche
        Preise anbieten.
      </p>
      <a
        class="sekundaer"
        href={preis.tarifInfo.skiUrl}
        target="_blank"
        rel="noreferrer"
      >
        Zum Ticketanbieter
      </a>
    {:else if werte.essen === 'restaurant'}
      <h2>Picknick statt Restaurant</h2>
      <p>
        Mit eigenem Essen rechnet das Modell mit CHF 10. Du sparst {geld(
          preis.essen - 10,
        )}.
      </p>
      <form method="POST" action="?/berechnen" use:enhance={senden}>
        <VersteckteAngaben werte={{ ...werte, essen: 'picknick' }} /><button
          class="sekundaer"
          disabled={beschaeftigt}
        >
          Spartipp übernehmen
        </button>
      </form>
    {:else}<h2>Gut vorbereitet losgehen</h2>
      <p>
        Picknick ist bereits eingerechnet. Prüfe die aktuellen Billette,
        Bergbahnpreise und Mietangebote beim Anbieter, bevor du losgehst.
      </p>{/if}
  </section>
  <form
    method="POST"
    action="?/speichern"
    use:enhance={senden}
    class="abschluss"
  >
    <VersteckteAngaben {werte} /><button
      class="primaer"
      disabled={beschaeftigt}
    >
      {beschaeftigt
        ? 'Wird verarbeitet …'
        : bearbeiten
          ? 'Änderungen speichern'
          : 'Bergtag speichern'}
    </button>
    <p class="klein">
      Dein Plan wird diesem Browser zugeordnet. Ohne Login, nicht
      geräteübergreifend.
    </p>
  </form>
{:else}
  <div class="aktionen">
    <a class="primaer" href={`/bergtage/${id}/bearbeiten`}>
      Bergtag bearbeiten
    </a><a class="sekundaer" href="/bergtage">Meine Bergtage</a><a
      class="textlink gefahr"
      href={`/bergtage/${id}/loeschen`}
    >
      Plan löschen
    </a>
  </div>
{/if}
<details class="modell">
  <summary>Tarife und Annahmen</summary>
  {#if preis.tarifInfo}
    <p>
      {werte.aktivitaet === 'wandern'
        ? preis.tarifInfo.bahnText
        : 'Skitageskarte'}. Parkplatz: {preis.tarifInfo.parkText}.
      {preis.tarifInfo.mieteText}.
    </p>
    <ul>
      <li>
        <a href={preis.tarifInfo.skiUrl} target="_blank" rel="noreferrer">
          Skipass
        </a>
      </li>
      <li>
        <a href={preis.tarifInfo.bahnUrl} target="_blank" rel="noreferrer">
          Bergbahn
        </a>
      </li>
      <li>
        <a href={preis.tarifInfo.mieteUrl} target="_blank" rel="noreferrer">
          Miete
        </a>
        {#if preis.tarifInfo.schuheUrl}
          · <a
            href={preis.tarifInfo.schuheUrl}
            target="_blank"
            rel="noreferrer"
          >
            Schuhe
          </a>{/if}
      </li>
      <li>
        <a href={preis.tarifInfo.parkUrl} target="_blank" rel="noreferrer">
          Parkplatz
        </a>
      </li>
    </ul>
    {#if preis.manuellePreise?.length}
      <p>Manuell eingetragen: {preis.manuellePreise.join(', ')}.</p>
    {/if}
  {/if}
  <p>
    {#if preis.tarifInfo}Tarifstand Winter 2026/27, geprüft am 21.12.2026.
      Dynamische Preise können abweichen.
    {/if}
    Zug, Restaurant und Strecken sind Modellwerte. Für Winterthur und St. Gallen gelten
    vereinfachte Streckenfaktoren gegenüber Zürich. Wetter und Betrieb werden nicht
    geprüft.
  </p>
</details>
