import { useAuth } from '@/contexts/AuthContext';
import { useScreen } from '@/contexts/ScreenContext';
import { Header } from '@/components/Header/Header'; 
import { BottomNavBar } from '@/components/BottomNavBar/BottomNavBar';
import styles from '@/screens/Mypage/Mypage.module.css';
import { Icon } from '@/components/Icon';
import { Title } from '@/components/Title/Title';
import type { menuType } from '@/components/MenuList/MenuList'
import MenuList from '@/components/MenuList/MenuList';


export default function Mypage() {
  const { isAuthenticated, user, logout, setIsAuthModalOpen } = useAuth();
  const { setScreen } = useScreen();

  const logoutAction = () => {
    logout();
    setScreen("start")
  }


  const MenuMap: menuType[] = [
    {
      id: "1",
      text: "アカウント設定",
      icon: "settings",
      action: () => {setScreen("account")}
    }, 
    {
      id: "2",
      text: "利用規約",
      icon: "terms",
       action: () => {setScreen("terms")}
    },
    {
      id: "3",
      text: "プライバシーポリシー",
      icon: "privacy",
       action: () => {setScreen("privacy")}
    }
  ]

  return (
    <>

    <div className={styles.root}>
      <Header color="orange" button="none" />

      <div className="mainContent">

        <Title 
        type={"person"}
        title={"マイページ"}
        />

        {isAuthenticated && user && (

          <div className="animatedContent">

            <div className={styles.accountCard}>
              <div className={styles.cardWaveShape} />
              
              <div className={styles.accountInfo}>
                <div className={styles.accountLabelRow}>
                  <span className={styles.emailIcon}>
                    <Icon 
                    type={"mail"} 
                    />
                  </span>
                  <div>
                    <span className={styles.accountLabel}>アカウント</span>
                    <span className={styles.accountEmail}>{user.email || 'example@mail.com'}</span>
                  </div>
                </div>
              </div>

            </div>

            <div className={styles.sectionContainer}>
              <div className={styles.sectionTitle}>設定</div>

              <MenuList menus={MenuMap} />

            </div>

            {/* ログアウトボタン */}
            <button type="button" className={styles.logoutButton} onClick={logoutAction}>
              <span> <Icon type={"logout"} /></span> ログアウト
            </button>


          </div>
        
        )}
      </div>

      <BottomNavBar />

      <div className={styles.illustTop}>
        <img src="/assets/illust/illust05.png" 
        draggable={false}
        onContextMenu={(e) => e.preventDefault()}
        onMouseDown={(e) => e.preventDefault()}
        alt="" />
      </div>

    </div>
    </>
  );
}
