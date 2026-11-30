<script>
  let { werte } = $props();
</script>

{#each Object.entries(werte) as [name, wert]}<input
    type="hidden"
    {name}
    value={wert}
  />{/each}
