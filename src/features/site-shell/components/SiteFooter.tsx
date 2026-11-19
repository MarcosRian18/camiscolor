import styles from './SiteFooter.module.css'

export function SiteFooter() {
  return (
    <footer id="contato" className={styles.footer}>
      <div className={styles.copy}>
        <p className={styles.brand}>Camiscolor</p>
        <p>Ilustração digital com cor, personagem e atmosfera.</p>
      </div>
      <div className={styles.meta}>
        <a href="mailto:ola@camiscolor.art">ola@camiscolor.art</a>
        <p>© 2026 Camiscolor</p>
      </div>
    </footer>
  )
}
