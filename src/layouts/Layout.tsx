import { useState } from 'react'
import { NavLink, Outlet } from "react-router"
import type { LucideIcon } from "lucide-react"
import { House, MousePointerClick, Network, KeyRound, Radio, WifiOff, FlaskConical, TriangleAlert, GraduationCap, IdCard, ExternalLink, Menu, X, Router } from 'lucide-react'
import styles from '../styles/Layout.module.scss'

// Un lien du menu : son chemin, son libellé et son icone
type LienMenu = { chemin: string, libelle: string, icone: LucideIcon }

const LIENS: LienMenu[] = [
    { chemin: '/', libelle: "Accueil", icone: House },
    { chemin: '/essayer', libelle: "Essayer", icone: MousePointerClick },
    { chemin: '/architecture', libelle: "Architecture", icone: Network },
    { chemin: '/badge-signe', libelle: "Le badge signé", icone: KeyRound },
    { chemin: '/passerelle', libelle: "La passerelle", icone: Router },
    { chemin: '/temps-reel', libelle: "Le temps réel", icone: Radio },
    { chemin: '/hors-ligne', libelle: "Le mode hors ligne", icone: WifiOff },
    { chemin: '/qualite', libelle: "Tests et qualité", icone: FlaskConical },
    { chemin: '/limites', libelle: "Limites", icone: TriangleAlert },
    { chemin: '/apprentissage', libelle: "Ce que j'ai appris", icone: GraduationCap }
]

export default function Layout() {
    // Seulement utile sur mobile : ailleurs, le menu est toujours visible
    const [menuOuvert, setMenuOuvert] = useState(false)

    return (
        <div className={styles.app}>
            <nav className={`${styles.menu} ${menuOuvert ? styles.menuOuvert : ''}`} aria-label="Navigation principale"
                onKeyDown={(e) => { if (e.key === 'Escape') setMenuOuvert(false) }}>
                <div className={styles.logo}>
                    <IdCard size={26} aria-hidden="true"/>
                    <span className={styles.libelle}>Badge NFC</span>
                </div>
                <button type="button" className={styles.boutonMenu} aria-expanded={menuOuvert} aria-controls="liens-menu"
                    aria-label={menuOuvert ? "Fermer le menu" : "Ouvrir le menu"} onClick={() => setMenuOuvert(!menuOuvert)}>
                    {menuOuvert ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
                </button>
                <ul id="liens-menu" className={styles.liens}>
                    {LIENS.map((lien) => {
                        const Icone = lien.icone
                        return (
                            <li key={lien.chemin}>
                                <NavLink to={lien.chemin} end={lien.chemin === '/'} onClick={() => setMenuOuvert(false)} className={({ isActive }) => `${styles.lien} ${isActive ? styles.lienActif : ''}`}>
                                    <Icone size={18} aria-hidden="true"/>
                                    <span className={styles.libelle}>{lien.libelle}</span>
                                </NavLink>
                            </li>
                        )
                    })}
                </ul>
                <div className={styles.pied}>
                    <a className={styles.deconnexion} href="https://github.com/maelfavennec29760-ops/Badge-NFC" target="_blank" rel="noreferrer">
                        <ExternalLink size={16} aria-hidden="true" />
                        <span className={styles.libelle}>Voir le code sur GitHub</span>
                    </a>
                </div>
            </nav>
            <main className={styles.contenu}>
                <Outlet />
            </main>
        </div>
    )
}