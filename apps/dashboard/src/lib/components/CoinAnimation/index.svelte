<script lang="ts">
  import { coinAnimation } from '$lib/utils/store/animation';
  import { quintOut } from 'svelte/easing';
  import { fly } from 'svelte/transition';

  let showAnimation = false;
  let awardedCoins = 0;

  coinAnimation.subscribe((value) => {
    showAnimation = value.show;
    awardedCoins = value.coins;
  });
</script>

{#if showAnimation}
  <div
    transition:fly={{ y: -50, duration: 2000, easing: quintOut }}
    class="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 p-4 bg-yellow-500 text-white rounded-full shadow-lg flex items-center justify-center"
  >
    <span class="text-4xl font-bold">+{awardedCoins} &#x20BF;</span>
  </div>
{/if}
