import { BottomNavBar } from "@/components/BottomNavBar/BottomNavBar";
import { Header } from '@/components/Header/Header';
import styles from '@/screens/History/History.module.css'; 
import ResultDetailModal from '@/screens/Result/ResultDetail';
import { Title } from "@/components/Title/Title";
import { Card } from '@/components/Card/Card';
import { useHistory } from "@/hooks/useHistory";

export default function History() {

  const {
    activeTab,
    setActiveTab,
    historyList,
    displayShops,
    handleButtonClick,
    cardClick,
    historyReset,
    isOpen,
    setIsOpen,
    selectedShop,
    stringToNumber
  } = useHistory();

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

          <button className={styles.frontButton} onClick={historyReset}>
            履歴を削除
          </button>

        </div>
      </div>

      <BottomNavBar />


      {isOpen && selectedShop && (
        <ResultDetailModal isOpen={isOpen} setIsOpen={setIsOpen} shopData={selectedShop} />
      )}
      

      <div className={styles.illustTop}>
        <img src="/assets/illust/illust03.png" 
        draggable={false}
        onContextMenu={(e) => e.preventDefault()}
        onMouseDown={(e) => e.preventDefault()}
        alt="" />
      </div>

    </div>
  )
}