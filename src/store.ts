import { create } from 'zustand';
import { AppAction, Tier } from "./types";

export interface StoreState {
  currentTier: Tier;
  dispatchAction:(action:AppAction) => void;
  
}
export const useStore = create<StoreState>((set) => ({
  // 1. כאן את קובעת את הערך הראשוני של המשתנה (למשל: 'BASIC')
  currentTier: 'BASIC',
  // 2. כאן את כותבת את המימוש של הפונקציה
  dispatchAction: (action) => {
    // פה יקרה הקסם!
if (action.status === "TIER_UPGRADE") {
      set({ currentTier: action.newTier });
    }
else if (action.status === "USER_RESET") {
      set({ currentTier: 'BASIC' });
    }
  },
  
}));