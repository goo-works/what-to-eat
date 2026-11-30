import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Header } from '@/components/Header/Header';
import { Title } from '@/components/Title/Title';
import styles from '@/screens/Mypage/AccountSetting.module.css'; 
import MailCard from '@/components/MailCard/MailCard';
import SectionTitle from '@/components/SectionTitle/SectionTitle';
import type { menuType } from '@/components/MenuList/MenuList'
import MenuList from '@/components/MenuList/MenuList';
import { useScreen } from '@/contexts/ScreenContext';
import DeleteAccountModal from '@/components/DeleteAccountModal/DeleteAccountModal';


export default function AccountSetting() {
  const { setScreen } = useScreen();
  const { isAuthenticated, user, logout, setIsAuthModalOpen } = useAuth();
  const [isOpen, setIsOpen] = useState<boolean>(false)


  const MenuMap: menuType[] = [
    {
      id: "1",
      text: "アカウント削除",
      icon: "trash",
      action: () => {setIsOpen(true)}
    }
  ]


  return(
     <div className={styles.root}>


      <Header color="orange" button="none" backButton={true} backButtonAction={() => setScreen("mypage")}/>

      <div className="mainContent">

        <Title 
        title={"アカウント設定"}
        type={"none"}
        />

        <div className="animatedContent">

          <MailCard user={user} />

          <SectionTitle 
          title={"アカウント"}
          />

          <MenuList
          menus={MenuMap}
          />

          <p className={styles.text}>アカウント削除をすると、<br />保持したデータが全て失われます。</p>

        </div>

      </div>

      {isOpen && (

        <DeleteAccountModal setIsOpen={setIsOpen} />

      )}

    </div>

  )
}

