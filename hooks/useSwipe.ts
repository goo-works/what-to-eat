import type { Shop } from '@/types';
import { useScreen } from "@/contexts/ScreenContext";
import { useSearchFilters } from "@/contexts/SearchFilterContext";
import { useShops } from "@/contexts/ShopsContext";
import { useUI } from "@/contexts/UIContext";
import { saveHistoryList, saveLikedShop } from "@/utils/swipeStorage";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useMemo, useRef, useState } from "react";

type SwipeProps = {
  //スワイプが終わった後に呼び出すいいねしたお店
  onFinish: (likedShops: Shop[]) => void;
}

export function useSwipe({ onFinish } :  SwipeProps) {

  const { shops, finalLikedShops, setFinalLikedShops, setHistoryList } = useShops();
  const { appliedFilters, dismissedIds, setDismissedIds } = useSearchFilters();
  const [showDetail, setShowDetail] = useState<boolean>(false); 
  const { isFinished, setIsFinished } = useScreen();

  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | 'center' | null>(null);
  const isAnimatingRef = useRef(false);

  const dragX = useMotionValue(0); 
  const cardRotate = useTransform(dragX, [-200, 200], [-15, 15]);

  const { showAllTooltips } = useUI(); 

  const optionFilteredShops = useMemo(() => {
    return shops.filter((shop) => {

      const shopDistance = shop.distance / 1000

      // // 1. 距離のフィルター
      if (shopDistance > appliedFilters.distance) return false;

      // // 2. 営業中のフィルター
      if (appliedFilters.isOpenOnly && !shop.openNow) return false;

      // // 3. カテゴリーのフィルター
      if (appliedFilters.category !== "すべて" && shop.category !== appliedFilters.category) return false;

      // // 4. 評価（rating）のフィルター ★修正：価格と切り離し、正しく数値を判定
      if (appliedFilters.rating !== "指定なし") {
        // "4.0以上" という文字列から 4.0 を抽出して数値化
        const minRating = parseFloat(appliedFilters.rating); 
        if (shop.rating < minRating) return false;
      }

      // // 5. 金額（price）のフィルター ★修正：独立した条件に変更
      if (appliedFilters.price !== "指定なし") {
        const p = appliedFilters.price;
        if (p === "〜1,000円" && shop.price > 1000) return false;
        if (p === "1,000〜2,000円" && (shop.price < 1000 || shop.price > 2000)) return false;
        if (p === "2,000〜3,000円" && (shop.price < 2000 || shop.price > 3000)) return false;
        if (p === "3,000〜5,000円" && (shop.price < 3000 || shop.price > 5000)) return false;
        if (p === "5,000円〜" && shop.price < 5000) return false;
      }

      // // 6. その他のオプションフィルター
      if (appliedFilters.takeout && !shop.takeout) return false;
      if (appliedFilters.privateRooms && !shop.privateRooms) return false;
      if (appliedFilters.parking && !shop.parking) return false;
      if (appliedFilters.goodForChildren && !shop.goodForChildren) return false;

      return true;
    });
  }, [shops, appliedFilters]);

  const remainingShops = useMemo(() => {
    return optionFilteredShops.filter(shop => !dismissedIds.includes(shop.id));//useMemoでdismissedIdsの値が変わった時だけ値を再記録 
  },[optionFilteredShops, dismissedIds]);

  const handleSwipeAction = async (direction: 'left' | 'right', shopId: string) => {

    if(isAnimatingRef.current) return;

    //一番手前にあるお店
    const activeShop = remainingShops[0];
    //お店がない場合は終了する
    if (!activeShop) return;  

    isAnimatingRef.current = true;
    setSwipeDirection(direction);

    //rightだった場合は800pxにして飛ばす
    const flyTo = direction === 'right' ? 800 : -800;
    //duration0.3で終わるまで停止する
    await animate(dragX, flyTo, { duration: 0.4 });
    
    //いいねの時はすでにあるいいねに追加する
    if (direction === 'right') {
      setFinalLikedShops((prev) => {
        const update = [...prev, activeShop]
        saveLikedShop(update)
        return update
      }    
    );
    }

    setHistoryList((prev) => {
      const update = [
        { shop: activeShop,
        swipedAt: new Date(),
        direction: direction},
        ...prev
      ]
      saveHistoryList(update)
      return update
    })

    dragX.set(0);
    setSwipeDirection('center');

    //すでにすワイプ済みに追加する
    setDismissedIds((prev) => [...prev, shopId]); 

    //最後のお店だった時
    if (remainingShops.length === 1 || totalSwipedCount >= SWIPE_LIMIT) {
      //最後の時に全て終了したフラグをtrueにする
      setIsFinished(true)
      //1秒後にonFinishに最終的ないいねしたお店を渡す
      setTimeout(() => {
        if (direction === 'right') {
          const update = [...finalLikedShops, activeShop]
          setFinalLikedShops(update)
          onFinish(update);
        } else {
      //1秒後にonFinishに最終的ないいねしたお店を渡す
          setFinalLikedShops(finalLikedShops)
          onFinish(finalLikedShops);
        }
      }, 1000);
    }

    setTimeout(() => {
      isAnimatingRef.current = false;
    }, 50);

  };

  const totalSwipedCount = dismissedIds.length;
  const totalSwipeShops =  optionFilteredShops.length
  const SWIPE_LIMIT = totalSwipeShops < 10 ? totalSwipeShops : 10;

  const firstCard = remainingShops[0];
  const nextCards = remainingShops.slice(1);


  return {
    showAllTooltips,
    remainingShops,
    isFinished,
    swipeDirection,
    handleSwipeAction,
    setSwipeDirection,
    setShowDetail,
    showDetail,
    totalSwipedCount,
    SWIPE_LIMIT,
    firstCard,
    nextCards,
    totalSwipeShops,
    motion,
    dragX,
    cardRotate
  }
}