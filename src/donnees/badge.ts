import { Ban, Copy, PenLine } from 'lucide-react'

// Un bloc de la carte contient 16 caractères
export type Bloc = { numero: number, identifiant: string, signature: string }

// Faux badge, signé avec une fausse clé
export const BLOCS: Bloc[] = [
    { numero: 4, identifiant: "3f8a1c52-7b0e-4d", signature: "" },
    { numero: 5, identifiant: "96-a2f4-91c7e05b", signature: "" },
    { numero: 6, identifiant: "6d38.", signature: "rtuIKxiq3c-" },
    { numero: 8, identifiant: "", signature: "DqSVl8wNU7g" }
]

export const FICHE = [
    { nom: "Carte", valeur: "MIFARE Classic 1K" },
    { nom: "Mémoire", valeur: "16 secteurs de 4 blocs de 16 octets" },
    { nom: "Place utilisée", valeur: "4 blocs, soit 64 octets" },
    { nom: "Lecteur", valeur: "ACR122U, en USB" }
]

export const ETAPES = [
    { titre: "Sur le site", texte: "L'administrateur choisit un salarié et lance l'encodage." },
    { titre: "Sur le serveur", texte: "Il crée un UUID au hasard, puis le signe avec la clé secrète." },
    { titre: "Sur la passerelle", texte: "Elle écrit l'UUID et sa signature sur la carte posée." },
    { titre: "Retour au serveur", texte: "Il enregistre le badge, avec l'UID de la carte." },
]

export const ATTAQUES = [
    { icone: PenLine, titre: "Inventer un badge", motif: "SIGNATURE_INVALIDE", reponse: "Sans la clé secrète, impossible de calculer la bonne signature. Le badge est refusé avant même d'interroger la base de données." },
    { icone: Copy, titre: "Recopier un badge sur une autre carte", motif: "CARTE_NON_CORRESPONDANTE", reponse: "La signature est bonne, mais chaque puce a son propre numéro (UID). Il ne correspond pas à celui enregistré pour ce badge." },
    { icone: Ban, titre: "Utiliser un badge volé", motif: "BADGE_BLOQUE", reponse: "La carte est authentique, donc la signature ne suffit pas. Dès que le vol est signalé, le badge se bloque en un clic." }
]