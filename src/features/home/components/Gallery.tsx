import { artworks } from '@/features/home/data/artworks'
import styles from './Gallery.module.css'

export function Gallery() {
  return (
    <section id="galeria" className={styles.section} aria-labelledby="galeria-title">
      <div className={styles.intro}>
        <h2 id="galeria-title">Galeria</h2>
        <p>Seleção de estudos e peças — placeholders até as artes finais do Drive.</p>
      </div>

      <ul className={styles.grid}>
        {artworks.map((art, index) => (
          <li
            key={art.id}
            className={styles.item}
            style={{
              ['--accent' as string]: art.accent,
              ['--tone' as string]: art.tone,
              animationDelay: `${index * 70}ms`,
            }}
          >
            <article className={styles.piece}>
              <div className={styles.frame} aria-hidden="true">
                <span className={styles.blob} />
                <span className={styles.mark} />
              </div>
              <div className={styles.meta}>
                <h3>{art.title}</h3>
                <p>{art.series}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}
