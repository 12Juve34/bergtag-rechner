<script>
  import Ergebnis from '#lib/components/Ergebnis.svelte';
  let { data } = $props();
</script>

<svelte:head>
  <title>{data.plan.preis.gebietName} – Mein Bergtag</title><meta
    name="robots"
    content="noindex"
  />
</svelte:head>
<div class="schmal">
  <a class="textlink" href="/bergtage">← Meine Bergtage</a>{#if data.meldung}<p
      class="meldung erfolg"
      role="status"
    >
      {data.meldung}
    </p>{/if}<Ergebnis
    werte={data.plan.werte}
    preis={data.plan.preis}
    id={data.plan.id}
    gespeichert
  />
</div>
