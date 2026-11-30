<script>
  import BergtagFormular from '#lib/components/BergtagFormular.svelte';
  let { data, form } = $props();
</script>

<svelte:head><title>Bergtag berechnen – Bergtag-Rechner</title></svelte:head>
<div class="schmal">
  {#if data.dbFehler}<div class="meldung fehler" role="alert">
      <h1>Die Ziele sind gerade nicht erreichbar</h1>
      <p>
        Die Datenbankverbindung fehlt oder ist unterbrochen. Bitte versuche es
        später nochmals.
      </p>
      <a href="/berechnen" class="sekundaer" data-sveltekit-reload>
        Erneut versuchen
      </a>
    </div>{:else}<BergtagFormular gebiete={data.gebiete} {form} />{/if}
</div>
