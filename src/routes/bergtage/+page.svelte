<script>
  import BergtagKarte from '#lib/components/BergtagKarte.svelte';
  let { data } = $props();
</script>

<svelte:head>
  <title>Meine Bergtage – Bergtag-Rechner</title><meta
    name="robots"
    content="noindex"
  />
</svelte:head>
<header class="seitenkopf mit-aktion">
  <div>
    <p class="uebertitel">Pläne für draussen</p>
    <h1>Meine Bergtage</h1>
    <p>Deine gespeicherten Ausflüge, an einem Ort.</p>
  </div>
  <a href="/berechnen" class="primaer">+ Neuer Bergtag</a>
</header>
{#if data.geloescht}<p class="meldung erfolg" role="status">
    Dein Bergtag wurde gelöscht.
  </p>{/if}
{#if data.dbFehler}<div class="meldung fehler" role="alert">
    <h2>Deine Pläne sind gerade nicht erreichbar</h2>
    <p>
      Bitte versuche es nochmals. Gespeicherte Pläne werden dadurch nicht
      gelöscht.
    </p>
    <a class="sekundaer" href="/bergtage" data-sveltekit-reload>
      Erneut versuchen
    </a>
  </div>
{:else if !data.plaene.length}<section class="leer karte">
    <span aria-hidden="true">△</span>
    <h2>Noch kein Bergtag geplant?</h2>
    <p>Berechne deinen ersten Ausflug und speichere ihn hier.</p>
    <a class="primaer" href="/berechnen">Ersten Bergtag berechnen</a>
  </section>
{:else}<div class="plan-raster">
    {#each data.plaene as plan (plan.id)}<BergtagKarte {plan} />{/each}
  </div>{/if}
<p class="klein browserhinweis">
  Deine Pläne sind an diesen Browser gebunden. Beim Löschen der Browser-Cookies
  geht der Zugriff verloren. Keine geräteübergreifende Synchronisierung.
  Angezeigt werden die 100 zuletzt gespeicherten Pläne.
</p>
