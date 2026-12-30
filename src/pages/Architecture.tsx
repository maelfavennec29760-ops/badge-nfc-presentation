import { ArrowLeftRight, Database } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { BRIQUES, CHOIX } from '../donnees/architecture'
import styles from '../styles/Architecture.module.scss'

export default function Architecture() {
    return (
        <>
            <PageHeader titre="Architecture" sousTitre="Quatre briques, de la carte posée sur le lecteur jusqu'à l'écran"/>
            <div className={styles.schema}>
                {BRIQUES.map((b) => {
                    const Icone = b.icone
                    return (
                        <div key={b.titre} className={styles.etape}>
                            <article className={styles.brique}>
                                <Icone size={20} aria-hidden="true" />
                                <h2>{b.titre}</h2>
                                <span className={styles.techno}>{b.techno}</span>
                                <p>{b.role}</p>
                                {b.base && (
                                    <div className={styles.base}>
                                        <Database size={16} aria-hidden="true" />
                                        {b.base}
                                    </div>
                                )}
                            </article>
                            {b.lien && (
                                <div className={styles.lien}>
                                    <ArrowLeftRight size={16} aria-hidden="true"/>
                                    {b.lien}
                                </div>
                            )}
                        </div>
                    )
                })}
            </div>
            <section className={styles.choix}>
                {CHOIX.map((c) => (
                    <div key={c.titre}>
                        <h2>{c.titre}</h2>
                        <p>{c.texte}</p>
                    </div>
                ))}
            </section>
        </>
    )
}
