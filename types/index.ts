// 1. 飲食店のデータ構造
export type Shop = {
  id: string;
  name: string;
  image: string[]; 
  category: string;
  address: string;
  rating: number;
  price: number;
  distance: number;
  openNow: boolean;
  openingHours: string[];
  mapUrl: string;
  takeout: boolean;      
  privateRooms: boolean;  
  parking: boolean;       
  goodForChildren: boolean; 
  favorite: boolean;
}

// 2. 共通のAPIレスポンスの型定義
type SuccessResponse<T> = {
  data: T;
  success: true;
};

type ErrorResponse = {
  success: false;
  error: string;
};

// 成功か失敗のどちらかが入る汎用的な型
export type ApiResponse<T> = SuccessResponse<T> | ErrorResponse;


export type Screen = 'start' | 'loading' | 'search' | 'result' | 'history' | 'mypage' | 'account' | 'terms' | 'privacy' ;

export type LoadingType = 'search' | 'match' 

export type User = {
  userId : string
  email: string
}

export const INITIAL_USER_CONFIG: User = {
  userId: (typeof window !== 'undefined' && window.crypto?.randomUUID)
    ? window.crypto.randomUUID().slice(0, 8)
    : Math.random().toString(36).substring(2, 10),
  email: ""
}

export type HistoryItem = {
  shop: Shop;
  swipedAt: Date;
  direction: 'left' | 'right';
}

