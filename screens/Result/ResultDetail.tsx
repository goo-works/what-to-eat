import { useState, useEffect } from "react";
import styles from '@/screens/Result/ResultDetail.module.css';
import type { Shop } from "@/types";
import { Icon } from '@/components/Icon';
import { useAuth } from '@/contexts/AuthContext';
import { useSearchFilters } from '@/contexts/SearchFilterContext';
import { useShops } from '@/contexts/ShopsContext';

type ResultDetailModalProps = {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  shopData?: Shop | null;
};

export default function ResultDetailModal({
  isOpen,
  setIsOpen,
  shopData
}: ResultDetailModalProps) {
  const [currentImageIdx, setCurrentImageIdx] = useState(0);

  const { isAuthenticated, setIsAuthModalOpen } = useAuth();
  const { toggleFavoriteStore, historyList } = useSearchFilters();
  const { finalLikedShops, setFinalLikedShops, setIsFavoriteShops } = useShops();

  // モーダルを開くたびに1枚目の画像に戻す
  useEffect(() => {
    if (isOpen) {
      setCurrentImageIdx(0);
    }
  }, [isOpen, shopData?.id]);

  if (!isOpen || !shopData) return null;

  // 最新のお気に入り状態を取得（ボタンを押した瞬間にハートの色が変わるようにする）
  const latestShop =
    finalLikedShops.find((s) => s.id === shopData.id) ||
    historyList.find((item) => item.shop.id === shopData.id)?.shop ||
    shopData;

  const images = shopData.image && shopData.image.length > 0
    ? shopData.image
    : ["https://unsplash.com"];

  const displayImage = images[currentImageIdx] || images[0];

  const handleNextImage = () => {
    if (images.length > 1) {
      setCurrentImageIdx((prev) => (prev + 1) % images.length);
    }
  };

  const handleFavoriteClick = () => {
    toggleFavoriteStore(
      shopData.id,
      isAuthenticated,
      () => setIsAuthModalOpen(true),
      finalLikedShops,
      setFinalLikedShops,
      setIsFavoriteShops
    );
  };

  const features: string[] = [];
  if (shopData.category) features.push(shopData.category);
  if (shopData.takeout) features.push("テイクアウト可");
  if (shopData.privateRooms) features.push("個室あり");
  if (shopData.parking) features.push("駐車場あり");
  if (shopData.goodForChildren) features.push("子連れ歓迎");
  if (shopData.openNow) features.push("営業中");

  return (
    <div className={styles.overlay} onClick={() => setIsOpen(false)}>
      <div className={styles.content} onClick={(e) => e.stopPropagation()}>
        
        {/* ヘッダー */}
        <div className={styles.header}>
          <button
            className={`${styles.iconBtn} ${styles.leftBtn}`}
            type="button"
            aria-label="戻る"
            onClick={() => setIsOpen(false)}
          >
            <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <h2>店舗詳細</h2>

          {/* 右上のお気に入りハートボタン */}
          <button
            className={`${styles.iconBtn} ${styles.rightBtn} ${latestShop.favorite ? styles.favoriteActive : ''}`}
            type="button"
            aria-label="お気に入り"
            onClick={handleFavoriteClick}
          >
            <svg
              xmlns="http://w3.org"
              viewBox="0 0 24 24"
              fill={latestShop.favorite ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>

        {/* ボディ */}
        <div className={styles.body}>
          <div className={styles.detailContainer}>
            
            {/* 画像エリア（タップで次の画像へ切り替え） */}
            <div className={styles.detailImageWrapper} onClick={handleNextImage}>
              <img
                src={displayImage}
                alt={shopData.name || "店舗画像"}
                className={styles.detailImage}
              />

              {images.length > 1 && (
                <div className={styles.imageDots} onClick={(e) => e.stopPropagation()}>
                  {images.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      aria-label={`画像 ${idx + 1}`}
                      className={`${styles.dot} ${idx === currentImageIdx ? styles.active : ''}`}
                      onClick={() => setCurrentImageIdx(idx)}
                    />
                  ))}
                </div>
              )}
            </div>

            <h1 className={styles.shopTitle}>{shopData.name || "店舗名未設定"}</h1>

            {/* 評価と価格（横並びバッジ） */}
            <div className={styles.shopSummary}>
              <span className={styles.summaryBadge}>
                <Icon type="star" className={styles.icon} />
                {shopData.rating !== undefined ? shopData.rating.toFixed(1) : "0.0"}
              </span>

              <span className={`${styles.summaryBadge} ${styles.metaInfo}`}>
                <Icon type="money" className={styles.icon} />
                {shopData.price ? `¥${shopData.price.toLocaleString()}〜` : "価格情報なし"}
              </span>
            </div>

            {/* 特徴タグ */}
            {features.length > 0 && (
              <div className={styles.tagContainer}>
                {features.map((tag, idx) => (
                  <span key={idx} className={styles.categoryTag}>
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* 営業時間・住所リスト */}
            <div className={styles.infoList}>
              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>
                  <Icon type="clock" className={styles.icon} />
                </span>
                <div className={styles.infoText}>
                  <span className={styles.infoLabel}>営業時間</span>
                  <span className={styles.infoValue}>
                    {shopData.openingHours && shopData.openingHours.length > 0
                      ? shopData.openingHours.join(" / ")
                      : "情報なし"}
                  </span>
                </div>
              </div>

              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>
                  <Icon type="pin" className={styles.icon} />
                </span>
                <div className={styles.infoText}>
                  <span className={styles.infoLabel}>住所</span>
                  <span className={styles.infoValue}>
                    {shopData.address || "住所情報なし"}
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* フッター */}
        <div className={styles.footer}>
          <button
            className={styles.primaryButton}
            type="button"
            onClick={() => setIsOpen(false)}
          >
            ここに決める！
          </button>
        </div>

      </div>
    </div>
  );
}
