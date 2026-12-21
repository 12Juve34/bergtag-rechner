<script>
  import { geld } from '#lib/preis.js';
  let { preis, aktivitaet } = $props();
</script>

<section class="karte">
  <h2>So setzt sich dein Tag zusammen</h2>
  <p class="leise">Alle Beträge pro Person</p>
  <dl class="kosten">
    {#each [['Anreise (hin & zurück)', preis.anreise], [aktivitaet === 'ski' ? 'Skipass' : 'Bergbahn', preis.ticket], ['Mietausrüstung', preis.miete], ['Essen', preis.essen]] as [titel, wert]}
      <div>
        <dt>{titel}</dt>
        <dd>{wert == null ? 'Preis fehlt' : geld(wert)}</dd>
      </div>
    {/each}
    <div class="summe">
      <dt>{preis.vollstaendig === false ? 'Teilbetrag' : 'Total'}</dt>
      <dd>{geld(preis.total)}</dd>
    </div>
  </dl>
</section>
