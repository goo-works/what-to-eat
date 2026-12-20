"use client";

import styles from '@/components/DeleteAccountModal/DeleteAccountModal.module.css'; 
import { auth } from '@/lib/firebase';
import { removeUser, removeAuthUser, removeCurrentUserId } from '@/utils/authStorage';
import { removeHistoryList, removeLikedShop } from '@/utils/swipeStorage';
import { 
  deleteUser, 
  onAuthStateChanged,
  User as FirebaseUser,
  EmailAuthProvider,
  reauthenticateWithCredential,
  GoogleAuthProvider,
  reauthenticateWithPopup,
} from 'firebase/auth';
import { useEffect, useState } from 'react';

type DeleteAccountModalProps = {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function DeleteAccountModal({ setIsOpen }: DeleteAccountModalProps) {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
    });
    return () => unsubscribe();
  }, []);

  const providerId = firebaseUser?.providerData[0]?.providerId;
  const isPasswordUser = providerId === "password";

  const handleDelete = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setIsDeleting(true);

    try {
      if (!firebaseUser) {
        throw new Error("ログイン情報が見つかりません。一度ログアウトして再ログイン後にお試しください。");
      }

      if (isPasswordUser) {
        if (!firebaseUser.email || !password) {
          throw new Error("パスワードを入力してください");
        }

        const credential = EmailAuthProvider.credential(
          firebaseUser.email,
          password
        );

        await reauthenticateWithCredential(firebaseUser, credential);
      } else if (providerId === "google.com") {
        const provider = new GoogleAuthProvider();
        await reauthenticateWithPopup(firebaseUser, provider);
      }

      // Firebase Authentication からユーザーを削除
      await deleteUser(firebaseUser);

      // このアプリ用のローカルストレージお掃除＆リロード
      removeUser();
      removeAuthUser();
      removeCurrentUserId();
      removeLikedShop();
      removeHistoryList();

      setIsOpen(false);
      window.location.reload();
    } catch (error: any) {
      if (
        error.code === "auth/wrong-password" ||
        error.code === "auth/invalid-credential"
      ) {
        setError("パスワードが正しくありません");
      } else if (error.code === "auth/popup-closed-by-user") {
        setError("Google認証がキャンセルされました");
      } else {
        setError(error.message || "アカウントの削除に失敗しました");
      }
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div
      className={styles.overlay}
      onClick={() => !isDeleting && setIsOpen(false)}
    >
      <div className={styles.content} onClick={(e) => e.stopPropagation()}>
        {/* 警告アイコンバッジ */}
        <div className={styles.iconBadge} aria-hidden="true">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
        </div>

        <h2>アカウントを削除しますか？</h2>
        <p className={styles.description}>
          この操作は取り消すことができません。<br />
          保存されたデータはすべて完全に削除されます。
        </p>

        <form onSubmit={handleDelete}>
          {isPasswordUser && (
            <div className={styles.inputGroup}>
              <label htmlFor="delete-password" className={styles.label}>
                確認用パスワード
              </label>
              <input
                id="delete-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="現在のパスワードを入力"
                className={styles.input}
              />
            </div>
          )}

          {error && <p className={styles.errorMessage}>{error}</p>}

          <div className={styles.buttonWrapper}>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              disabled={isDeleting}
              className={styles.buttonCancel}
            >
              キャンセル
            </button>
            <button
              type="submit"
              disabled={isDeleting}
              className={styles.buttonYes}
            >
              {isDeleting
                ? "削除中..."
                : isPasswordUser
                ? "削除する"
                : "Google認証して削除"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
