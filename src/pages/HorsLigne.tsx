import { Link } from 'react-router'
import PageHeader from '../components/PageHeader'
import ExtraitCode from '../components/ExtraitCode'
import { CODE_DECISION, CODE_RENVOI, CONTENU, ETAPES } from '../donnees/horsLigne'
import Hl from '../assets/passerelle-hors-ligne.webp'
import styles from '../styles/Detail.module.scss'

const DEPOT = "https://github.com/maelfavennec29760-ops/Badge-NFC/blob/main/gateway/src/main/java/gateway/"

export default function HorsLigne() {
    return (
        <>
            <PageHeader titre="Le mode hors ligne" sousTitre="Si le serveur tombe en panne, les portes continuent à s'ouvrir" />
            <section className={styles.cadre}>
                <div className={styles.haut}>
                    <div>
                        <h2>La passerelle prend le relais</h2>
                        <p>Dans une usine, on ne peut pas bloquer l'accès des portes parce que le serveur est en panne. La passerelle garde donc une copie des droits dans une base de données locale SQLite.</p>
                        <p>Pendant la panne, elle fait les mêmes vérifications que le serveur : la signature, l'UID, le badge bloqué, la porte et la fermeture du dimanche. Pour le salarié, rien ne change.</p>
                    </div>
                    <img src={Hl} className={styles.photo} alt="Connexion au serveur coupée, la passerelle permet quand même d'ouvrir les portes" width={434} height={400}/>
                </div>
            </section>
            <section className={styles.cadre}>
                <h2>Avant, pendant et après la panne</h2>
                <ol className={styles.etapes}>
                    {ETAPES.map((e, i) => (
                        <li key={e.titre}>
                            <span className={styles.rang}>{i + 1}</span>
                            <h3>{e.titre}</h3>
                            <p>{e.texte}</p>
                        </li>
                    ))}                    
                </ol>
            </section>
            <section className={styles.cadre}>
                <h2>Ce que contient SQLite</h2>
                <div className={styles.cartes}>
                    {CONTENU.map((c) => {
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
            <div className={styles.colonnes}>
                <ExtraitCode fichier="Passerelle.java" lien={DEPOT + "Passerelle.java"} code={CODE_DECISION} />
                <section className={`${styles.cadre} ${styles.explications}`}>
                    <h2>1. Décider seule</h2>
                    <p>La passerelle demande toujours au serveur en premier. S'il est injoignable, l'erreur est attrapée, et la décision se prend en locale.</p>
                    <h3>Pourquoi ne pas toujours décider en local ?</h3>
                    <p>Le serveur a les droits les plus récents. La copie peut avoir un peu de retard, donc elle ne sert qu'en secours.</p>
                </section>
            </div>
            <div className={styles.colonnes}>
                <ExtraitCode fichier="RenvoiPassage.java" lien={DEPOT + "RenvoiPassage.java"} code={CODE_RENVOI} />
                <section className={`${styles.cadre} ${styles.explications}`}>
                    <h2>2. Tout renvoyer</h2>
                    <p>Un passage n'est supprimé de SQLite que si le serveur a confirmé sa réception. Si la panne recommence, il attend le prochain essaie.</p>
                    <h3>Et si un passage est envoyé deux fois ?</h3>
                    <p>Chaque passage a un numéro unique, créé par la passerelle. Si le serveur l'a déjà reçu, il l'ignore.</p>
                </section>
            </div>
            <section className={styles.cadre}>
                <h2>Un badge perdu pendant une panne</h2>
                <p>La passerelle peut remplacer un badge sans le serveur, avec un code PIN. Elle crée un nouveau badge signé, bloque l'ancien, et prévient le serveur à son retour. Un nouveau salarié, lui, doit attendre : la passerelle ne le connaît pas encore.</p>
                <p>Il reste un compromis : si le réseau est coupé, un badge bloqué sur le site marche encore à la porte jusqu'à la reconnexion. J'en parle dans <Link to="/limites">les limites</Link>.</p>
            </section>
        </>
    )
}
