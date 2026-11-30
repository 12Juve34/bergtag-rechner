<script>
  import { enhance } from '$app/forms';
  let { data, form } = $props();
  let laeuft = $state(false);
</script>

<svelte:head>
  <title>Bergtag löschen – Bergtag-Rechner</title><meta
    name="robots"
    content="noindex"
  />
</svelte:head>
<section class="schmal karte bestaetigung">
  <p class="uebertitel">Plan entfernen</p>
  <h1>Bergtag wirklich löschen?</h1>
  <p>
    Dein Plan für <strong>{data.plan.preis.gebietName}</strong> wird aus «Meine Bergtage»
    entfernt.
  </p>
  <p class="klein">
    In diesem Prototyp wird der Datensatz als gelöscht markiert und nicht mehr
    angezeigt.
  </p>
  {#if form?.meldung}<p class="meldung fehler" role="alert">
      {form.meldung}
    </p>{/if}
  <form
    method="POST"
    use:enhance={() => {
      laeuft = true;
      return async ({ update }) => {
        try {
          await update();
        } finally {
          laeuft = false;
        }
      };
    }}
  >
    <label class="checkbox">
      <input type="checkbox" name="bestaetigt" value="ja" required />Ja, diesen
      Bergtag löschen.
    </label>
    <div class="aktionen">
      <button class="loeschen" disabled={laeuft}>
        {laeuft ? 'Wird gelöscht …' : 'Bergtag löschen'}
      </button><a href={`/bergtage/${data.plan.id}`} class="sekundaer">
        Abbrechen, Plan behalten
      </a>
    </div>
  </form>
</section>
