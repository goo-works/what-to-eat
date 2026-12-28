import { Logo } from '@/components/Logo';
import SearchOptions from '@/components/SearchOptions/SearchOptions';
import styles from '@/components/Header/Header.module.css';
import { useScreen } from '@/contexts/ScreenContext';
import { useSearchFilters } from '@/contexts/SearchFilterContext';
import { useUI } from '@/contexts/UIContext';
import { Tooltip } from '../Tooltip/Tooltip';

//colorのpropsを渡して、whiteとorangeをLogoコンポーネンツに渡せるようにする
type HeaderProps = {
  color?: "white" | "orange";
  button?: "display" | "none";
  backButton?: boolean;
  backButtonAction?: () => void;
};

export function Header({ color = "white", button = "display", backButton = false, backButtonAction }: HeaderProps) {

  const { 
    isMenuOpen, 
    setIsMenuOpen, 
    appliedFilters,
    tempFilters, 
    setTempFilters, 
    setAppliedFilters,
    resetDismissedIds 
  } = useSearchFilters();

  const { showAllTooltips, setShowAllTooltips } = useUI();

  //contextでsetScreenでもってくる
  const { setScreen } = useScreen();

  const handleSearchSubmit = () => {
    setAppliedFilters(tempFilters);
    resetDismissedIds();
    setIsMenuOpen(false)
  }

  const handleOpenOptions = () => {
    setTempFilters(appliedFilters);
    setIsMenuOpen(true);
  }


  return (
    <header className={styles.root}>

      {backButton && (
        <button className={styles.backButton} onClick={backButtonAction}></button>
      )}


      {button === "display" && (

        <button 
        className={`${styles.menuBtn} ${ showAllTooltips ? styles.active : ""}`} 
        type="button" 
        aria-label="メニューを開く"
        onClick={() => setShowAllTooltips((prev) => !prev)}
        >
          <span>？</span>
          使い方
        </button>

      )}

      <div className={`${styles.logo} ${(button === "none" && (backButton === false)) ? styles.left : ""}`} onClick={() => setScreen('start')}>
        <Logo color={color} />
      </div>

      {button === "display" && (

      <Tooltip text="フィルター" isOpen={showAllTooltips} placement="bottom">

        <>
          <button 
            className={styles.optionBtn} 
            type="button" 
            aria-label="設定を開く"
            //setIsMenuOpenをtrueにできるようにする
            onClick={handleOpenOptions}
          >
            <img 
            src='/assets/option-icon.svg' alt="設定" width="32" height="32"
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
            onMouseDown={(e) => e.preventDefault()}
            />
            <span>OPTION</span>
          </button>
  
          <SearchOptions 
            isMenuOpen={isMenuOpen}
            setIsMenuOpen={setIsMenuOpen}
            filters={tempFilters}
            setFilters={setTempFilters}
            onSubmit={handleSearchSubmit}
          />

        </>

        </Tooltip>

      )}


    </header>
  );
}
