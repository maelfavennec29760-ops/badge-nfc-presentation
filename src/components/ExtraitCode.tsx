import styles from '../styles/ExtraitCode.module.scss'

type Props = {
    fichier: string // Le nom affiché, ex : "SignatureBadge.java"
    lien: string    // L'adresse du fichier sur GitHub
    code: string
}

export default function ExtraitCode({ fichier, lien, code }: Props) {
    return (
        <figure className={styles.extrait}>
            <figcaption className={styles.entete}>
                <span>{fichier}</span>
                <a href={lien} target="_blank" rel="noreferrer">Voir le fichier complet</a>
            </figcaption>
            <pre className={styles.code}>
                <code>{code}</code>
            </pre>
        </figure>
    )
}