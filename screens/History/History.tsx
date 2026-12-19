import { useEffect, useMemo, useState } from "react";
import { useUI } from '@/contexts/UIContext'
import { useAuth } from '@/contexts/AuthContext';
import { useSearchFilters } from '@/contexts/SearchFilterContext'; 
import { useShops } from '@/contexts/ShopsContext';
import { BottomNavBar } from "@/components/BottomNavBar/BottomNavBar";
import { Header } from '@/components/Header/Header';
import styles from '@/screens/History/History.module.css'; 
import ResultDetailModal from '@/screens/Result/ResultDetail';
import { Title } from "@/components/Title/Title";
import { Card } from '@/components/Card/Card';
import type { Shop } from '@/types';

export default function History() {

  const { finalLikedShops, setFinalLikedShops, setIsFavoriteShops } = useShops();

  const { isAuthenticated, setIsAuthModalOpen } = useAuth();
  const { toggleFavoriteStore } = useSearchFilters(); 
  const { historyList, setHistoryList } = useSearchFilters();
  const { formatDate } = useUI();
  const [activeTab, setActiveTab] = useState<'all' | 'yep' | 'nope'>('all');
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedShop, setSelectedShop] = useState<Shop | null>(null);

  useEffect(() => {

    

  },[activeTab])

  const displayShops = useMemo(() => {

    let shops: Shop[] = [];

    switch (activeTab) {
      case 'all':
        shops = historyList.map((item) => item.shop)
        break;
      case 'yep':
        shops = historyList.filter((item) => item.direction === "right" ).map((item) => item.shop)
        break;
      case 'nope':
        shops =  historyList.filter((item) => item.direction === "left" ).map((item) => item.shop)
        break;
      default:
      return [];
    }

    return shops.filter((item, index, self) => self.findIndex(t => t.id === item.id) === index)

  },[historyList, activeTab])

  const handleButtonClick = (e: React.MouseEvent, shopId: string) => {
    e.stopPropagation();

    toggleFavoriteStore(
      shopId,
      isAuthenticated,
      () => setIsAuthModalOpen(true),
      finalLikedShops,
      setFinalLikedShops,
      setIsFavoriteShops
    );
  };

  const cardClick = (id: string) => {
  if (!id) return;
  const foundShop = displayShops.find((shop) => shop.id === id);
  if (!foundShop) return;

  setSelectedShop(foundShop);
  setIsOpen(true);
};

  const stringToNumber = {
    'all': 0,
    'yep': 1,
    'nope': 2,
  }

  return (
    <div className={styles.root}>
      <Header color="orange" button="none" />

      <div className="mainContent">

        <div className="animatedContent">

          <Title 
            type={"history"}
            title={"履歴"}
            text={"いいねしたお店が下に表示されます。ハートマークを押すとお気に入り登録ができます。"}
          />

          <div className={styles.tabContainer}>
            <div 
              className={styles.slider2} 
              style={
                { transform: `translateX(${stringToNumber[activeTab]* 100}%)` }}
            />
            
            <button
              type="button"
              className={`${styles.tabButton} ${activeTab === 'all' ? styles.active : ''}`}
              onClick={() => setActiveTab('all')}
            >
              すべて
            </button>
            
            <button
              type="button"
              className={`${styles.tabButton} ${activeTab === 'yep' ? styles.active : ''}`}
              onClick={() => setActiveTab('yep')}
            >
              いいねのお店
            </button>
            
            <button
              type="button"
              className={`${styles.tabButton} ${activeTab === 'nope' ? styles.active : ''}`}
              onClick={() => setActiveTab('nope')}
            >
              なしのお店
            </button>
          </div>
                      
          <div className={styles.listWrapper}>
            <div className={styles.list}>
              {/* 💡 finalLikedShops ではなく フィルタリング済みの displayShops をループさせる */}
              {historyList.length === 0 ? (
                <p className={styles.noResultText}>いいねしたお店または、<br />お気に入りしたお店がありませんでした。</p>
              ) : (
                displayShops.map((shop,index) => (
                  <Card key={`${shop.id}-${index}`} shop={shop} handleButtonClick={handleButtonClick} cardClick={cardClick} />
                ))
              )}
            </div>
          </div>
          

        </div>
      </div>

      <BottomNavBar />


      {isOpen && selectedShop && (
        <ResultDetailModal isOpen={isOpen} setIsOpen={setIsOpen} shopData={selectedShop} />
      )}
      

      <div className={styles.illustTop}>
        <img src="/assets/illust/illust03.png" alt="" />
      </div>

    </div>
  )
}