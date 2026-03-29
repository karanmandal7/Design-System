import styles from './Avatar.module.css'
import { cn } from '../../utils/cn'

function getInitials(name) {
  return name
    .split(' ')
    .map(n => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export function Avatar({ src, name = '', size = 'md', className }) {
  return (
    <div className={cn(styles.avatar, styles[size], className)}>
      {src
        ? <img src={src} alt={name} />
        : <span>{getInitials(name)}</span>
      }
    </div>
  )
}