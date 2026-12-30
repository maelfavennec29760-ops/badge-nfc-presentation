import PageHeader from '../components/PageHeader'
import ExtraitCode from '../components/ExtraitCode'
import { CI, CODE_TEST, TESTS, PANNES } from '../donnees/qualite'
import Test from '../assets/tests-serveur.webp'
import styles from '../styles/Detail.module.scss'

export default function Qualite() {
    return (
        <>
            <PageHeader titre="Tests et qualité" sousTitre="57 tests automatiques, relancés à chaque push"/>
            <section className={styles.cadre}>
                <div className={styles.haut}>
                    <div>
                        <h2>Trois façons de tester</h2>
                        <div className={styles.cartes}>
                            {TESTS.map((t) => {
                                const Icon = t.icone
                                return (
                                    <article key={t.titre}>
                                        <Icon size={20} aria-hidden="true"/>
                                        <h3>{t.titre}</h3>
                                        <p>{t.texte}</p>
                                    </article>
                                )
                            })}
                        </div>
                    </div>
                    <img src={Test} className={styles.photo} alt="Les 45 tests du serveur passent, toutes les classes de test sont en vert" width={519} height={269} />
                </div>
            </section>
            <div className={styles.colonnes}>
                <ExtraitCode fichier="DecisionLocaleTest.java" lien="https://github.com/maelfavennec29760-ops/Badge-NFC/blob/main/gateway/src/test/java/gateway/DecisionLocaleTest.java" code={CODE_TEST} />
                <section className={`${styles.cadre} ${styles.explications}`}>
                    <h2>Tester surtout les refus</h2>
                    <p>Dans un contrôle d'accès, le pire bug est d'ouvrir à la mauvaise personne. Chaque motif de refus a donc son test, sur le serveur comme sur la passerelle.</p>
                    <h3>Comment tester la fermeture du dimanche ?</h3>
                    <p>Le code ne lit pas directement l'heure du PC : il utilise une horloge qu'on lui donne. Dans les tests, je lui en donne une bloquée sur un dimanche.</p>
                </section>
            </div>
            <section className={styles.cadre}>
                <h2>À chaque push, GitHub Actions vérifie tout</h2>
                <div className={styles.cartes}>
                    {CI.map((c) => {
                        const Icon = c.icone
                        return (
                            <article key={c.titre}>
                                <Icon size={20} aria-hidden="true"/>
                                <h3>{c.titre}</h3>
                                <p>{c.texte}</p>
                            </article>
                        )
                    })}
                </div>
            </section>
            <section className={styles.cadre}>
                <h2>Et quand ça se passe mal ?</h2>
                <div className={styles.cartes}>
                    {PANNES.map((p) => {
                        const Icon = p.icone
                        return (
                            <article key={p.titre}>
                                <Icon size={20} aria-hidden="true"/>
                                <h3>{p.titre}</h3>
                                <p>{p.texte}</p>
                            </article>
                        )
                    })}
                </div>
            </section>
        </>
    )
}
