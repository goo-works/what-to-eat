import styles from '@/components/BottomNavBar/BottomNavBar.module.css';
import type { Screen } from '@/types/index';
import { AuthGuardModal } from '@/components/AuthGuardModal/AuthGuardModal';
import { useAuth } from '@/contexts/AuthContext';
import { useScreen } from '@/contexts/ScreenContext';
import { Icon, type IconText } from '@/components/Icon';
import { useSearchFilters } from '@/contexts/SearchFilterContext';


const NAV_ITEMS = [
  {
    id: 'search',
    screen: 'search',
    label: 'さがす',
    iconType: 'search' as IconText,
  },
  {
    id: 'result',
    screen: 'result',
    label: 'マッチ',
    iconType: 'result' as IconText,
  },
  {
    id: 'history',
    screen: 'history',
    label: '履歴',
    iconType: 'history' as IconText,
  },
  {
    id: 'mypage',
    screen: 'mypage',
    label: 'マイページ',
    iconType: 'person' as IconText,
  }
] satisfies {
  id: string;
  screen: Screen;
  label: string;
  iconType: IconText;
}[];

export function BottomNavBar() {
  const { screen, setScreen, toSearch } = useScreen();
  const { isAuthenticated, isAuthModalOpen, setIsAuthModalOpen } = useAuth();
  const { resetFilters } = useSearchFilters();

  const handleTabClick = (item: typeof NAV_ITEMS[number]) => {
    const protectedTabs = ['history', 'mypage']; 

    resetFilters();

    if(screen === item.id) return

    if (protectedTabs.includes(item.id) && !isAuthenticated) {
      setIsAuthModalOpen(true);
      return;
    }

    if(item.id === 'search') {
      toSearch()
    } else {
      setScreen(item.screen);
    }

  };

  return (
    <>
      <nav className={styles.root}>
        {NAV_ITEMS.map((item) => {
          const isActive = screen === item.screen;

          return (
            <button
              key={item.id}
              className={`${styles.item} ${isActive ? styles.active : ''}`}
              type="button"
              onClick={() => handleTabClick(item)}
            >
              <span className={styles.icon}>
                <Icon type={item.iconType} color={isActive ? "orange" : "gray"} />
              </span>
              <span className={styles.label}>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <AuthGuardModal 
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </>
  );
}
