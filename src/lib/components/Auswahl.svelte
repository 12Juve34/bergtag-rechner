<script>
  let { name, titel, optionen, wert = $bindable(), fehler = '' } = $props();
</script>

<fieldset
  class="auswahl"
  aria-describedby={fehler ? `${name}-fehler` : undefined}
>
  <legend>{titel}</legend>
  <div class="optionen">
    {#each optionen as option}
      <label class:gewaehlt={wert === option[0]}>
        <input
          type="radio"
          {name}
          value={option[0]}
          bind:group={wert}
          required
        /><span>{option[1]}</span>
      </label>
    {/each}
  </div>
  {#if fehler}<p class="feldfehler" id={`${name}-fehler`}>{fehler}</p>{/if}
</fieldset>
