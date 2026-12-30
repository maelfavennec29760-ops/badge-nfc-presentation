import { Route, Routes } from 'react-router'
import Layout from './layouts/Layout'
import Accueil from './pages/Accueil'
import Essayer from './pages/Essayer'
import Architecture from './pages/Architecture'
import BadgeSigne from './pages/BadgeSigne'
import Passerelle from './pages/Passerelle'
import TempsReel from './pages/TempsReel'
import HorsLigne from './pages/HorsLigne'
import Qualite from './pages/Qualite'
import Limites from './pages/Limites'
import Apprentissage from './pages/Apprentissage'

export default function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route index element={<Accueil />} />
                <Route path="essayer" element={<Essayer />} />
                <Route path="architecture" element={<Architecture />} />
                <Route path="badge-signe" element={<BadgeSigne />} />
                <Route path="passerelle" element={<Passerelle/> } />
                <Route path="temps-reel" element={<TempsReel />} />
                <Route path="hors-ligne" element={<HorsLigne />} />
                <Route path="qualite" element={<Qualite />} />
                <Route path="limites" element={<Limites />} />
                <Route path="apprentissage" element={<Apprentissage />} />
                {/* Adresse inconnue : retour à l'accueil */}
                <Route path="*" element={<Accueil />} />
            </Route>
        </Routes>
    )
}