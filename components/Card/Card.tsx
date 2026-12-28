import styles from '@/components/Card/Card.module.css'; 
import { Icon } from "@/components/Icon";
import type { Shop } from '@/types';

type CardProps = {
  shop: Shop
  cardClick: (id: string) => void
  handleButtonClick: (e: React.MouseEvent<HTMLButtonElement>, id: string) => void;
  date?: string
}

export function Card( {shop, cardClick, handleButtonClick, date} : CardProps) {
  return (
    <div key={shop.id} className={styles.shopCard} onClick={() => cardClick(shop.id)}>
      <div className={styles.shopImage}>
        <span className={`${styles.shopOpen} ${shop.openNow ? styles.isOpen : ''}`}>{shop.openNow ? "営業中" : "営業時間外"}</span>
        <img
          src={Array.isArray(shop.image) ? shop.image[0] : shop.image}
          alt={shop.name}
          draggable={false}
          onContextMenu={(e) => e.preventDefault()}
          onMouseDown={(e) => e.preventDefault()}
        />
        <span className="date">{date}</span>
      </div>

      <div className={styles.shopInfo}>
        <h3>{shop.name}</h3>

        <div className={styles.metaGroup}>
          <span className="tag-rating">
            <Icon type="star" className={styles.optionIcon} />
            {shop.rating}
          </span>

          <span className="tag-price">
            <Icon type="money" className={styles.optionIcon} />
            {shop.price?.toLocaleString() ?? 0}円〜
          </span>

          <span className="tag-place">
            <Icon type="walking" className={styles.optionIcon} />
            徒歩10分
          </span>
        </div>

        <button
          type="button"
          className={`${styles.favoriteButton} ${shop.favorite ? styles.active : ''}`}
          onClick={(e) => handleButtonClick(e, shop.id)}
          aria-label={shop.favorite ? "お気に入りから削除" : "お気に入りに追加"}
          aria-pressed={shop.favorite}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M20.84 4.61C19.77 3.54 18.35 3 16.93 3C15.51 3 14.09 3.54 13.02 4.61L12 5.63L10.98 4.61C8.74 2.37 5.1 2.37 2.86 4.61C0.62 6.85 0.62 10.49 2.86 12.73L12 21.87L21.14 12.73C23.38 10.49 23.38 6.85 21.14 4.61H20.84Z"
              fill="currentColor"
            />
          </svg>
        </button>

      </div>
    </div>
  )
}