import styles from '@/components/ProgressBarCount/ProgressBarCount.module.css'

type ProgressBarCountProps = {
  current: number;
  total: number;
}

export default function ProgressBarCount({ current, total }: ProgressBarCountProps) {
  const safeProgress = total > 0 ? Math.min((current / total) * 100, 100) : 0;
  const remaining = Math.max(total - current, 0);

  return (
    <div className={styles.root}>
      <div className={styles.info}>
        <span>あと{remaining}店舗</span>
        <span>{current}/{total}</span>
      </div>

      <div className={styles.track}>
        <div
          className={styles.bar}
          style={{ width: `${safeProgress}%` }}
        />
      </div>
    </div>
  );
}
