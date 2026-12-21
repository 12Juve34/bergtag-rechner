<script>
  import { onMount } from 'svelte';
  import { enhance } from '$app/forms';
  import { standard, startorte, tarifVorschau } from '#lib/preis.js';
  import Auswahl from './Auswahl.svelte';
  import Schrittanzeige from './Schrittanzeige.svelte';
  import Ergebnis from './Ergebnis.svelte';
  let {
    gebiete,
    initial = {},
    form = null,
    bearbeiten = false,
    planId = '',
  } = $props();
  let werte = $state({ ...standard });
  let schritt = $state(0);
  let beschaeftigt = $state(false);
  let ergebnisVerbergen = $state(false);
  /** @type {HTMLFormElement | undefined} */
  let formular = $state();
  /** @type {HTMLDivElement | undefined} */
  let kopf = $state();
  $effect(() => {
    werte = {
      ...standard,
      ...initial,
      alter: initial.alter ?? '',
      ...(form?.werte || {}),
    };
  });
  // Ohne verfügbares Auto bleibt die Anreise beim Zug.
  $effect(() => {
    if (werte.auto === 'nein') werte.verkehr = 'zug';
  });
  onMount(() => {
    schritt = 1;
  });
  const gebiet = $derived(gebiete.find((g) => g.id === werte.ziel));
  const tarife = $derived(tarifVorschau(werte, gebiet));
  let letzterKontext = '';
  $effect(() => {
    const kontext = [
      werte.ziel,
      werte.datum,
      werte.alter,
      werte.lernend,
      werte.aktivitaet,
      werte.ausruestung,
    ].join('|');
    if (letzterKontext && letzterKontext !== kontext) {
      werte.ticketPreis = '';
      werte.mietePreis = '';
      werte.parkPreis = '';
    }
    letzterKontext = kontext;
  });
  const fehler = $derived(form?.fehler || {});
  const ergebnis = $derived(!!form?.preis && !ergebnisVerbergen);
  function weiter() {
    if (!formular) return;
    const felder = formular.querySelectorAll(
      'input[data-reise-feld], select[data-reise-feld]',
    );
    for (const feld of felder)
      if (
        feld instanceof HTMLInputElement ||
        feld instanceof HTMLSelectElement
      ) {
        if (!feld.reportValidity()) return;
      }
    schritt = 2;
    kopf?.focus();
  }
  function senden() {
    beschaeftigt = true;
    return async ({ result, update }) => {
      try {
        await update({ reset: false });
        ergebnisVerbergen = false;
        if (result.type === 'failure') {
          schritt = 0;
        }
        kopf?.focus();
      } finally {
        beschaeftigt = false;
      }
    };
  }
</script>

<div bind:this={kopf} tabindex="-1" class="fokusziel">
  <Schrittanzeige schritt={ergebnis ? 3 : schritt || 1} />
