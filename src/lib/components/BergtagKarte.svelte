<script>
  import { geld, datumText } from '#lib/preis.js';
  let { plan } = $props();
</script>

<article class="karte plan">
  <div class="plan-symbol" aria-hidden="true">△</div>
  <p class="uebertitel">
    {plan.werte.aktivitaet === 'ski' ? 'Skifahren' : 'Wandern'} · {datumText(
      plan.werte.datum,
    )}
  </p>
  <h2><a href={`/bergtage/${plan.id}`}>{plan.preis.gebietName}</a></h2>
  <p class="leise">
    ab {plan.werte.start} · {plan.werte.verkehr === 'zug'
      ? 'Mit dem Zug'
      : 'Mit dem Auto'}
  </p>
  <p class="kartenpreis">
    {geld(plan.preis.total)}<small>geschätzt pro Person</small>
  </p>
  <div class="kartenaktionen">
    <a href={`/bergtage/${plan.id}`}>Plan anschauen →</a><a
      href={`/bergtage/${plan.id}/bearbeiten`}
    >
      Bearbeiten
    </a>
  </div>
</article>
