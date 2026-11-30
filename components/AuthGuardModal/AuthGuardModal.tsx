"use client";

import { useState } from 'react';
import styles from '@/components/AuthGuardModal/AuthGuardModal.module.css';
import EmailSignupForm from '@/components/Auth/EmailSignupForm/EmailSignupForm';
import EmailLoginForm from '@/components/Auth/EmailLoginForm/EmailLoginForm';

type Entry = "signup" | "login"

type AuthGuardModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function AuthGuardModal({
  isOpen,
  onClose}: AuthGuardModalProps) {

  if (!isOpen) return null;
  const [isEntry, setIsEntry] = useState<Entry | null>(null)

  return (
    <div className={styles.overlay} onClick={onClose}>


      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>


        <>
        {isEntry && (
          <button className={styles.backButton} onClick={() => setIsEntry(null)}>
          </button>
        )}
          
          {/* 閉じるボタン */}
          <button className={styles.closeButton} onClick={onClose}>
            ✕
          </button>
        
        </>

      {!isEntry && (

          <>
            {/* メッセージエリア */}
            <div className={styles.content}>

              <h2 className={styles.title}>ログインが必要です</h2>
              <p className={styles.description}>
                この機能を使うには、<br />
                新規アカウント作成またはログインが必要です。
              </p>


            </div>

            {/* アクションボタン */}
            <div className={styles.buttonGroup}>
              <button className={styles.registerButton} onClick={() => setIsEntry("signup")}>
                新規アカウント作成
              </button>
              <button className={styles.loginButton} onClick={() => setIsEntry("login")}>
                ログインする
              </button>
            </div>

          </>
      )}


      {isEntry === "signup" && (

        <div className={styles.content}>

          <h2 className={styles.title}>新規アカウント作成</h2>
          
          <EmailSignupForm onClose={onClose} />

        </div>
      )}

      {isEntry === "login" && (
        <div className={styles.content}>

          <h2 className={styles.title}>ログイン</h2>
          
          <EmailLoginForm onClose={onClose} />
        </div>
      )}


      </div>
    </div>
  );
}
