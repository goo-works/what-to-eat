import styles from '@/components/MenuList/MenuList.module.css';
import { Icon } from '@/components/Icon';
import type { IconText } from '@/components/Icon';

export type menuType = {
  id: string
  text: string
  icon: IconText
  action: () => void
}

type MenuListProps = {
  menus: menuType[]
}

export default function MenuList( { menus } : MenuListProps ) {
  return (
    <div className={styles.menuList}>

      {menus.map((menu) => (


        <button key={menu.id} type="button" className={styles.menuItem} onClick={menu.action}>
          <div className={styles.menuItemLeft}>
            <span className={`${styles.menuIcon} ${styles.bgOrangeCircle}`}>
              <Icon 
              type={menu.icon}
              color={"white"}
              className={styles.menuIcon} />
            </span>
            <span className={styles.menuLabel}>{menu.text}</span>
          </div>
          <span className={styles.arrow}></span>
        </button>

      ))}
    
    </div>
  )
}