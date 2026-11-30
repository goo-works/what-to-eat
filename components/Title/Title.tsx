import { Icon } from "@/components/Icon";
import styles from '@/components/Title/Title.module.css'; 
import type { IconText } from '@/components/Icon'

type TitleProps = {
  type: IconText;
  title: string
  text?: string;
  shopLength?: number;
}

export function Title( {type, title, text, shopLength} : TitleProps ) {
  return (
    <>
      <h2 className={styles.resultTitle}>
        {Icon && (
          <Icon type={type} />
        )}
        {title}

        {(shopLength ?? 0) > 0 && <span>{shopLength} 件</span>}
        
        </h2>
        {text && (
          <p className={styles.resultText}>{text}</p>    
        )}
    </>
  )
}
