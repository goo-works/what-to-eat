"use client";

import { createContext, useContext, useState } from 'react'; 
import type { HistoryItem, Shop } from '@/types/index';
import type { ReactNode } from 'react';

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
  distance: 10,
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
  historyList: HistoryItem[];
  setHistoryList: React.Dispatch<React.SetStateAction<HistoryItem[]>>;
  resetDismissedIds: () => void;
  toggleFavoriteStore: (
    shopId: string, 
    isAuthenticated: boolean, 
    openAuthModal: () => void,
    finalLikedShops: Shop[],
    setFinalLikedShops: React.Dispatch<React.SetStateAction<Shop[]>>,
    setIsFavoriteShops: React.Dispatch<React.SetStateAction<Shop[]>>
  ) => void;
}

const SearchFilterContext = createContext<SearchFilterContextType | null>(null);

export function SearchFilterProvider({ children } : { children: ReactNode }) { 
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [tempFilters, setTempFilters] = useState<SearchFilterParams>(INITIAL_FILTER_PARAMS);
  const [appliedFilters, setAppliedFilters] = useState<SearchFilterParams>(INITIAL_FILTER_PARAMS);
  const [dismissedIds, setDismissedIds] = useState<string[]>([]);
  const [historyList, setHistoryList] = useState<HistoryItem[]>([]);

  const toggleFavoriteStore = (
    shopId: string,
    isAuthenticated: boolean,
    openAuthModal: () => void,
    finalLikedShops: Shop[],
    setFinalLikedShops: React.Dispatch<React.SetStateAction<Shop[]>>,
    setIsFavoriteShops: React.Dispatch<React.SetStateAction<Shop[]>>
  ) => {
    if (!isAuthenticated) {
      openAuthModal();
      return;
    }
    const targetShop = finalLikedShops.find(shop => shop.id === shopId);
    if (!targetShop) return;

    const newFavorite = !targetShop.favorite;

    setFinalLikedShops((prev) => 
      prev.map((shop) => shop.id === shopId ? { ...shop, favorite: newFavorite } : shop)
    );

    if (newFavorite) {
      setIsFavoriteShops(prev => [...prev, { ...targetShop, favorite: true }]);
    } else {
      setIsFavoriteShops(prev => prev.filter(shop => shop.id !== shopId));
    }
  };

  const resetDismissedIds = () => {
    setDismissedIds([]);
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
        historyList,
        setHistoryList,
        resetDismissedIds,
        toggleFavoriteStore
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
