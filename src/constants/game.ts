export const GAME_COLORS = ['Red', 'Green', 'Violet'] as const;
export const BET_AMOUNTS = [10, 50, 100, 500, 1000] as const;
export const GAME_NUMBERS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as const;
export const ROUND_DURATION = 60;

export const COLOR_MAP: Record<number, 'Red' | 'Green' | 'Violet'> = {
  0: 'Violet',
  1: 'Red',
  2: 'Green',
  3: 'Red',
  4: 'Green',
  5: 'Violet',
  6: 'Red',
  7: 'Green',
  8: 'Red',
  9: 'Green',
};

export function getColorForNumber(n: number): 'Red' | 'Green' | 'Violet' {
  return COLOR_MAP[n % 10] ?? 'Red';
}
