import { forwardRef } from 'react'
import { cn } from '../../utils/cn'
import styles from './Input.module.css'

export const Input = forwardRef(function Input(
  { label, error, helper, leftIcon, rightIcon, className, ...props },
  ref
) {
  return (
    <div className={styles.wrapper}>
      {label && <label className={styles.label}>{label}</label>}
      <div className={styles.inputWrapper}>
        {leftIcon  && <span className={styles.iconLeft}>{leftIcon}</span>}
        <input
          ref={ref}
          className={cn(
            styles.input,
            error      && styles.error,
            leftIcon   && styles.hasLeft,
            rightIcon  && styles.hasRight,
            className
          )}
          {...props}
        />
        {rightIcon && <span className={styles.iconRight}>{rightIcon}</span>}
      </div>
      {error  && <span className={styles.errorMsg}>{error}</span>}
      {helper && !error && <span className={styles.helper}>{helper}</span>}
    </div>
  )
})