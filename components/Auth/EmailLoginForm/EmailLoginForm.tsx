"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { auth, googleProvider } from '@/lib/firebase';
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  sendPasswordResetEmail,
} from 'firebase/auth';
import FormInput from '@/components/Auth/FormInput/FormInput';
import styles from '@/components/Auth/EmailSignupForm/EmailSignupForm.module.css';

// ログイン用バリデーション
const loginSchema = z.object({
  email: z.string().min(1, { message: "メールアドレスは必須です" }).email({ message: "正しいメールアドレスの形式で入力してください" }),
  password: z.string().min(12, { message: "パスワードは12文字以上必要です" }),
});

// パスワード再設定用バリデーション（メールアドレスのみ）
const resetSchema = z.object({
  email: z.string().min(1, { message: "メールアドレスは必須です" }).email({ message: "正しいメールアドレスの形式で入力してください" }),
});

type LoginFormValues = z.infer<typeof loginSchema>;
type ResetFormValues = z.infer<typeof resetSchema>;

type EmailLoginFormProps = {
  onClose: () => void;
};

function EmailLoginForm({ onClose }: EmailLoginFormProps) {
  const [loading, setLoading] = useState<boolean>(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [resetMessage, setResetMessage] = useState<string | null>(null);
  const [isResetMode, setIsResetMode] = useState<boolean>(false);

  // ログイン用フォーム
  const {
    register: registerLogin,
    handleSubmit: handleLoginSubmit,
    reset: resetLoginForm,
    formState: { errors: loginErrors, isSubmitting: isLoginSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
  });

  // パスワード再設定用フォーム
  const {
    register: registerReset,
    handleSubmit: handleResetSubmit,
    reset: resetPasswordForm,
    formState: { errors: resetErrors, isSubmitting: isResetSubmitting },
  } = useForm<ResetFormValues>({
    resolver: zodResolver(resetSchema),
    mode: "onBlur",
  });

  const inputFields: { name: keyof LoginFormValues; type: "email" | "password"; placeholder: string }[] = [
    { name: "email", type: "email", placeholder: "メールアドレス" },
    { name: "password", type: "password", placeholder: "パスワード" },
  ];

  // 通常ログイン処理
  const onLoginSubmit = async (data: LoginFormValues) => {
    setServerError(null);
    try {
      setLoading(true);
      await signInWithEmailAndPassword(auth, data.email, data.password);
      resetLoginForm();
      onClose();
    } catch (error: any) {
      if (
        error.code === "auth/invalid-credential" ||
        error.code === "auth/user-not-found" ||
        error.code === "auth/wrong-password"
      ) {
        setServerError("メールアドレスまたはパスワードが正しくありません。");
      } else {
        setServerError("ログイン処理中にエラーが発生しました。");
      }
    } finally {
      setLoading(false);
    }
  };

  // パスワード再設定メール送信処理
  const onResetSubmit = async (data: ResetFormValues) => {
    setServerError(null);
    setResetMessage(null);
    try {
      setLoading(true);
      await sendPasswordResetEmail(auth, data.email);
      resetPasswordForm();
      setResetMessage("再設定用のメールを送信しました（※ご登録済みのメールアドレスの場合に届きます）。");
    } catch (error: any) {
      setServerError("メールの送信に失敗しました。時間をおいて再度お試しください。");
    } finally {
      setLoading(false);
    }
  };

  // Googleログイン処理
  const handleGoogleSignup = async () => {
    setServerError(null);
    try {
      setLoading(true);
      await signInWithPopup(auth, googleProvider);
      onClose();
    } catch (error: any) {
      if (error.code !== "auth/popup-closed-by-user") {
        setServerError("Googleログイン中にエラーが発生しました。");
      }
    } finally {
      setLoading(false);
    }
  };

  // モード切り替え時のリセット処理
  const toggleMode = () => {
    setServerError(null);
    setResetMessage(null);
    setIsResetMode((prev) => !prev);
  };

  // ▼ パスワード再設定画面（isResetMode が true のとき）
  if (isResetMode) {
    return (
      <form onSubmit={handleResetSubmit(onResetSubmit)}>
        <p className={styles.resetDescription}>
          ご登録のメールアドレスを入力してください。パスワード再設定用のリンクをお送りします。
        </p>

        <FormInput
          type="email"
          placeholder="メールアドレス"
          error={resetErrors.email?.message}
          {...registerReset("email")}
        />

        {serverError && <p className={styles.serverError}>{serverError}</p>}
        {resetMessage && <p className={styles.resetMessage}>{resetMessage}</p>}

        <button
          disabled={isResetSubmitting || loading}
          type="submit"
          className={styles.submitButton}
        >
          {isResetSubmitting || loading ? "送信中..." : "再設定メールを送信"}
        </button>

        <button
          type="button"
          onClick={toggleMode}
          className={styles.toggleLink}
        >
          ログイン画面に戻る
        </button>
      </form>
    );
  }

  // ▼ 通常のログイン画面（isResetMode が false のとき）
  return (
    <form onSubmit={handleLoginSubmit(onLoginSubmit)}>
      {inputFields.map((field) => (
        <FormInput
          key={field.name}
          type={field.type}
          placeholder={field.placeholder}
          error={loginErrors[field.name]?.message}
          {...registerLogin(field.name)}
        />
      ))}

      {serverError && <p className={styles.serverError}>{serverError}</p>}

      <button
        disabled={isLoginSubmitting || loading}
        type="submit"
        className={styles.submitButton}
      >
        {isLoginSubmitting || loading ? "ログイン中..." : "ログイン"}
      </button>


      <div className={styles.divider}>
        <div className={styles.dividerLine}></div>
        <span className={styles.dividerText}>または</span>
        <div className={styles.dividerLine}></div>
      </div>

      <button
        type="button"
        onClick={handleGoogleSignup}
        className={styles.googleButton}
        disabled={isLoginSubmitting || loading}
      >
        <svg
          className={styles.googleIcon}
          xmlns="http://w3.org"
          viewBox="0 0 48 48"
        >
          <path
            fill="#EA4335"
            d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
          />
          <path
            fill="#4285F4"
            d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
          />
          <path
            fill="#FBBC05"
            d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
          />
          <path
            fill="#34A853"
            d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
          />
        </svg>
        <span>Googleアカウントでサインイン</span>
      </button>

      <button
        type="button"
        onClick={toggleMode}
        className={styles.toggleLink}
      >
        パスワードを忘れた方はこちら
      </button>

      
    </form>
  );
}

export default EmailLoginForm;
