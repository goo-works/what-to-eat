import { useState, useRef, useMemo } from 'react';
import type { Shop } from '@/types';
import { motion, animate, useMotionValue, useTransform } from 'framer-motion';
import { useShops } from '@/contexts/ShopsContext';
import { useSearchFilters } from '@/contexts/SearchFilterContext';
import { useScreen } from '@/contexts/ScreenContext';
import { SwipeCard } from '@/components/SwipeCard/SwipeCard';
import { Header } from '@/components/Header/Header';
import { Category } from '@/components/Category/Category';
import { BottomNavBar } from '@/components/BottomNavBar/BottomNavBar';
import { saveLikedShop, saveHistoryList } from '@/utils/swipeStorage'
import styles from '@/screens/Swipe/Swipe.module.css'; 
import ProgressBarCount from '@/components/ProgressBarCount/ProgressBarCount';
import { useUI } from '@/contexts/UIContext';
import { Tooltip } from '@/components/Tooltip/Tooltip';

type SwipeProps = {
  //スワイプが終わった後に呼び出すいいねしたお店
  onFinish: (likedShops: Shop[]) => void;
}

export default function Swipe({ onFinish }: SwipeProps) {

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

  return (

    <>

      <Header color="orange" />

        <Tooltip text="カテゴリーで絞る" isOpen={showAllTooltips} placement="bottom">
          <Category />
        </Tooltip>

        <div className={`${styles.cardContainer}`}>

          <>

          {remainingShops.length > 0 && (

            <> 
              <motion.div 
                key={firstCard.id}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDrag={(_, info) => {
                  if (info.offset.x > 40) {
                    setSwipeDirection('right');
                  } else if (info.offset.x < -40) {
                    setSwipeDirection('left');
                  } else {
                    setSwipeDirection('center');
                  }
                }}
                onDragEnd={(_, info) => {
                  if (info.offset.x > 100) {
                    handleSwipeAction('right', firstCard.id);
                  } else if (info.offset.x < -100) {
                    handleSwipeAction('left', firstCard.id);
                  } else {
                    setSwipeDirection('center');
                  }
                }}
                style={{ x: dragX, rotate: cardRotate }}
                className={`${styles.cardWrapper} ${styles.frontItem}`}>

                <SwipeCard shop={firstCard} isOpenDetail={showDetail} length={totalSwipeShops} />

              </motion.div>

              <div className={`${styles.cardWrapper} ${'backItem'}`}>

                {nextCards.map((item) => (
                  <SwipeCard key={item.id} shop={item} />
                ))}

              </div>
            
            </>

          ) }

           {remainingShops.length === 0 && !isFinished && (
              <>
              <div className={styles.exception}>
                <h2>
                  お店が見つかりませんでした。
                  <br />
                  距離やオプションを変更してください。
                </h2>
                <div className={styles.exceptionImg}>
                  <img src="/assets/cry-icon.svg" 
                  draggable={false}
                  onContextMenu={(e) => e.preventDefault()}
                  onMouseDown={(e) => e.preventDefault()}
                  alt="error" />
                </div>
              </div>
              </>
            )}

          </>

          {remainingShops.length !== 0 && (

            <>
              <div className={styles.actionButtons}>
                 <Tooltip text="スキップ" isOpen={showAllTooltips}>
                  <button 
                   className={`${styles.btnNope} ${swipeDirection === 'left' ? styles.activeNope : ''}`}
                    type="button"
                    //クリックして、お店データがあった時にバツの方になる
                    onClick={() => remainingShops[0] && handleSwipeAction('left', remainingShops[0].id)}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </button>
                </Tooltip>

                <Tooltip text="詳細情報" isOpen={showAllTooltips}>
                  <button className={styles.btnInfo} type="button" onClick={() => setShowDetail(!showDetail)}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="12" y1="16" x2="12" y2="12"></line>
                      <line x1="12" y1="8" x2="12.01" y2="8"></line>
                    </svg>
                  </button>
                </Tooltip>

                <Tooltip text="いいね" isOpen={showAllTooltips}>
                  <button 
                    className={`${styles.btnLike} ${swipeDirection === 'right' ? styles.activeLike : ''}`}
                    type="button"
                    //クリックして、お店データがあった時にいいねの方になる
                    onClick={() => remainingShops[0] && handleSwipeAction('right', remainingShops[0].id)}
                  >
                    <svg id="_レイヤー_2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12.33 11.23" width="20" height="20">
                      <g id="_レイヤー_1-2">
                        <path fill="var(--color-primary, #f86731)" d="M9.96.17c-1.35-.57-2.8.41-3.8,1.43C5.17.58,3.72-.4,2.37.17.47.96-.48,3.31.24,5.41c.72,2.1,5.91,5.81,5.92,5.82h0s0,0,0,0h0s0,0,0,0c.01,0,5.2-3.72,5.92-5.82.72-2.1-.23-4.44-2.13-5.24Z"/>
                      </g>
                    </svg>
                  </button>
                </Tooltip>
              </div>
              
              <ProgressBarCount current={totalSwipedCount} total={SWIPE_LIMIT} />
            
            </>

          ) }



        </div>

      <BottomNavBar />

    </>


    
  )
}