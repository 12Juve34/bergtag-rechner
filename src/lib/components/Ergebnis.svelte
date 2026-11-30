<script>
  import { enhance } from '$app/forms';
  import { geld, datumText } from '#lib/preis.js';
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
  <div class="grosspreis">{geld(preis.total)}</div>
  <p>
    geschätzt pro Person · {werte.verkehr === 'zug'
      ? 'Anreise mit dem Zug'
      : 'Anreise mit dem Auto'}
  </p>
  <p class="klein">
    Modellrechnung mit Beispielpreisen. Bitte prüfe die Tarife vor deinem
    Ausflug.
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
    {#if werte.aktivitaet === 'ski' && werte.online !== 'ja'}
      <h2>Skipass vorher online prüfen</h2>
      <p>
        Im Rechenbeispiel sparst du mit einem Online-Ticket 20 %: {geld(
          preis.ticketErsparnis,
        )}. Das ist eine Modellannahme, kein verfügbares Angebot.
      </p>
      <form method="POST" action="?/berechnen" use:enhance={senden}>
        <VersteckteAngaben werte={{ ...werte, online: 'ja' }} /><button
          class="sekundaer"
          disabled={beschaeftigt}
        >
          Spartipp übernehmen
        </button>
      </form>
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
  <summary>Wie genau ist diese Schätzung?</summary>
  <p>
    Die Preise sind frei gewählte Beispieldaten für den Prototyp, keine
    aktuellen Tarife. Basis: Winter 2026/27. Datum und Verfügbarkeit werden
    nicht mit Anbietern abgeglichen. Für Winterthur und St. Gallen wird die
    Anreise vereinfacht mit Faktor 1.1 bzw. 0.9 gegenüber Zürich gerechnet.
    Wandern enthält eine Bergbahnfahrt, aber keine Mietausrüstung. Wetter und
    sichere Routen werden nicht geprüft.
  </p>
</details>
