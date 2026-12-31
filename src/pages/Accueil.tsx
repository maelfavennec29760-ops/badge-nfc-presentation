import { Link } from 'react-router'
import { Clock, DoorOpen, WifiOff } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import bouton from '../styles/Button.module.scss'
import styles from '../styles/Accueil.module.scss'

const POINTS = [
    { icone: DoorOpen, titre: "Ouvrir les portes", texte: "Chaque rôle a ses zones, et un badge perdu se bloque en un clic." },
    { icone: Clock, titre: "Pointer", texte: "Le même badge enregistre les arrivées et les départs." },
    { icone: WifiOff, titre: "Continuer sans serveur", texte: "En cas de panne, la passerelle décide seule, puis synchronise tout." }
]

export default function Accueil() {
    return (
        <>
            <PageHeader titre="Badge NFC" sousTitre="Contrôle d'accès et pointeuse, du lecteur physique au site web" />
            <div className={styles.hero}>
                <video src="/badge-nfc-demo.mp4" className={styles.video} poster="/demo-couverture.jpg" controls playsInline preload="none" aria-label="Vidéo de démonstration du projet Badge NFC"/>
                <div className={styles.resume}>
                    <div className={styles.points}>
                        {POINTS.map((p) => {
                            const Icone = p.icone
                            return (
                                <article key={p.titre} className={styles.point}>
                                    <Icone size={20} aria-hidden="true" />
                                    <h2>{p.titre}</h2>
                                    <p>{p.texte}</p>
                                </article>
                            )
                        })}
                    </div>
                    <div className={styles.actions}>
                        <Link to="/essayer" className={`${bouton.button} ${bouton.primaire}`}>Essayer le système</Link>
                        <a href="https://github.com/maelfavennec29760-ops/Badge-NFC" target="_blank" rel="noreferrer" className={`${bouton.button} ${bouton.secondaire}`}>Voir le code</a>
                    </div>
                </div>
            </div>
            <div className={styles.textes}>
                <section>
                    <h2>Pourquoi ce projet ?</h2>
                    <p>Je prépare une formation de développeur full stack, spécialisée back-end, et je cherche une alternance pour la suivre. J'ai construit ce projet pour appuyer ma candidature, et pour commencer à apprendre Java sur un cas concret.</p>
                    <p>Pendant 7 ans, j'ai travaillé dans le nettoyage agroalimentaire. J'y utilisais des cartes de pointage et d'accès, sans jamais me demander ce qu'il y avait derrière. J'ai eu envie de le construire. Et ce projet mêle le web et le matériel, avec un vrai lecteur et de vraies cartes.</p>
                    <h2>Ce qui me plaît</h2>
                    <p>Construire une API, écrire les services, puis connecter le tout au front-end et voir que ça fonctionne (ou pas !).</p>
                </section>
                <section>
                    <h2>Comment j'ai utilisé l'IA</h2>
                    <p>Je n'aurais pas pu réaliser ce projet seul : je l'ai construit avec Claude comme tuteur. Il m'a proposé une bonne partie du code. J'en ai complété certains passages et écrit d'autres moi-même, qu'il corrigeait ensuite.</p>
                    <p>L'idée, les fonctionnalités et les essais avec le vrai lecteur viennent de moi. J'ai aussi relu ce qu'il proposait, et je l'ai parfois corrigé. Mon but était de comprendre ce que je construisais, pas seulement d'avoir un résultat.</p>
                </section>
            </div>
            <div className={styles.contact}>
                <p>Vous cherchez un alternant en Java / Spring ou C# / .NET ?</p>
                <a href="https://www.linkedin.com/in/mael-favennec-a8639542a/" target="_blank" rel="noreferrer" className={`${bouton.button} ${bouton.primaire}`}>Contactez-moi</a>
            </div>
        </>
    )
}
