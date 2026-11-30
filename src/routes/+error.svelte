<script>
  import { page } from '$app/state';
</script>

<svelte:head><title>{page.status} – Bergtag-Rechner</title></svelte:head>
<section class="schmal karte leer">
  <p class="uebertitel">{page.status}</p>
  <h1>
    {page.status === 404
      ? 'Dieser Bergtag ist nicht hier.'
      : 'Das hat gerade nicht geklappt.'}
  </h1>
  <p>{page.error?.message || 'Bitte versuche es nochmals.'}</p>
  <div class="aktionen">
    <a href="/bergtage" class="primaer">Meine Bergtage</a><a
      href="/"
      class="sekundaer"
    >
      Zur Startseite
    </a>
  </div>
</section>
