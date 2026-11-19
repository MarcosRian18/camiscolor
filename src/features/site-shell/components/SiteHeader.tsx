import styles from './SiteHeader.module.css'

const links = [
  { href: '#galeria', label: 'Galeria' },
  { href: '#contato', label: 'Contato' },
] as const

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <a className={styles.logo} href="#top">
        Camiscolor
      </a>
      <nav className={styles.nav} aria-label="Principal">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
