import { writable } from 'svelte/store';

interface CoinAnimationStore {
  show: boolean;
  coins: number;
}

const defaultState: CoinAnimationStore = {
  show: false,
  coins: 0
};

export const coinAnimation = writable<CoinAnimationStore>(defaultState);

export function showCoinAnimation(coins: number) {
  coinAnimation.set({ show: true, coins });
  setTimeout(() => {
    coinAnimation.set(defaultState);
  }, 3000); // Animation lasts 3 seconds
}
