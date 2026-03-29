import { cn } from '../../utils/cn'
import styles from './Badge.module.css'

export function Badge({ variant = 'default', dot = false, children, className }) {
  return (
    <span className={cn(styles.badge, styles[variant], className)}>
      {dot && <span className={styles.dot} />}
      {children}
    </span>
  )
}