import { forwardRef } from 'react'
import { cn } from '../../utils/cn'
import styles from './Button.module.css'

export const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    leftIcon,
    rightIcon,
    children,
    className,
    ...props
  },
  ref
) {
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cn(
        styles.btn,
        styles[variant],
        styles[size],
        className
      )}
      {...props}
    >
      {loading
        ? <span className={styles.spinner} />
        : leftIcon
      }
      {children}
      {!loading && rightIcon}
    </button>
  )
})