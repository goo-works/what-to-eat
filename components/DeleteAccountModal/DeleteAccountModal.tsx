import styles from '@/components/DeleteAccountModal/DeleteAccountModal.module.css'; 
import { removeUser, removeAuthUser, removeCurrentUserId } from '@/utils/authStorage'

type DeleteAccountModal = {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>
}

export default function DeleteAccountModal( { setIsOpen } : DeleteAccountModal ) {

  const reset = () => {
    removeUser()
    removeAuthUser() 
    removeCurrentUserId()
    location.reload() 
  }

  return (

    <div className={styles.overlay} onClick={() => setIsOpen(false)}>
      <div className={styles.content} onClick={(e) => e.stopPropagation()}>
        
        <h2>本当に削除しますか</h2>

          <div className={styles.buttonWrapper}>
            <button onClick={() => setIsOpen(false)} className={styles.buttonCancel}>いいえ</button>
            <button onClick={reset} className={styles.buttonYes}>はい</button>
          </div>

      </div>
    </div>
  )
}