"use client";

import { createContext, useContext, useEffect, useState } from 'react'; 
import type { HistoryItem, Shop } from '@/types/index';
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
  resetFilters: () => void,
  syncTempWithApplied: () => void;    
}

const SearchFilterContext = createContext<SearchFilterContextType | null>(null);

export function SearchFilterProvider({ children } : { children: ReactNode }) { 
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [tempFilters, setTempFilters] = useState<SearchFilterParams>(INITIAL_FILTER_PARAMS);
  const [appliedFilters, setAppliedFilters] = useState<SearchFilterParams>(INITIAL_FILTER_PARAMS);
  const [dismissedIds, setDismissedIds] = useState<string[]>([]);
  const [historyList, setHistoryList] = useState<HistoryItem[]>([]);


  useEffect(() => {
    const savedHistory = getHistoryList();
    if (savedHistory && savedHistory.length > 0) {
      setHistoryList(savedHistory);
    }
  },[])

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
    const targetShop = finalLikedShops.find(shop => shop.id === shopId) || historyList.find((item) => item.shop.id === shopId)?.shop;

    if (!targetShop) return;

    const newFavorite = !targetShop.favorite;

    setFinalLikedShops((prev) => {
      const updated = prev.map((shop) => 
        shop.id === shopId ? { ...shop, favorite: newFavorite } : shop
      );
      saveLikedShop(updated); 
      return updated;
    });

   setHistoryList((prev) => {
      const updated = prev.map((item) =>
        item.shop.id === shopId
          ? { ...item, shop: { ...item.shop, favorite: newFavorite } }
          : item
      );
      saveHistoryList(updated); 
      return updated;
    });

    if (newFavorite) {
      setIsFavoriteShops((prev) => {
        if (prev.some((s) => s.id === shopId)) return prev;
        const updated = [...prev, { ...targetShop, favorite: true }];
        saveFavoriteShops(updated); 
        return updated;
      });
    } else {
      setIsFavoriteShops((prev) => {
        const updated = prev.filter((shop) => shop.id !== shopId);
        saveFavoriteShops(updated); 
        return updated;
      });
    }


  };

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
        historyList,
        setHistoryList,
        resetDismissedIds,
        resetFilters,         
        syncTempWithApplied, 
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
