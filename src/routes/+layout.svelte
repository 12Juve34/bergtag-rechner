<script>
  import '../app.css';
  import { page } from '$app/state';
  import favicon from '#lib/assets/favicon.svg';
  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} /><meta
    name="theme-color"
    content="#244dbe"
  />
</svelte:head>
<a class="sprunglink" href="#inhalt">Zum Inhalt</a>
<header class="navigation">
  <a href="/" class="marke" aria-label="Bergtag-Rechner Startseite">
    <svg viewBox="0 0 40 32" aria-hidden="true">
      <path
        d="M2 29 16 4l9 15 5-8 9 18Z"
        fill="none"
        stroke="currentColor"
        stroke-width="3"
        stroke-linejoin="round"
      /><path
        d="m10 15 6 3 5-5"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      />
    </svg><span>Bergtag<span class="marke-zusatz">-Rechner</span></span>
  </a>
  <nav aria-label="Hauptnavigation">
    <a
      href="/berechnen"
      aria-current={page.url.pathname === '/berechnen' ? 'page' : undefined}
    >
      Berechnen
    </a><a
      href="/bergtage"
      aria-current={page.url.pathname.startsWith('/bergtage')
        ? 'page'
        : undefined}
    >
      Meine Bergtage
    </a>
  </nav>
</header>
<main id="inhalt">{@render children()}</main>
<footer class="fuss">
  <a class="marke" href="/">Bergtag-Rechner</a>
  <p>Mehr Berg. Weniger Überraschungen.</p>
  <p class="klein">
    Studienprototyp · Schätzwerte, keine Buchung oder aktuellen Preisangebote.
  </p>
</footer>
