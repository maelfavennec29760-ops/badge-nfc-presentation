import PageHeader from '../components/PageHeader'
import { LIMITES } from '../donnees/limites'
import styles from '../styles/Limites.module.scss'

export default function Limites() {
    return (
        <>
            <PageHeader titre="Limites et améliorations" sousTitre="Ce que j'ai choisi, et ce que je ferais autrement en production" />
            <div className={styles.liste}>
                {LIMITES.map((l) => {
                    const Icone = l.icone
                    return (
                        <article key={l.titre} className={styles.limite}>
                            <h2 className={styles.titre}>
                                <span className={styles.icone}><Icone size={20} aria-hidden="true" /></span>
                                {l.titre}
                            </h2>
                            <div>
                                <h3 className={styles.risque}>Le risque</h3>
                                <p>{l.risque}</p>
                            </div>
                            <div>
                                <h3 className={styles.amelioration}>L'amélioration</h3>
                                <p>{l.amelioration}</p>
                            </div>
                        </article>
                    )
                })}
            </div>
        </>
    )
}
