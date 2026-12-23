import { NavLink, Outlet } from "react-router"
import type { LucideIcon } from "lucide-react"
import { House, MousePointerClick, Network, KeyRound, Radio, WifiOff, FlaskConical, TriangleAlert, GraduationCap, IdCard, ExternalLink } from 'lucide-react'
import styles from '../styles/Layout.module.scss'

// Un lien du menu : son chemin, son libellé et son icone
type LienMenu = { chemin: string, libelle: string, icone: LucideIcon }

const LIENS: LienMenu[] = [
    { chemin: '/', libelle: "Accueil", icone: House },
    { chemin: '/essayer', libelle: "Essayer", icone: MousePointerClick },
    { chemin: '/architecture', libelle: "Architecture", icone: Network },
    { chemin: '/badge-signe', libelle: "Le badge signé", icone: KeyRound },
    { chemin: '/temps-reel', libelle: "Le temps réel", icone: Radio },
    { chemin: '/hors-ligne', libelle: "Le mode hors ligne", icone: WifiOff },
    { chemin: '/qualite', libelle: "Tests et qualité", icone: FlaskConical },
    { chemin: '/limites', libelle: "Limites", icone: TriangleAlert },
    { chemin: '/apprentissage', libelle: "Ce que j'ai appris", icone: GraduationCap }
]

export default function Layout() {
    return (
        <div className={styles.app}>
            <nav className={styles.menu} aria-label="Navigation principale">
                <div className={styles.logo}>
                    <IdCard size={26} aria-hidden="true"/>
                    <span>Badge NFC</span>
                </div>
                <ul className={styles.liens}>
                    {LIENS.map((lien) => {
                        const Icone = lien.icone
                        return (
                            <li key={lien.chemin}>
                                <NavLink to={lien.chemin} end={lien.chemin === '/'} className={({ isActive }) => `${styles.lien} ${isActive ? styles.lienActif : ''}`}>
                                    <Icone size={18} aria-hidden="true"/>
                                    {lien.libelle}
                                </NavLink>
                            </li>
                        )
                    })}
                </ul>
                <div className={styles.pied}>
                    <a className={styles.deconnexion} href="https://github.com/maelfavennec29760-ops/Badge-NFC" target="_blank" rel="noreferrer">
                        <ExternalLink size={16} aria-hidden="true" />
                        Voir le code sur GitHub
                    </a>
                </div>                
            </nav>
            <main className={styles.contenu}>
                <Outlet />
            </main>
        </div>
    )
}