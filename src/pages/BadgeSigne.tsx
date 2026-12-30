import PageHeader from '../components/PageHeader'
import { BLOCS, FICHE, ETAPES, ATTAQUES } from '../donnees/badge'
import photo from '../assets/carte-lecteur.webp'
import styles from '../styles/BadgeSigne.module.scss'
import ExtraitCode from '../components/ExtraitCode'
import { Link } from 'react-router'

const CODE = `// On découpe "ABC123.k9xf2mQ" en deux morceaux
String identifiant = contenuCarte.substring(0, point);
String signatureLue = contenuCarte.substring(point + 1);

String signatureAttendue = calculerSignature(identifiant);

// Comparaison en temps constant
boolean valide = MessageDigest.isEqual(
        signatureAttendue.getBytes(StandardCharsets.UTF_8),
        signatureLue.getBytes(StandardCharsets.UTF_8)
);`

export default function BadgeSigne() {
    return (
        <>
            <PageHeader titre="Le badge signé" sousTitre="Comment savoir qu'une carte vient bien du système ?" />
            <section className={styles.cadre}>
                <div className={styles.haut}>
                    <div>
                        <h2>La carte</h2>
                        <dl className={styles.fiche}>
                            {FICHE.map((f) => (
                                <div key={f.nom}>
                                    <dt>{f.nom}</dt>
                                    <dd>{f.valeur}</dd>
                                </div>
                            ))}
                        </dl>
                        <div className={styles.definitions}>
                            <div>
                                <h3>L'UID, le numéro de la puce</h3>
                                <p>Il est donné par le fabricant de la carte. Il sert à vérifier que le badge est bien sur sa carte d'origine.</p>
                                <code>04A2B3C4</code>
                            </div>
                            <div>
                                <h3>L'UUID, l'identifiant du badge</h3>
                                <p>Il est créé au hasard par l'application. Il sert à retrouver le badge dans la base de données.</p>
                                <code>3f8a1c52-7b0e-4d96-a2f4-91c7e05b6d38</code>
                            </div>
                        </div>
                    </div>
                    <img src={photo} className={styles.photo} alt="Carte blanche posée sur le lecteur NFC, avec la LED verte allumée" width={1200} height={720}/>
                </div>
                <h2 className={styles.suite}>Ce qui est écrit dessus</h2>
                <p>L'UUID, puis sa signature. Aucun nom dans la puce : une carte trouvée par terre ne dit pas à qui elle appartient.</p>
                <div className={styles.blocs}>
                    {BLOCS.map((b) => (
                        <div key={b.numero} className={styles.bloc}>
                            <h3>Bloc {b.numero}</h3>
                            <code>
                                <span className={styles.identifiant}>{b.identifiant}</span>
                                <span className={styles.signature}>{b.signature}</span>
                            </code>
                        </div>
                    ))}
                </div>
                <ul className={styles.legende}>
                    <li><strong className={styles.identifiant}>UUID</strong> : 36 caractères</li>
                    <li><strong className={styles.signature}>Signature</strong> : 22 caractères, calculés avec une clé secrète</li>
                    <li>Le bloc 7 est sauté : c'est le "sector trailer", qui protège les blocs 4 à 6</li>
                </ul>
            </section>
            <section className={styles.cadre}>
                <h2>Comment un badge est créé</h2>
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
                <ExtraitCode fichier="SignatureBadge.java" lien="https://github.com/maelfavennec29760-ops/Badge-NFC/blob/main/backend/src/main/java/com/badgenfc/badge/SignatureBadge.java" code={CODE} />
                <section className={`${styles.cadre} ${styles.explications}`}>
                    <h2>La vérification</h2>
                    <p>Le serveur recalcule la signature à partir de l'identifiant lu, puis compare les deux. Un seul caractère modifié, et elles ne correspondent plus.</p>
                    <h3>Pourquoi signer plutôt que chiffrer ?</h3>
                    <p>L'identifiant n'est pas un secret. Il faut seulement prouver qu'il vient du système, et c'est le rôle d'une signature HMAC-SHA256.</p>
                    <h3>Pourquoi une signature raccourcie ?</h3>
                    <p>Une signature entière fait 32 octets. J'en garde 16 : c'est déjà impossible à deviner en pratique, et la carte a moins de blocs à lire.</p>
                </section>
            </div>
            <section className={styles.cadre}>
                <h2>Trois façons de tricher</h2>
                <div className={styles.attaques}>
                    {ATTAQUES.map((a) => {
                        const Icon = a.icone
                        return (
                            <article key={a.titre}>
                                <Icon size={20} aria-hidden="true"/>
                                <h3>{a.titre}</h3>
                                <p>{a.reponse}</p>
                                <code className={styles.motif}>{a.motif}</code>
                            </article>
                        )
                    })}
                </div>
                <p>Il reste une faille : avec du matériel spécialisé, on peut cloner une carte entière, UID compris. J'en parle dans <Link to="/limites">les limites</Link>.</p>
            </section>
        </>
    )
    
}
