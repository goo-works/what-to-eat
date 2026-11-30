import type { Shop } from '@/types/index'

const LIKED_SHOP_STORAGE_KEY = "likedShop"

export const saveLikedShop = (value: Shop[]): void => {

    if(typeof window === 'undefined') {
    return ;
  }
  
  localStorage.setItem(LIKED_SHOP_STORAGE_KEY, JSON.stringify(value))
}

export const getLikedShop = (): Shop[] | null => {

  if(typeof window === 'undefined') {
    return null;
  }

  const savedShop = localStorage.getItem(LIKED_SHOP_STORAGE_KEY)

  if(!savedShop) {
    return null
  }

  try {
    return JSON.parse(savedShop) as Shop[]
  } catch (error) {
    console.error("ショップデータのパースに失敗しました",error);
    removeLikedShop()
    return null
  }
}

export const removeLikedShop = (): void => {
  localStorage.removeItem(LIKED_SHOP_STORAGE_KEY)
}