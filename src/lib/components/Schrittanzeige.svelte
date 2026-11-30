<script>
  let { schritt = 1 } = $props();
</script>

<ol class="schritte" aria-label="Dein Fortschritt">
  {#each ['Deine Reise', 'Deine Angaben', 'Dein Ergebnis'] as titel, i}
    <li
      class:aktiv={i + 1 === schritt}
      class:fertig={i + 1 < schritt}
      aria-current={i + 1 === schritt ? 'step' : undefined}
    >
      <span>{i + 1 < schritt ? '✓' : i + 1}</span><small>{titel}</small>
    </li>
  {/each}
</ol>
