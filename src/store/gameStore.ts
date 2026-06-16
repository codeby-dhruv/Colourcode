import { create } from 'zustand';
import type { GameColor } from '@/types';

interface GameUIState {
  selectedColor: GameColor | null;
  selectedNumber: number | null;
  betAmount: number;
  showConfirmModal: boolean;
  showResultAnimation: boolean;
  lastResult: { number: number; color: GameColor } | null;
  setColor: (color: GameColor | null) => void;
  setNumber: (num: number | null) => void;
  setBetAmount: (amount: number) => void;
  setShowConfirmModal: (show: boolean) => void;
  setShowResultAnimation: (show: boolean) => void;
  setLastResult: (result: { number: number; color: GameColor } | null) => void;
  resetSelection: () => void;
}

export const useGameStore = create<GameUIState>((set) => ({
  selectedColor: null,
  selectedNumber: null,
  betAmount: 100,
  showConfirmModal: false,
  showResultAnimation: false,
  lastResult: null,
  setColor: (color) => set({ selectedColor: color, selectedNumber: null }),
  setNumber: (num) => set({ selectedNumber: num, selectedColor: null }),
  setBetAmount: (amount) => set({ betAmount: amount }),
  setShowConfirmModal: (show) => set({ showConfirmModal: show }),
  setShowResultAnimation: (show) => set({ showResultAnimation: show }),
  setLastResult: (result) => set({ lastResult: result }),
  resetSelection: () => set({ selectedColor: null, selectedNumber: null }),
}));
