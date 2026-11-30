import styles from '@/components/SectionTitle/SectionTitle.module.css';

type SectionTitleProps = {
  title: string
}

export default function SectionTitle( { title } : SectionTitleProps ) {
  return (
     <div className={styles.sectionTitle}>{title}</div>
  )
}