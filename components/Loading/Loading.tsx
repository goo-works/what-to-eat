import type { LoadingType } from '@/types';
import styles from '@/components/Loading/Loading.module.css';

type LoadingProps = {
  status: LoadingType
}

export default function Loading({ status }: LoadingProps) {

  //switchで内容を切り替え
  const renderContent = () => {
    switch (status) {
      case 'search':
        return (
          <div className={styles.wave}>
            <div className={styles.pin} />
          </div>
        )
      case 'match':
        return (
          <div className={styles.matchText}>
            <h2>マッチしたお店はこちら！</h2>
          </div>
        )
    }
  }

  return (
    <div className={styles.root}>
      <div className={styles.contents}>
        {renderContent()}
      </div>
    </div>
  )
}
