"use client";

import styles from '@/components/DeleteAccountModal/DeleteAccountModal.module.css'; 
import { auth } from '@/lib/firebase';
import { removeUser, removeAuthUser, removeCurrentUserId } from '@/utils/authStorage';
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

      // このアプリ用のローカルストレージお掃除＆リロード（/api/logout と /login は不要）
      removeUser();
      removeAuthUser();
      removeCurrentUserId();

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
        <h2>本当に削除しますか</h2>

        {/* ▼ form で囲んで onSubmit={handleDelete} に繋ぐ */}
        <form onSubmit={handleDelete}>
          {/* ▼ メール登録ユーザーのときだけパスワード入力欄を出す */}
          {isPasswordUser && (
            <div style={{ marginTop: "16px", textAlign: "left" }}>
              <label
                htmlFor="delete-password"
                style={{ display: "block", fontSize: "14px", marginBottom: "6px" }}
              >
                確認のためパスワードを入力してください
              </label>
              <input
                id="delete-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="現在のパスワード"
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                }}
              />
            </div>
          )}

          {/* ▼ エラー文を表示する */}
          {error && (
            <p style={{ color: "#e53e3e", fontSize: "13px", marginTop: "10px" }}>
              {error}
            </p>
          )}

          <div className={styles.buttonWrapper}>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              disabled={isDeleting}
              className={styles.buttonCancel}
            >
              いいえ
            </button>
            {/* ▼ type="submit" だけにして onClick は消す */}
            <button
              type="submit"
              disabled={isDeleting}
              className={styles.buttonYes}
            >
              {isDeleting
                ? "削除中..."
                : isPasswordUser
                ? "はい"
                : "はい"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
