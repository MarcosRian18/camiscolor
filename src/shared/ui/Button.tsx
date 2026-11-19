import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'
import styles from './Button.module.css'

type ButtonVariant = 'primary' | 'ghost'

type ButtonProps = {
  children: ReactNode
  variant?: ButtonVariant
  href?: string
} & ButtonHTMLAttributes<HTMLButtonElement>

export function Button({
  children,
  variant = 'primary',
  href,
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  const classes = cn(styles.button, styles[variant], className)

  if (href) {
    return (
      <a className={classes} href={href}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} type={type} {...props}>
      {children}
    </button>
  )
}
