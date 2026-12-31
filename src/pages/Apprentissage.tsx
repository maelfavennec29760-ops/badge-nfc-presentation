import PageHeader from '../components/PageHeader'
import { ACQUIS, BUGS } from '../donnees/apprentissage'
import bouton from '../styles/Button.module.scss'
import accueil from '../styles/Accueil.module.scss'
import limites from '../styles/Limites.module.scss'
import styles from '../styles/Detail.module.scss'

export default function Apprentissage() {
    return (
        <>
            <PageHeader titre="Ce que j'ai appris" sousTitre="Un mois de travail, des premières lignes de Java à un système complet"/>
            <section className={styles.cadre}>
                <h2>Ce que je ne savais pas faire en novembre</h2>
                <div className={styles.cartes}>
                    {ACQUIS.map((a) => {
                        const Icon = a.icone
                        return (
                            <article key={a.titre}>
                                <Icon size={20} aria-hidden="true"/>
                                <h3>{a.titre}</h3>
                                <p>{a.texte}</p>
                            </article>
                        )
                    })}
                </div>
            </section>
            <div className={limites.liste}>
                {BUGS.map((b) => {
                    const Icon = b.icone
                    return (
                        <article key={b.titre} className={limites.limite}>
                            <h2 className={limites.titre}>
                                <span className={limites.icone}><Icon size={20} aria-hidden="true" /></span>
                                {b.titre}
                            </h2>
                            <div>
                                <h3 className={limites.risque}>Le problème</h3>
                                <p>{b.probleme}</p>
                            </div>
                            <div>
                                <h3 className={limites.amelioration}>Ce que j'en retiens</h3>
                                <p>{b.lecon}</p>
                            </div>
                        </article>
                    )
                })}
            </div>
            <div className={accueil.textes}>
                <section>
                    <h2>Le plus difficile</h2>
                    <p>Ce n'était pas le projet en lui-même, mais le passage d'Express et Node.js à Java et Spring Boot, donc à un langage orienté objet et fortement typé. Je connaissais déjà les API, mais pas cette façon de les écrire.</p>
                </section>
                <section>
                    <h2>Ce que je ferais autrement</h2>
                    <p>Je changerais le type de carte, pour des DESFire, qui utilisent l'AES, un chiffrement moderne, toujours considéré comme sûr. Pour le reste, je suis content du résultat pour un premier projet en Java.</p>
                </section>
            </div>
            <div className={accueil.contact}>
                <p>Je recherche une alternance en développement full stack, spécialisée back-end : Java / Spring ou C# / .NET.</p>
                <a href="https://www.linkedin.com/in/mael-favennec-a8639542a/" target="_blank" rel="noreferrer" className={`${bouton.button} ${bouton.primaire}`}>Contactez-moi</a>
            </div>
        </>
    )
}
