"use client";

import { createContext, useContext, useState } from "react";
import type { Screen } from '@/types';
import type { LoadingType } from '@/types/index';
import { useShops } from '@/contexts/ShopsContext';
import { removeLikedShop } from '@/utils/swipeStorage';
import { useSearchFilters } from '@/contexts/SearchFilterContext';

type ScreenContextType = {
  screen: Screen;
  setScreen: (screen: Screen) => void
  toSearch: () => void
  isFinished: boolean
  setIsFinished: React.Dispatch<React.SetStateAction<boolean>>;
  currentLoadingType: LoadingType;
  setCurrentLoadingType: React.Dispatch<React.SetStateAction<LoadingType>>;
}

export const ScreenContext = createContext<ScreenContextType | null>(null);

type ScreenContextProps = {
  children: React.ReactNode
}

export function ScreenProvider( { children } : ScreenContextProps) {
  const [screen, setScreen] = useState<Screen>('start');
  
  //スワイプが終了したか
  const [isFinished, setIsFinished] = useState<boolean>(false)

  const { setFinalLikedShops, startSearch } = useShops();
  const { resetDismissedIds } = useSearchFilters()

  //ローディング画面の種類
  const [currentLoadingType, setCurrentLoadingType] = useState<LoadingType>('search');

  const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
  
  const toSearch = async () => {
  // 1. まずアニメーションを開始
  setIsFinished(true);

  // 2. 1秒間（1000ms）じっと待つ（ここでアニメーションが流れる）
  await sleep(1000);

  // 3. 1秒経ったらアニメーションフラグを落とす
  setIsFinished(false);

  // 4. そのまま続けてクリーンアップとローディング処理を実行（もう一度待つ必要なし！）
  setFinalLikedShops([]);
  removeLikedShop();
  resetDismissedIds();
  setCurrentLoadingType('search');
  setScreen('loading'); 

  // 5. お店を検索
  await startSearch();

  // 6. ローディング画面を2秒間見せる
  await sleep(2000);

  // 7. スワイプ画面へ移行
  setScreen('search');
};


  return (
    <ScreenContext.Provider
      value={{ 
        screen,
        setScreen,
        toSearch,
        isFinished,
        setIsFinished,
        currentLoadingType,
        setCurrentLoadingType
       }} 
    >
      {children}
    </ScreenContext.Provider>
  )
}

export function useScreen() {
  const context = useContext(ScreenContext);
  if (!context) throw new Error('useScreen は ScreenProvider の中で使ってください');
  return context;
}