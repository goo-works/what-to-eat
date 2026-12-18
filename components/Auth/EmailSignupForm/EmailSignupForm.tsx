"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form'
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { auth, googleProvider } from "@/lib/firebase";
import { createUserWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import FormInput from '@/components/Auth/FormInput/FormInput'
import styles from '@/components/Auth/EmailSignupForm/EmailSignupForm.module.css';

const formSchema = z.object({
email: z.string().min(1, { message: "メールアドレスは必須です" }).email({ message: "正しいメールアドレスの形式で入力してください" }),
  password: z.string().min(12, { message: "パスワードは12文字以上必要です" }),
  confirmPassword: z.string().min(1, { message: "確認用パスワードを入力してください" }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "パスワードが一致しません",
  path: ["confirmPassword"],
});

type  FormValues = z.infer<typeof formSchema>

type EmailSignupFormProps = {
  onClose : () => void;
}

function EmailSignupForm( {onClose} : EmailSignupFormProps ) {

  const [loading, setLoading] = useState<boolean>(false)
  const [serverError, setServerError] = useState<string | null>(null); 

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    mode: "onBlur",
  })
  
  const inputFields: { name: keyof FormValues; type: "text" | "email" | "password"; placeholder: string }[] = [
    { name: "email", type: "email", placeholder: "メールアドレス" },
    { name: "password", type: "password", placeholder: "パスワード" },
    { name: "confirmPassword", type: "password", placeholder: "確認用パスワード" },
  ];

  const onSubmit = async (data: FormValues) => {
    setServerError(null)

    try {
      setLoading(true)
      const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);

      reset();
      onClose()
    } catch (error: any) {
      if (error.code === "auth/email-already-in-use") {
        setServerError("このメールアドレスは既に登録されています。");
      } else {
        setServerError(error.message || "登録処理中にエラーが発生しました。");
      }
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSignup = async () => {
    setServerError(null);
    try {
      setLoading(true)
      await signInWithPopup(auth, googleProvider);
      onClose()
    } catch (error: any) {
      if (error.code !== "auth/popup-closed-by-user") {
          setServerError("Googleログイン中にエラーが発生しました。");
        }
    } finally {
      setLoading(false)
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>

        {serverError && <p className={styles.serverError}>{serverError}</p>}

        {inputFields.map((field) => (

          <FormInput
            key={field.name}
            type={field.type}
            placeholder={field.placeholder}
            error={errors[field.name]?.message}
            {...register(field.name)}
          />

        ))}

        <button 
        disabled={isSubmitting || loading}
        type="submit"
        className={styles.submitButton}
        >{isSubmitting ? '登録中...' : '登録'}</button>

        <div className={styles.divider}>
          <div className={styles.dividerLine}></div>
          <span className={styles.dividerText}>または</span>
          <div className={styles.dividerLine}></div>
        </div>

        <button
          type="button"
          onClick={handleGoogleSignup}
          className={styles.googleButton}
          disabled={isSubmitting || loading}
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

      
    </form>
    </>
  )
}

export default EmailSignupForm;