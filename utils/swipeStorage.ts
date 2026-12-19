import type { HistoryItem, Shop } from '@/types/index'

const LIKED_SHOP_STORAGE_KEY = "likedShop"
const HISTORY_STORAGE_KEY = "swipeHistory"
const FAVORITE_SHOP_STORAGE_KEY = "favoriteShop"

export const saveLikedShop = (value: Shop[]): void => {

  if(typeof window === 'undefined') return ;
  
  localStorage.setItem(LIKED_SHOP_STORAGE_KEY, JSON.stringify(value))
}

export const getLikedShop = (): Shop[] | null => {

  if(typeof window === 'undefined') { return null; }

  const savedShop = localStorage.getItem(LIKED_SHOP_STORAGE_KEY)

  if(!savedShop) return null;

  try {
    return JSON.parse(savedShop) as Shop[]
  } catch (error) {
    console.error("ショップデータのパースに失敗しました",error);
    removeLikedShop()
    return null
  }
}

export const removeLikedShop = (): void => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(LIKED_SHOP_STORAGE_KEY)
}

export const saveHistoryList = (value: HistoryItem[]) : void => {
 if (typeof window === 'undefined') return;
localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(value))
}

export const getHistoryList = (): HistoryItem[] => {
  if(typeof window === 'undefined') return [];
  const saved = localStorage.getItem(HISTORY_STORAGE_KEY);
  if(!saved) return [];

  try {

    return JSON.parse(saved) as HistoryItem[]

  } catch (error) {
     console.error("履歴データのパースに失敗しました", error);
    removeHistoryList();
    return []
  }

}

export const removeHistoryList = (): void => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(HISTORY_STORAGE_KEY)
}

export const saveFavoriteShops = (value: Shop[]) : void  => {
  if(typeof window === 'undefined') return;
  localStorage.setItem(FAVORITE_SHOP_STORAGE_KEY, JSON.stringify(value))
}

export const getFavoriteShops = (): Shop[] => {
  if (typeof window === 'undefined') return[];
  const saved = localStorage.getItem(FAVORITE_SHOP_STORAGE_KEY);
  if(!saved) return [];
  try {
    return JSON.parse(saved) as Shop[]
  } catch (error) {
    console.error("お気に入りデータのパースに失敗しました", error);
    removeFavoriteShops();
    return [];
  }
}

export const removeFavoriteShops = (): void => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(FAVORITE_SHOP_STORAGE_KEY);
}