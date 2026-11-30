<script>
  import BergtagFormular from '#lib/components/BergtagFormular.svelte';
  let { data, form } = $props();
</script>

<svelte:head>
  <title>Bergtag bearbeiten – Bergtag-Rechner</title><meta
    name="robots"
    content="noindex"
  />
</svelte:head>
<div class="schmal">
  <BergtagFormular
    gebiete={data.gebiete}
    initial={data.plan.werte}
    {form}
    bearbeiten
    planId={data.plan.id}
  />
</div>
