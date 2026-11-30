import { useState } from "react";

import styles from '@/screens/Result/ResultDetail.module.css';

import type { Shop } from "@/types";
import { Icon } from '@/components/Icon';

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

  const [isFavorite, setIsFavorite] = useState(true);

  if (!isOpen) return null;

  const displayImage =
    shopData?.image && shopData.image.length > 0
      ? shopData.image[0]
      : "https://unsplash.com";

  const features: string[] = [];

  if (shopData?.category) features.push(shopData.category);
  if (shopData?.takeout) features.push("テイクアウト可");
  if (shopData?.privateRooms) features.push("個室あり");
  if (shopData?.parking) features.push("駐車場あり");
  if (shopData?.goodForChildren) features.push("子連れ歓迎");
  if (shopData?.openNow) features.push("営業中");

  return (
    <div
      className={styles.overlay}
      onClick={() => setIsOpen(false)}
    >
      <div
        className={styles.content}
        onClick={(e) => e.stopPropagation()}
      >

        <div className={styles.header}>

          <button
            className={styles.iconBtn}
            type="button"
            aria-label="戻る"
            onClick={() => setIsOpen(false)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <h2>店舗詳細</h2>

        </div>

        <div className={styles.body}>

          <div className={styles.detailContainer}>

            <div className={styles.detailImageWrapper}>

              <img
                src={displayImage}
                alt={shopData?.name || "店舗画像"}
                className={styles.detailImage}
              />

              {shopData?.image && shopData.image.length > 1 && (
                <div className={styles.imageDots}>
                  {shopData.image.map((_, idx) => (
                    <span
                      key={idx}
                      className={`${styles.dot} ${
                        idx === 0 ? styles.active : ''
                      }`}
                    />
                  ))}
                </div>
              )}

            </div>

            <h1 className={styles.shopTitle}>
              {shopData?.name || "店舗名未設定"}
            </h1>

            <div className={styles.shopSummary}>

              <div className={styles.summaryRow}>
                <span className={styles.ratingScore}>
                  <Icon type={"star"} className={styles.icon} /> {shopData?.rating !== undefined
                    ? shopData.rating.toFixed(1)
                    : "0.0"}
                </span>
              </div>

              <div className={`${styles.summaryRow} ${styles.metaInfo}`}>
                <span>
                  <Icon type={"money"} className={styles.icon} /> {shopData?.price
                    ? `¥${shopData.price.toLocaleString()}〜`
                    : "価格情報なし"}
                </span>
              </div>

            </div>

            <div className={styles.tagContainer}>
              {features.map((tag, idx) => (
                <span
                  key={idx}
                  className={styles.categoryTag}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className={styles.infoList}>

              <div className={styles.infoItem}>

                <span className={styles.infoIcon}>
                  <Icon type="clock" className={styles.icon} />
                </span>

                <div className={styles.infoText}>
                  <span className={styles.infoLabel}>
                    営業時間
                  </span>

                  <span className={styles.infoValue}>
                    {shopData?.openingHours &&
                    shopData.openingHours.length > 0
                      ? shopData.openingHours.join(", ")
                      : "情報なし"}
                  </span>
                </div>

              </div>

              <div className={styles.infoItem}>

                <span className={styles.infoIcon}>
                  <Icon type="pin" className={styles.icon} />
                </span>

                <div className={styles.infoText}>
                  <span className={styles.infoLabel}>
                    住所
                  </span>

                  <span className={styles.infoValue}>
                    {shopData?.address || "住所情報なし"}
                  </span>
                </div>

              </div>

            </div>

          </div>

        </div>

        <div className={styles.footer}>
          <button
            className={styles.primaryButton}
            type="button"
          >
            ここに決める！
          </button>
        </div>

      </div>
    </div>
  );
}