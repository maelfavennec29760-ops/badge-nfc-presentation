import PageHeader from '../components/PageHeader'
import ExtraitCode from '../components/ExtraitCode'
import Plan from '../assets/plan-usine.webp'
import { CODE_PASSERELLE, CODE_SERVEUR, CODE_SITE, ETAPES, SOLUTIONS } from '../donnees/tempsReel'
import styles from '../styles/Detail.module.scss'

const DEPOT = "https://github.com/maelfavennec29760-ops/Badge-NFC/blob/main/"

export default function TempsReel() {
    return (
        <>
            <PageHeader titre="Le temps réel" sousTitre="Comment une porte s'allume à l'écran sans recharger la page"/>
            <section className={styles.cadre}>
                <div className={styles.haut}>
                    <div>
                        <h2>Un appel téléphonique qu'on ne raccroche pas</h2>
                        <p>Le site se connecte une seule fois au serveur, puis il écoute. Dès qu'il se passe quelque chose, le serveur l'annonce dans cette connexion. C'est ce qu'on appelle un flux SSE (Server-Sent Events).</p>
                        <p>La passerelle a aussi son propre flux : c'est par là qu'elle apprend qu'il faut encoder un badge, ou que des droits ont changé.</p>                        
                    </div>
                    <img src={Plan} className={styles.photo} alt="Plan de l'usine, avec une led verte à la porte 6 (autorisation d'entrée pour ce salarié)" width={812} height={425} />
                </div>
            </section>
            <section className={styles.cadre}>
                <h2>Du badge à l'écran</h2>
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
            <div className={styles.colonnes}>
                <ExtraitCode fichier="FluxService.java" lien={DEPOT + "backend/src/main/java/com/badgenfc/service/FluxService.java"} code={CODE_SERVEUR}/>
                <section className={`${styles.cadre} ${styles.explications}`}>
                    <h2>1. Le serveur ouvre le flux</h2>
                    <p>Le serveur garde la liste de tous les tableaux de bord ouverts. À chaque passage, il envoie l'événement à chacun, et la porte s'allume partout en même temps.</p>
                    <h3>Pourquoi @TransactionalEventListener ?</h3>
                    <p>L'annonce ne part qu'une fois le passage enregistré en base. Le tableau de bord ne peut donc pas montrer un passage qui n'existe pas.</p>
                </section>
            </div>
            <div className={styles.colonnes}>
                <ExtraitCode fichier="useFlux.ts" lien={DEPOT + "frontend/src/api/useFlux.ts"} code={CODE_SITE} />
                <section className={`${styles.cadre} ${styles.explications}`}>
                    <h2>2. Le site écoute</h2>
                    <p>EventSource est fourni par le navigateur : il garde la connexion ouverte et réagit à chaque type d'événement.</p>
                    <h3>Pourquoi un ticket ?</h3>
                    <p>EventSource ne peut pas envoyer le JWT dans un en-tête. Plutôt que de le mettre dans l'adresse, le site demande un ticket à usage unique.</p>
                </section>
            </div>
            <div className={styles.colonnes}>
                <ExtraitCode fichier="FluxServeur.java" lien={DEPOT + "gateway/src/main/java/gateway/FluxServeur.java"} code={CODE_PASSERELLE} />
                <section className={`${styles.cadre} ${styles.explications}`}>
                    <h2>3. La passerelle écoute aussi</h2>
                    <p>Elle reçoit deux types d'événements : "encodage", pour écrire une carte, et "droits", pour mettre à jour sa copie locale de la base de données (SQLite).</p>
                    <h3>Et si la connexion se coupe ?</h3>
                    <p>La passerelle réessaie toutes les 5 secondes, et le site toutes les 3 secondes. À la reconnexion, chacun recharge ce qu'il a pu manquer.</p>
                </section>
            </div>
            <section className={styles.cadre}>
                <h2>Pourquoi SSE ?</h2>
                <div className={styles.cartes}>
                    {SOLUTIONS.map((s) => {
                        const Icon = s.icone
                        return (
                            <article key={s.titre}>
                                <Icon size={20} aria-hidden="true"/>
                                <h3>{s.titre}</h3>
                                <p>{s.texte}</p>
                            </article>
                        )
                    })}
                </div>
            </section>
        </>
    )
}
