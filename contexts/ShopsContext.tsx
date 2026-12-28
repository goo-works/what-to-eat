"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Shop, HistoryItem } from '@/types/index';
import { MOCK_SHOPS } from '@/utils/mockData';
import {
  getLikedShop,
  getFavoriteShops,
  removeLikedShop,
  removeHistoryList,
  removeFavoriteShops,
} from '@/utils/swipeStorage';

type ShopsContextType = {
  shops: Shop[];
  setShops: React.Dispatch<React.SetStateAction<Shop[]>>;
  finalLikedShops: Shop[];
  setFinalLikedShops: React.Dispatch<React.SetStateAction<Shop[]>>;
  favoriteShops: Shop[];
  setIsFavoriteShops: React.Dispatch<React.SetStateAction<Shop[]>>;
  historyList: HistoryItem[];
  setHistoryList: React.Dispatch<React.SetStateAction<HistoryItem[]>>;
  loading: boolean;
  error: string | null;
  startSearch: () => Promise<Shop[]>;
  toggleFavorite: (id: string) => void;
  historyReset: () => void;
};

const ShopsContext = createContext<ShopsContextType | undefined>(undefined);

export const ShopsProvider = ({ children }: { children: React.ReactNode }) => {
  const [shops, setShops] = useState<Shop[]>(MOCK_SHOPS);
  const [finalLikedShops, setFinalLikedShops] = useState<Shop[]>([]);
  const [favoriteShops, setIsFavoriteShops] = useState<Shop[]>([]);
  const [historyList, setHistoryList] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const savedLiked = getLikedShop();
    if (savedLiked && savedLiked.length > 0) {
      setFinalLikedShops(savedLiked);
    }
    const savedFavorites = getFavoriteShops();
    if (savedFavorites && savedFavorites.length > 0) {
      setIsFavoriteShops(savedFavorites);
    }
  }, []);

  const startSearch = async (): Promise<Shop[]> => {
    setLoading(true);
    setError(null);
    try {
      return MOCK_SHOPS;
    } catch (err) {
      console.error("エラー:", err);
      setError('位置情報の取得に失敗しました。');
      return [];
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = (id: string) => {
    setFinalLikedShops((prev) =>
      prev.map((shop) =>
        shop.id === id ? { ...shop, favorite: !shop.favorite } : shop
      )
    );

    setHistoryList((prev) =>
      prev.map((item) =>
        item.shop.id === id
          ? {
              ...item,
              shop: {
                ...item.shop,
                favorite: !item.shop.favorite,
              },
            }
          : item
      )
    );

    setShops((prev) =>
      prev.map((shop) =>
        shop.id === id ? { ...shop, favorite: !shop.favorite } : shop
      )
    );

    setIsFavoriteShops((prev) => {
      const exists = prev.some((shop) => shop.id === id);
      if (exists) {
        return prev.filter((shop) => shop.id !== id);
      } else {
        const target = shops.find((shop) => shop.id === id);
        return target ? [...prev, { ...target, favorite: true }] : prev;
      }
    });
  };

  const historyReset = () => {
    setFinalLikedShops([]);
    setIsFavoriteShops([]);
    setHistoryList([]);
    setShops((prev) => prev.map((shop) => ({ ...shop, favorite: false })));
    removeLikedShop();
    removeHistoryList();
    removeFavoriteShops();
  };

  return (
    <ShopsContext.Provider
      value={{
        shops,
        setShops,
        finalLikedShops,
        setFinalLikedShops,
        favoriteShops,
        setIsFavoriteShops,
        historyList,
        setHistoryList,
        loading,
        error,
        startSearch,
        toggleFavorite,
        historyReset,
      }}
    >
      {children}
    </ShopsContext.Provider>
  );
};

export const useShops = () => {
  const context = useContext(ShopsContext);
  if (!context) {
    throw new Error('useShops は ShopsProvider の中で呼び出す必要があります。');
  }
  return context;
};
