"use client";

import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import styles from '@/components/Category/Category.module.css';
import { categories } from '@/components/SearchOptions/SearchOptions'
import { useSearchFilters } from '@/contexts/SearchFilterContext';

//配列をtypeに変換する
type Genre = (typeof categories)[number];

export function Category() {

  //アクティブになっているタブ　デフォルトはすべて
  const [activeTab, setActiveTab] = useState<Genre>('すべて');
    
  const [nopeRef, setNopeRef] = useState<HTMLButtonElement | null>(null);

  const { appliedFilters, setAppliedFilters, resetDismissedIds } = useSearchFilters();


  const handleCategoryChange = (selectedCategory: string) => {
    setAppliedFilters({
      ...appliedFilters,
      category: selectedCategory
    });
    setActiveTab(selectedCategory)
    resetDismissedIds();
  }

  return (
    <div className={styles.root}>
      <Swiper
        slidesPerView="auto" 
        spaceBetween={10}    
        slidesOffsetBefore={20} 
        slidesOffsetAfter={20} 
        freeMode={true} 
        watchSlidesProgress={true}
        className={styles.tabs}
      >
        {categories.map((category, idx) => (
          <SwiperSlide key={idx}> 
            <button 
              type="button" 
              //渡ってきたactiveTabとカテゴリーを比較してtrueならactiveを足す。
              className={`${styles.tabItem} ${activeTab === category ? 'active' : ''}`}
              //クリックしたタブのカテゴリーを返す
              onClick={() => handleCategoryChange(category)}
            >
              {category}
            </button>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
