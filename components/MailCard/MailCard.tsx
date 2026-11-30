import styles from '@/components/MailCard/MailCard.module.css'; 
import { Icon } from '@/components/Icon';
import type { User } from '@/types/index'

type MailCardProps = {
  user: User | null
}

export default function MailCard( { user } : MailCardProps ) {
  return (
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
            <span className={styles.accountLabel}>メールアドレス</span>
            <span className={styles.accountEmail}>{user?.email || 'example@mail.com'}</span>
          </div>
        </div>
      </div>
  </div>
  )
}