import { motion } from 'motion/react';
import styles from '@/components/Auth/FormInput/FormInput.module.css';

type FormInputProps = {
  type: "email" | "password" | "text"
  error?: string
  ref?: React.Ref<HTMLInputElement>
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "type">

const FormInput = ({ error, type , ref, ...props } : FormInputProps ) => {
  return (
    <>
      <input 
      className={styles.input}
      type={type}
      ref={ref}
      {...props}
      />

        <motion.p
        className={styles.error}
        initial={{ opacity: 0, y: -5}}
        animate={{ opacity: 1, y: 0}}
        >
          {error}
        </motion.p>
    </>
  )
}

export default FormInput;