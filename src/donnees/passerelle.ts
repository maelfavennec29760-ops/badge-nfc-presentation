import { Clock, DoorOpen } from 'lucide-react'

export const MODES = [
    { icone: DoorOpen, titre: "Porte", texte: "On lui donne un numéro de porte. À chaque badge, elle demande au serveur si le salarié a le droit d'entrer." },
    { icone: Clock, titre: "Pointeuse", texte: "Le salarié passe sa carte, et le serveur répond s'il s'agit d'une entrée ou d'une sortie." }
]

export const TRAJET = [
    { titre: "La carte est posée", texte: "La passerelle lit l'UID, puis le contenu du badge." },
    { titre: "Elle demande au serveur", texte: "Elle envoie tout, avec l'heure et le numéro de la porte." },
    { titre: "Le serveur décide", texte: "Il vérifie la signature, l'UID et les droits, puis il répond." },
    { titre: "Elle donne la réponse", texte: "LED verte et un bip, ou LED rouge et deux bips." }
]