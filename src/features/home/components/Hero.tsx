import { Button } from '@/shared/ui/Button'
import styles from './Hero.module.css'

export function Hero() {
  return (
    <section className={styles.hero} aria-label="Apresentação Camiscolor">
      <div className={styles.canvas} aria-hidden="true">
        <div className={styles.wash} />
        <div className={styles.orb} />
        <div className={styles.stroke} />
        <div className={styles.grain} />
      </div>

      <div className={styles.content}>
        <p className={styles.brand}>Camiscolor</p>
        <h1 className={styles.headline}>Arte que respira cor</h1>
        <p className={styles.lead}>
          Ilustrações autorais, personagens e cenas com pigmento vivo — do
          rascunho à arte final.
        </p>
        <div className={styles.actions}>
          <Button href="#galeria">Ver galeria</Button>
          <Button href="#contato" variant="ghost">
            Encomendar
          </Button>
        </div>
      </div>
    </section>
  )
}
