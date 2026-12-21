"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Shop, HistoryItem } from '@/types/index';
import { MOCK_SHOPS } from '@/utils/mockData';
import { getLikedShop, getFavoriteShops, removeLikedShop, removeHistoryList, removeFavoriteShops } from '@/utils/swipeStorage';

type ShopsContextType = {
  shops: Shop[]; //全てのお店データ モックアップだったりfirebaseStoreに保存した内容
  setShops: React.Dispatch<React.SetStateAction<Shop[]>>; //shopsの関数
  finalLikedShops: Shop[];//いいねしたお店
  setFinalLikedShops: React.Dispatch<React.SetStateAction<Shop[]>>;//finalLikedShopsの関数
  favoriteShops: Shop[];//お気に入りのお店
  setIsFavoriteShops: React.Dispatch<React.SetStateAction<Shop[]>>;//favoriteShopsお気に入りのお店
  historyList: HistoryItem[];
  setHistoryList: React.Dispatch<React.SetStateAction<HistoryItem[]>>;
  loading: boolean;
  error: string | null;
  startSearch: () => Promise<Shop[]>;
  toggleFavorite: (id: string) => void; 
  historyReset: () => void
};

const ShopsContext = createContext<ShopsContextType | undefined>(undefined);

// 2. 親玉となる Provider コンポーネント
export const ShopsProvider = ({ children }: { children: React.ReactNode }) => {
  // 💡 あなたが書いたステートとロジックをそのままここに引っ越し！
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
      return MOCK_SHOPS; // (実際の位置情報・API処理)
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
      ?  {
        ...item,
        shop: {
          ...item.shop,
          favorite: !item.shop.favorite,
        }
      } : item
    )
    )

    setShops((prev) => 
      prev.map((shop) => 
      shop.id === id ? { ...shop, favorite: !shop.favorite } : shop
      )
    )

  }

  const historyReset = () => {
    removeLikedShop();
    removeHistoryList();
    removeFavoriteShops();
  }

  return (
    <ShopsContext.Provider value={{
      shops, setShops,
      finalLikedShops, setFinalLikedShops,
      favoriteShops, setIsFavoriteShops,
      historyList, setHistoryList,
      loading, error, startSearch,
      toggleFavorite,
      historyReset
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
