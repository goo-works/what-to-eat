import { Icon } from "@/components/Icon";
import styles from '@/components/SearchOptions/SearchOptions.module.css';
import { INITIAL_FILTER_PARAMS, type SearchFilterParams } from "@/contexts/SearchFilterContext";

type SearchOptionsProps = {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  filters: SearchFilterParams;
  setFilters: React.Dispatch<React.SetStateAction<SearchFilterParams>>;
  onSubmit: () => void
}

export const categories = ["すべて", "和食", "洋食", "イタリアン", "中華", "ラーメン", "カフェ", "焼肉", "居酒屋", "アジア・エスニック", "その他"];

export default function SearchOptions({ isMenuOpen, setIsMenuOpen, filters, setFilters, onSubmit }: SearchOptionsProps) {
  const prices = ["指定なし", "〜1,000円", "1,000〜2,000円", "2,000〜3,000円", "3,000〜5,000円", "5,000円〜"];
  const ratings = ["指定なし", "3.0以上", "3.5以上", "4.0以上", "4.5以上"];

  // ★改善：すべての条件をまとめて初期化するボタンをヘッダーなどに追加したい場合用
  const handleAllReset = () => {
    setFilters(INITIAL_FILTER_PARAMS);
  };

  // ★修正：距離だけを個別に初期値に戻す
  const handleDistanceReset = () => {
    setFilters((prev) => ({ ...prev, distance: INITIAL_FILTER_PARAMS.distance }));
  };

  if (!isMenuOpen) return null;

  return (
    <div className={styles.overlay} onClick={() => setIsMenuOpen(false)}>
      <div className={styles.content} onClick={(e) => e.stopPropagation()}>
        
        {/* ヘッダー */}
        <div className={styles.header}>
          <h2>検索オプション</h2>

          <button className={styles.closeButton} onClick={() => setIsMenuOpen(false)}>✕</button>
        </div>

        {/* コンテンツ */}
        <div className={styles.body}>

          <div className={styles.resetLinkOuter}>
            <button className={styles.resetLink} onClick={handleAllReset}>リセット</button>

          </div>

          {/* 距離 */}
          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.title}>
                <Icon type="pin" className={styles.optionIcon} />
                距離
              </span>
            </div>

            <div className={styles.sliderWrapper}>
              <div className={styles.sliderCurrent}>
                現在地から <span>{filters.distance} km</span> 以内
              </div>
              <input
                type="range"
                min="1"
                max="20"
                value={filters.distance}
                onChange={(e) => setFilters((prev) => ({ ...prev, distance: Number(e.target.value) }))}
                className={styles.slider}
              />
              <div className={styles.sliderLabels}>
                <span>1km</span>
                <span>20km</span>
              </div>
            </div>
          </div>

          {/* 営業中 */}
          <div className={`${styles.section} ${styles.toggleSection}`}>
            <span className={styles.title}>
              <Icon type="clock" className={styles.optionIcon} />
              営業中
            </span>
            <label className={styles.toggleSwitch}>
              <input
                type="checkbox"
                checked={filters.isOpenOnly}
                onChange={(e) => setFilters((prev) => ({...prev, isOpenOnly: e.target.checked}))}
              />
              <span className={`${styles.toggleSlider} ${styles.round}`} />
            </label>
          </div>
          <p className={styles.toggleDesc}>営業中のお店のみ表示</p>

          {/* カテゴリー */}
          <div className={styles.section}>
            <span className={styles.title}>
              <Icon type="cutlery" className={styles.optionIcon} />
              {/* ★修正：現状の実装（単一選択）に合わせて「（複数選択可）」を削除 */}
              カテゴリー
            </span>
            <div className={styles.gridButtons}>
              {categories.map((item) => (
                <button
                  key={item}
                  className={`${styles.gridButton} ${filters.category === item ? styles.active : ''}`}
                  onClick={() => setFilters((prev) => ({...prev, category: item}))}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* 金額 */}
          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.title}>
                <Icon type="money" className={styles.optionIcon} />
                金額 <span className={styles.subTitle}>（1人あたり予算）</span>
              </span>
            </div>
            <div className={`${styles.gridButtons} ${styles.col2}`}>
              {prices.map((item) => (
                <button
                  key={item}
                  className={`${styles.gridButton} ${filters.price === item ? styles.active : ''}`}
                  onClick={() => setFilters((prev) => ({...prev, price: item}))}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* 評価 */}
          <div className={styles.section}>
            <span className={styles.title}>
              <Icon type="star" className={styles.optionIcon} />
              評価
            </span>
            <div className={`${styles.gridButtons} ${styles.col3}`}>
              {ratings.map((item) => (
                <button
                  key={item}
                  className={`${styles.gridButton} ${filters.rating === item ? styles.active : ''}`}
                  onClick={() => setFilters((prev) => ({...prev, rating: item})) }
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* その他の条件 */}
          <div className={styles.section}>
            <span className={styles.title}>
              <Icon type="cutlery" className={styles.optionIcon} />
              その他の条件
            </span>
            <div className={styles.checkboxGroup}>
              <label>
                <input 
                  type="checkbox" 
                  checked={filters.takeout}
                  onChange={(e) => setFilters((prev) => ({...prev, takeout: e.target.checked}))}
                />
                テイクアウト可
              </label>
              <label>
                <input 
                  type="checkbox" 
                  checked={filters.privateRooms}
                  onChange={(e) => setFilters((prev) => ({...prev, privateRooms: e.target.checked}))}
                />
                個室あり
              </label>
              <label>
                <input 
                  type="checkbox" 
                  checked={filters.parking}
                  onChange={(e) => setFilters((prev) => ({...prev, parking: e.target.checked}))}
                />
                駐車場あり
              </label>
              <label>
                <input 
                  type="checkbox" 
                  checked={filters.goodForChildren}
                  onChange={(e) => setFilters((prev) => ({...prev, goodForChildren: e.target.checked}))}
                />
                子連れ歓迎
              </label>
            </div>
          </div>

        </div>

        {/* フッター */}
        <div className={styles.footer}>
          <button className={styles.submitButton} onClick={onSubmit}>
            この条件で検索する
          </button>
        </div>

      </div>
    </div>
  );
}