</div>
{#if form?.meldung}<div class="meldung fehler" role="alert">
    <strong>{form.meldung}</strong>{#if Object.keys(fehler).length}<ul>
        {#each Object.entries(fehler) as [key, text]}<li>
            <a href={`#${key}`}>{text}</a>
          </li>{/each}
      </ul>{/if}
  </div>{/if}
{#if ergebnis}
  <Ergebnis werte={form.werte} preis={form.preis} {bearbeiten} />
  <button
    class="textlink"
    onclick={() => {
      ergebnisVerbergen = true;
      schritt = 1;
    }}
  >
    ← Angaben anpassen
  </button>
{:else}
  <header class="seitenkopf">
    <p class="uebertitel">
      {bearbeiten ? 'Plan ändern' : 'Dein nächster Ausflug'}
    </p>
    <h1>{schritt === 2 ? 'Was passt zu dir?' : 'Wohin geht’s?'}</h1>
    <p>
      {schritt === 2
        ? 'Ein paar Angaben, damit die Schätzung zu deinem Tag passt.'
        : 'Ziel, Datum und Startort – dann rechnen wir deinen Tag durch.'}
    </p>
  </header>
  <form
    method="POST"
    action="?/berechnen"
    use:enhance={senden}
    bind:this={formular}
  >
    <section class="karte formular" data-reise hidden={schritt === 2}>
      <h2>Deine Reise</h2>
      <label for="ziel">Dein Ziel</label><select
        data-reise-feld
        id="ziel"
        name="ziel"
        bind:value={werte.ziel}
        required
        aria-invalid={!!fehler.ziel}
      >
        {#each gebiete as g}<option value={g.id}>
            {g.name} · {g.region}
          </option>{/each}
      </select>{#if fehler.ziel}<p class="feldfehler">{fehler.ziel}</p>{/if}
      <label for="datum">Wann möchtest du los?</label><input
        data-reise-feld
        id="datum"
        name="datum"
        type="date"
        min="2026-01-01"
        max="2030-12-31"
        bind:value={werte.datum}
        required
        aria-invalid={!!fehler.datum}
        aria-describedby="datum-hinweis"
      />{#if fehler.datum}<p class="feldfehler">{fehler.datum}</p>{/if}
      <p class="klein" id="datum-hinweis">Das Datum gehört zu deinem Plan.</p>
      <label for="start">Dein Startort</label><select
        data-reise-feld
        id="start"
        name="start"
        bind:value={werte.start}
        required
      >
        {#each startorte as ort}<option>{ort}</option>{/each}
      </select>
      <p class="klein">
        Drei Startorte als vereinfachtes Rechenmodell. Weitere Orte sind noch
        nicht enthalten.
      </p>
      {#if schritt === 1}<button type="button" class="primaer" onclick={weiter}>
          Weiter zu deinen Angaben →
        </button>{/if}
    </section>
    <section class="karte formular" hidden={schritt === 1}>
      <h2>Deine persönlichen Angaben</h2>
      <Auswahl
        name="aktivitaet"
        titel="Was hast du vor?"
        bind:wert={werte.aktivitaet}
        optionen={[
          ['ski', 'Skifahren'],
          ['wandern', 'Wandern'],
        ]}
        fehler={fehler.aktivitaet}
      />
      <Auswahl
        name="abo"
        titel="Welches ÖV-Abo hast du?"
        bind:wert={werte.abo}
        optionen={[
          ['keins', 'Kein Abo'],
          ['halbtax', 'Halbtax'],
          ['ga', 'GA'],
        ]}
        fehler={fehler.abo}
      />
      <label for="alter">Dein Alter am Reisetag</label>
      <input
        id="alter"
        name="alter"
        type="text"
        inputmode="numeric"
        pattern="[0-9]+"
        maxlength="3"
        bind:value={werte.alter}
        required
        aria-invalid={!!fehler.alter}
        aria-describedby="alter-hinweis"
      />
      <p class="klein" id="alter-hinweis">
        Die Altersgrenzen hängen vom Anbieter ab.
      </p>
      {#if fehler.alter}<p class="feldfehler">{fehler.alter}</p>{/if}
      {#if werte.ziel === 'hoch-ybrig'}
        <Auswahl
          name="lernend"
          titel="Hast du eine gültige Lernenden- oder Studierenden-Fotokarte?"
          bind:wert={werte.lernend}
          optionen={[
            ['ja', 'Ja'],
            ['nein', 'Nein'],
          ]}
          fehler={fehler.lernend}
        />
        <p class="klein">
          Der ermässigte Tarif gilt mit Nachweis ab 16 bis vor dem 25.
          Geburtstag.
        </p>
      {:else}
        <input type="hidden" name="lernend" value="nein" />
      {/if}
      {#if werte.aktivitaet === 'ski'}
        <Auswahl
          name="ausruestung"
          titel="Deine Ausrüstung"
          bind:wert={werte.ausruestung}
          optionen={[
            ['mieten', 'Ski mieten'],
            ['eigene', 'Eigene Ausrüstung'],
          ]}
          fehler={fehler.ausruestung}
        />
      {:else}
        <input type="hidden" name="ausruestung" value="eigene" />
        <p class="klein">
          Beim Wandern ist eine Bergbahnfahrt eingerechnet. Ausrüstungsmiete
          fällt weg.
        </p>
      {/if}
      <Auswahl
        name="essen"
        titel="Was gibt’s zum Essen?"
        bind:wert={werte.essen}
        optionen={[
          ['picknick', 'Picknick'],
          ['restaurant', 'Restaurant'],
        ]}
        fehler={fehler.essen}
      />
      <Auswahl
        name="auto"
        titel="Steht euch ein Auto zur Verfügung?"
        bind:wert={werte.auto}
        optionen={[
          ['nein', 'Nein'],
          ['ja', 'Ja'],
        ]}
        fehler={fehler.auto}
      />
      {#if werte.auto === 'ja'}
        <label for="personen">
          Wie viele Personen fahren mit? (ein Auto)
        </label><select
          id="personen"
          name="personen"
          bind:value={werte.personen}
        >
          {#each [1, 2, 3, 4, 5] as n}<option value={String(n)}>
              {n}
              {n === 1 ? 'Person' : 'Personen'}
            </option>{/each}
        </select>{#if fehler.personen}<p class="feldfehler">
            {fehler.personen}
          </p>{/if}
      {:else}
        <input type="hidden" name="personen" value={werte.personen} />
      {/if}
      {#if werte.auto === 'ja'}
        <Auswahl
          name="verkehr"
          titel="Wie möchtest du anreisen?"
          bind:wert={werte.verkehr}
          optionen={werte.auto === 'ja'
            ? [
                ['zug', 'Mit dem Zug'],
                ['auto', 'Mit dem Auto'],
              ]
            : [['zug', 'Mit dem Zug']]}
          fehler={fehler.verkehr}
        />
      {:else}
        <input type="hidden" name="verkehr" value="zug" />
        <p class="klein">Ohne Auto rechnen wir mit der Anreise per Zug.</p>
      {/if}
      {#if werte.alter && werte.datum && gebiet?.tarife}
        {#each [{ key: 'ticketPreis', titel: 'Ticketpreis', fehlt: tarife.ticket === null, url: werte.aktivitaet === 'ski' ? gebiet.tarife.skiUrl : gebiet.tarife.bahnUrl }, { key: 'mietePreis', titel: 'Mietpreis', fehlt: tarife.miete === null, url: gebiet.tarife.mieteUrl }, { key: 'parkPreis', titel: 'Parkpreis pro Auto', fehlt: tarife.parkplatz === null && werte.auto === 'ja', url: gebiet.tarife.parkUrl }] as feld}
          {#if feld.fehlt}
            <label for={feld.key}>{feld.titel} in CHF, falls bekannt</label>
            <input
              id={feld.key}
              name={feld.key}
              type="text"
              inputmode="decimal"
              bind:value={werte[feld.key]}
              aria-invalid={!!fehler[feld.key]}
            />
            <p class="klein">
              Kein fester Tarif im Katalog. <a
                href={feld.url}
                target="_blank"
                rel="noreferrer"
              >
                Beim Anbieter prüfen
              </a>
              und den Preis eintragen. Ohne Angabe bleibt die Summe unvollständig.
            </p>
            {#if fehler[feld.key]}<p class="feldfehler">
                {fehler[feld.key]}
              </p>{/if}
          {/if}
        {/each}
      {/if}
      <button class="primaer" disabled={beschaeftigt}>
        {beschaeftigt ? 'Wird berechnet …' : 'Bergtag berechnen →'}
      </button>
      {#if schritt === 2}<button
          type="button"
          class="textlink"
          onclick={() => {
            schritt = 1;
          }}
        >
          ← Zurück zur Reise
        </button>{/if}
    </section>
  </form>
{/if}
<a class="textlink" href={bearbeiten ? `/bergtage/${planId}` : '/'}>
  Abbrechen
</a>
