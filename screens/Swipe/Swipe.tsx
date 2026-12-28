import type { Shop } from '@/types';
import { SwipeCard } from '@/components/SwipeCard/SwipeCard';
import { Header } from '@/components/Header/Header';
import { Category } from '@/components/Category/Category';
import { BottomNavBar } from '@/components/BottomNavBar/BottomNavBar';
import styles from '@/screens/Swipe/Swipe.module.css'; 
import ProgressBarCount from '@/components/ProgressBarCount/ProgressBarCount';
import { Tooltip } from '@/components/Tooltip/Tooltip';
import { useSwipe } from '@/hooks/useSwipe';

type SwipeProps = {
  //スワイプが終わった後に呼び出すいいねしたお店
  onFinish: (likedShops: Shop[]) => void;
}

export default function Swipe({ onFinish } :  SwipeProps) {

  const {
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
  } = useSwipe({ onFinish });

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