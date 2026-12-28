"use client";

import { useRef, useState } from "react"; 
import type { Shop } from "@/types";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@/components/Icon";
import styles from '@/components/SwipeCard/SwipeCard.module.css';

type SwipeCardProps = {
  shop: Shop;
  handleSwipe?: (direction: "left" | "right") => Promise<void> | void;
  isNext?: boolean;
  likeOpacity?: any;
  nopeOpacity?: any;
  likeButtonOpacity?: any;
  nopeButtonOpacity?: any;
  likeScale?: any;
  nopeScale?: any;
  undo?: () => void;
  isOpenDetail?: boolean;
  length?: number;
};

export function SwipeCard({
  shop,
  isOpenDetail = false,
  length
}: SwipeCardProps) {

  const images = Array.isArray(shop.image) ? shop.image : [shop.image];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const pointerStart = useRef({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);

  const handlePointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest(`.${styles.textBottom}`)) {
      return;
    }
    
    pointerStart.current = { x: e.clientX, y: e.clientY };
    isDraggingRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (pointerStart.current.x === 0 && pointerStart.current.y === 0) return;

    const moveX = Math.abs(e.clientX - pointerStart.current.x);
    const moveY = Math.abs(e.clientY - pointerStart.current.y);

    if (moveX > 5 || moveY > 5) {
      isDraggingRef.current = true;
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    pointerStart.current = { x: 0, y: 0 };

    if ((e.target as HTMLElement).closest(`.${styles.textBottom}`)) {
      return;
    }

    if (!isDraggingRef.current) {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }
  };

  return (
    <div 
    className={`${'swipe-card'} ${length === 1 ? "only" : ""}`} 
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      style={{ touchAction: "none" }}
    >
      <div className={styles.imageWrapper}>

        <img
        //最初は0から始まりhandleImageClickで1される　
          src={images[currentImageIndex]} 
          alt={shop.name}
          className={styles.mainImage}
          draggable={false}
          onContextMenu={(e) => e.preventDefault()}
          onMouseDown={(e) => e.preventDefault()}
          decoding="async" 
        />

        <div className={styles.indicators}>
          {images.map((_, index) => {
            //一枚の場合はインジケータの表示なし
            if(images.length === 1) {
              return
            } else {
              //一枚以外の場合はインジケーターを表示
              return (
              <div
                key={index}
                className={`${styles.indicatorBar} ${
                  index === currentImageIndex ? styles.active : ""
                }`}
              />
              )
            }
          }
          )}
        </div>

        <div className={styles.infoOverlay}>
          <h2 className={styles.shopName}>{shop.name}</h2>

          <div className={styles.metaRow}>
            <span>
              <Icon type="pin" className={styles.icon} />
              {/* 距離 */}
              {shop.distance}m
            </span>
          </div>

          <div className={styles.tagsRow}>
            <span className={styles.tagRating}>
              <Icon type="star" className={styles.icon} />
              {/* 星評価 */}
              {shop.rating}
            </span>

            <span className={styles.tagPrice}>
              <Icon type="money" className={styles.icon} />
              {/* 料金 */}
              {shop.price.toLocaleString()}円〜
            </span>

            <span className={styles.tagCategory}>
              <Icon type="cutlery" className={styles.icon} />
              {/* カテゴリー */}
              {shop.category}
            </span>
          </div>

          {/* アニメーションで消えるようにする */}
            <AnimatePresence>
              {isOpenDetail && (
                <motion.div
                  className={styles.textBottom}
                  initial={{ height: 0, opacity: 0, padding: 0, margin: 0, }}
                  animate={{ height: "auto", opacity: 1, padding: "10px 0 0", margin: "10px 0 0" }}
                  exit={{ height: 0, opacity: 0, padding: 0, margin: 0,}}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                 
                  <div className={styles.timeSection}>
                    <div className={styles.metaRow}>
                      <span>
                        <svg 
                          className={styles.icon} 
                          width="24" 
                          height="24" 
                          viewBox="0 0 24 24" 
                          fill="none" 
                          xmlns="http://w3.org" 
                          aria-hidden="true"
                        >
                          <circle cx="12" cy="12" r="9" stroke="var(--color-primary)" strokeWidth="2"></circle>
                          <path d="M12 7V12L15.5 14" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                        </svg>
                        営業時間:
                      </span>
                    </div>
                    
                    <div className={styles.timeList}>
                      {shop.openingHours.map((item, index) => (
                        <span key={index} className={styles.timeItem}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <a
                    className={styles.googleMapButton}
                    href={shop.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Google Mapへ
                  </a>
                </motion.div>
              )}
            </AnimatePresence>



        </div>
      </div>
    </div>
  );
}
