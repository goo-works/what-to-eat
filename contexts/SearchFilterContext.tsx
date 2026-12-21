"use client";

import { createContext, useContext, useEffect, useState } from 'react'; 
import type { ReactNode } from 'react';
import { getHistoryList, saveFavoriteShops, saveHistoryList, saveLikedShop } from '@/utils/swipeStorage';

export type SearchFilterParams = {
  distance: number;
  isOpenOnly: boolean;
  category: string;
  price: string;
  rating: string;
  takeout: boolean;
  privateRooms: boolean;
  parking: boolean;
  goodForChildren: boolean;
}

export const INITIAL_FILTER_PARAMS: SearchFilterParams = {
  distance: 5,
  isOpenOnly: true,
  category: "すべて",
  price: "1,000〜2,000円",
  rating: "4.0以上",
  takeout: false,
  privateRooms: false,
  parking: false,
  goodForChildren: false,
};

type SearchFilterContextType = {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  tempFilters: SearchFilterParams;
  setTempFilters: React.Dispatch<React.SetStateAction<SearchFilterParams>>;
  appliedFilters: SearchFilterParams;
  setAppliedFilters: (filters: SearchFilterParams) => void;
  dismissedIds: string[];
  setDismissedIds: React.Dispatch<React.SetStateAction<string[]>>;
  resetDismissedIds: () => void;
  resetFilters: () => void,
  syncTempWithApplied: () => void;    
}

const SearchFilterContext = createContext<SearchFilterContextType | null>(null);

export function SearchFilterProvider({ children } : { children: ReactNode }) { 
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [tempFilters, setTempFilters] = useState<SearchFilterParams>(INITIAL_FILTER_PARAMS);
  const [appliedFilters, setAppliedFilters] = useState<SearchFilterParams>(INITIAL_FILTER_PARAMS);
  const [dismissedIds, setDismissedIds] = useState<string[]>([]);

  const resetDismissedIds = () => {
    setDismissedIds([]);
  };

  const resetFilters = () => {
    setTempFilters(INITIAL_FILTER_PARAMS);
    setAppliedFilters(INITIAL_FILTER_PARAMS);
  }

 const syncTempWithApplied = () => {
    setTempFilters(appliedFilters);
  };

  return (
    <SearchFilterContext.Provider
      value={{
        isMenuOpen,
        setIsMenuOpen,
        tempFilters,
        setTempFilters,
        appliedFilters,
        setAppliedFilters,
        dismissedIds,      
        setDismissedIds,   
        resetDismissedIds,
        resetFilters,         
        syncTempWithApplied, 
      }}
    >
      {children}
    </SearchFilterContext.Provider>
  );
}

export function useSearchFilters() {
  const context = useContext(SearchFilterContext);
  if(!context) {
    throw new Error("useSearchFilters must be used within a SearchFilterProvider");
  }
  return context;
}
