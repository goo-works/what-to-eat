import { Header } from '@/components/Header/Header';
import { BottomNavBar } from '@/components/BottomNavBar/BottomNavBar';
import styles from '@/screens/Result/Result.module.css'; 
import ResultDetailModal from '@/screens/Result/ResultDetail';
import { Card } from '@/components/Card/Card';
import { Title } from '@/components/Title/Title';
import { useResult } from '@/hooks/useResult';

export default function Result() {
  
  const {
    activeTab, 
    setActiveTab,
    displayShops,
    handleButtonClick,
    cardClick,
    toSearch,
    isOpen,
    setIsOpen,
    selectedShop,
  } = useResult();


  return (
    <div className={styles.root}>
      <Header color="orange" button="none" />

      <div className="mainContent">
        <div className="animatedContent">

          {activeTab === "all" ? (
            <Title 
              type={"heart"} 
              title={"マッチしたお店"}
              text={"いいねしたお店が下に表示されます。ハートマークをタップまたはクリックするとお気に入り登録・解除ができます。"}
              shopLength={displayShops.length}
            />
          ) : (
            <Title 
              type={"heart"} 
              title={"お気に入りしたお店"}
              text={"お気に入りしたお店が表示されています。ハートマークをタップまたはクリックするとお気に入り登録・解除ができます。"}
              shopLength={displayShops.length}
            />
          )}

          <div className={styles.tabContainer}>
            <div 
              className={styles.slider} 
              style={{ transform: `translateX(${activeTab === 'all' ? 0 : 100}%)` }}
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
              className={`${styles.tabButton} ${activeTab === 'favorite' ? styles.active : ''}`}
              onClick={() => setActiveTab('favorite')}
            >
              お気に入り
            </button>
          </div>
                      
          <div className={styles.listWrapper}>
            <div className={styles.list}>
              {displayShops.length === 0 ? (
                <p className={styles.noResultText}>いいねしたお店または、<br />お気に入りしたお店がありませんでした。</p>
              ) : (
                displayShops.map((shop,index) => (
                  <Card 
                    key={`${shop.id}-${index}`} 
                    shop={shop} 
                    handleButtonClick={handleButtonClick} 
                    cardClick={cardClick} 
                  />
                ))
              )}
            </div>
          </div>

          <button className={styles.frontButton} onClick={toSearch}>
            もう一度探す
          </button>
          
        </div>
      </div>

      <BottomNavBar />

      {isOpen && selectedShop && (
        <ResultDetailModal isOpen={isOpen} setIsOpen={setIsOpen} shopData={selectedShop} />
      )}

      <div className={styles.illustTop}>
        <img src="/assets/illust/illust01.png"
        draggable={false}
        onContextMenu={(e) => e.preventDefault()}
        onMouseDown={(e) => e.preventDefault()}
        alt="" />
      </div>
    </div>
  );
}
