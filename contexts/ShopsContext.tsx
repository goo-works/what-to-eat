"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Shop } from '@/types/index';
import { MOCK_SHOPS } from '@/utils/mockData';
import { getLikedShop, getFavoriteShops } from '@/utils/swipeStorage';

// 1. Contextの型定義（中身は現在のリターン値と同じ）
type ShopsContextType = {
  shops: Shop[];
  setShops: React.Dispatch<React.SetStateAction<Shop[]>>;
  finalLikedShops: Shop[];
  setFinalLikedShops: React.Dispatch<React.SetStateAction<Shop[]>>;
  favoriteShops: Shop[];
  setIsFavoriteShops: React.Dispatch<React.SetStateAction<Shop[]>>;
  loading: boolean;
  error: string | null;
  startSearch: () => Promise<Shop[]>;
};

const ShopsContext = createContext<ShopsContextType | undefined>(undefined);

// 2. 親玉となる Provider コンポーネント
export const ShopsProvider = ({ children }: { children: React.ReactNode }) => {
  // 💡 あなたが書いたステートとロジックをそのままここに引っ越し！
  const [shops, setShops] = useState<Shop[]>(MOCK_SHOPS);
  const [finalLikedShops, setFinalLikedShops] = useState<Shop[]>([]);
  const [favoriteShops, setIsFavoriteShops] = useState<Shop[]>([]);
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
      return MOCK_SHOPS; // (実際の位置情報・API処理)
    } catch (err) {
      console.error("エラー:", err);
      setError('位置情報の取得に失敗しました。');
      return [];
    } finally {
      setLoading(false);
    }
  };

  return (
    <ShopsContext.Provider value={{
      shops, setShops,
      finalLikedShops, setFinalLikedShops,
      favoriteShops, setIsFavoriteShops,
      loading, error, startSearch
    }}>
      {children}
    </ShopsContext.Provider>
  );
};

// 3. 呼び出し用のカスタムフック（コンポーネント側は今まで通りの使い心地）
export const useShops = () => {
  const context = useContext(ShopsContext);
  if (!context) {
    throw new Error('useShops は ShopsProvider の中で呼び出す必要があります。');
  }
  return context;
};
