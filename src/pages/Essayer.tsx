import { useRef, useState } from 'react'
import PageHeader from '../components/PageHeader'
import PlanUsine, { type Leds } from '../components/PlanUsine'
import { SALARIES, aLeDroit } from '../donnees/droits'
import styles from '../styles/Essayer.module.scss'

export default function Essayer() {
    const [salarie, setSalarie] = useState(SALARIES[0])
    const [leds, setLeds] = useState<Leds>({})
    const [message, setMessage] = useState("")
    const minuteurs = useRef<Record<string, number>>({})

    function badger(numero: number) {
        const svgId = `porte-${numero}`
        const autorise = aLeDroit(salarie, numero);
        setMessage(`${autorise ? 'Accès autorisé' : 'Accès refusé'} - ${salarie.prenom} (porte ${numero})`)
        setLeds((prev) => ({
            ...prev,
            [svgId]: autorise ? "AUTORISE" : "REFUSE"
        }))
        window.clearTimeout(minuteurs.current[svgId])
        minuteurs.current[svgId] = window.setTimeout(() => {
            setLeds((prev) => ({ ...prev, [svgId]: null }))
        }, 2000)
    }

    return (
        <>
            <PageHeader titre="Essayer le système" sousTitre="Simulation : choisissez un salarié, puis cliquez sur une porte" />
            <div className={styles.salaries} role="group" aria-label="Choisir un salarié">
                {SALARIES.map((s) => {
                    const choisi = s.prenom === salarie.prenom
                    return (
                        <button key={s.prenom} type="button" aria-pressed={choisi}
                            className={`${styles.carte} ${choisi ? styles.choisi : ''}`}
                            onClick={() => setSalarie(s)}>
                            <span className={styles.avatar} aria-hidden="true">{s.prenom[0]}</span>
                            <span className={styles.infos}>
                                <strong>{s.prenom}</strong>
                                <span>{s.role}</span>
                                <span className={styles.zones}>{s.zones}</span>
                            </span>
                        </button>
                    )
                })}
            </div>
            <PlanUsine leds={leds} onPorte={badger} />
            <p className={styles.message} aria-live="polite">
                {message || "Choisissez un salarié, puis cliquez sur une porte."}
            </p>
        </>
    )
}