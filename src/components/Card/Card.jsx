import styles from './Card.module.css'
import { cn } from '../../utils/cn'

export function Card({ children, className, ...props }) {
  return <div className={cn(styles.card, className)} {...props}>{children}</div>
}

export function CardHeader({ title, subtitle, children, className }) {
  return (
    <div className={cn(styles.header, className)}>
      {title    && <h3 className={styles.title}>{title}</h3>}
      {subtitle && <p  className={styles.subtitle}>{subtitle}</p>}
      {children}
    </div>
  )
}

export function CardBody({ children, className }) {
  return <div className={cn(styles.body, className)}>{children}</div>
}

export function CardFooter({ children, className }) {
  return <div className={cn(styles.footer, className)}>{children}</div>
}