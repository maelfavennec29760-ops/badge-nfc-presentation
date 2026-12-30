import PageHeader from '../components/PageHeader'
import ExtraitCode from '../components/ExtraitCode'
import { MODES, TRAJET } from '../donnees/passerelle'
import Acces from '../assets/passerelle-acces.webp'
import Encodage from '../assets/passerelle-encodage.webp'
import styles from '../styles/Detail.module.scss'

const CODE = `// Extrait simplifié : sans les logs ni la gestion des erreurs
if (lecteur.attendreCarte(1000)) {
    String uid = lecteur.lireUid();
    String contenu = lireContenuOuVide();
    ReponseServeur reponse = envoyer(uid, contenu);

    if (reponse.autorise()) {
        lecteur.signalerAutorise(); // LED verte, un bip
    } else {
        lecteur.signalerRefuse();   // LED rouge, deux bips
    }
    lecteur.attendreRetrait(0);
}`

export default function Passerelle() {
    return (
        <>
            <PageHeader titre="La passerelle" sousTitre="Le programme qui relie le lecteur NFC au serveur"/>
            <section className={styles.cadre}>
                <div className={styles.haut}>
                    <div>
                        <h2>Un programme, deux modes</h2>
                        <p>Au démarrage, on choisit si elle garde une porte ou si elle sert de pointeuse.</p>
                        <div className={styles.cartes}>
                            {MODES.map((m) => {
                                const Icon = m.icone
                                return (
                                    <article key={m.titre}>
                                        <Icon  size={20} aria-hidden="true"/>
                                        <h3>{m.titre}</h3>
                                        <p>{m.texte}</p>
                                    </article>
                                )
                            })}
                        </div>
                    </div>
                    <img src={Acces} className={styles.photo} alt="La passerelle affiche : accès autorisé, Claire Morvan, porte n° 1" width={431} height={219} />
                </div>
            </section>
            <section className={styles.cadre}>
                <h2>De la carte posée à la LED verte</h2>
                <ol className={styles.etapes}>
                    {TRAJET.map((t, i) => (
                        <li key={t.titre}>
                            <span className={styles.rang}>{i + 1}</span>
                            <h3>{t.titre}</h3>
                            <p>{t.texte}</p>
                        </li>
                    ))}
                </ol>
            </section>
            <section className={styles.cadre}>
                <div className={styles.haut}>
                    <div>
                        <h2>Encoder un badge</h2>
                        <p>Le site demande un nouveau badge, et la passerelle reçoit tout de suite la demande par le flux SSE. Elle met les passages en pause et attend une carte pendant 30 secondes.</p>
                        <p>Elle écrit le badge, puis <strong>relit la carte</strong> pour vérifier que tout est bien enregistré. Ensuite, elle envoie l'UID de la carte au serveur, et reprend son mode normal.</p>
                    </div>
                    <img src={Encodage} className={styles.photo} alt="La passerelle encode le badge de Claire Morvan, vérification à 75 %" width={616} height={251}/>
                </div>
            </section>
            <div className={styles.colonnes}>
                <ExtraitCode fichier="Passerelle.java" lien="https://github.com/maelfavennec29760-ops/Badge-NFC/blob/main/gateway/src/main/java/gateway/Passerelle.java" code={CODE} />
                <section className={`${styles.cadre} ${styles.explications}`}>
                    <h2>Une boucle qui attend les cartes</h2>
                    <p>La passerelle attend une carte pendant une seconde, puis recommence. Entre deux attentes, elle regarde si le site lui a demandé d'encoder un badge.</p>
                    <h3>Pourquoi demander au serveur ?</h3>
                    <p>Il a toujours les droits à jour. La passerelle ne décide seule que s'il ne répond plus.</p>
                    <h3>Pourquoi attendre que la carte soit retirée ?</h3>
                    <p>Sinon, une carte laissée sur le lecteur serait relue en boucle, et le même passage serait enregistré plusieurs fois.</p>
                </section>
            </div>
        </>
    )
}