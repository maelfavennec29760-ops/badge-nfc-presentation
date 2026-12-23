import { CreditCard, FlaskConical, KeyRound, Server, WifiOff, type LucideIcon } from 'lucide-react'

export type Limite = { icone: LucideIcon, titre: string, risque: string, amelioration: string }

export const LIMITES: Limite[] = [
    {
        icone: CreditCard,
        titre: "Des cartes MIFARE Classic",
        risque: "Leur chiffrement est cassé depuis 2008 : avec du matériel spécialisé, une carte peut être clonée.",
        amelioration: "Des cartes DESFire, qui utilisent l'AES et prouvent leur identité sans jamais donner leur clé."
    },
    {
        icone: KeyRound,
        titre: "Des secrets sur le PC de la passerelle",
        risque: "Pour marcher hors ligne, elle garde la clé de signature et une copie des droits. Un PC volé aiderait à copier un badge.",
        amelioration: "Chiffrer le disque, désactiver la passerelle volée et changer la clé."
    },
    {
        icone: WifiOff,
        titre: "Un badge bloqué pendant une panne",
        risque: "La passerelle ne l'apprend qu'au retour du serveur. C'est un compromis : sinon, plus personne ne pourrait entrer.",
        amelioration: "Refuser l'accès hors ligne aux zones les plus sensibles."
    },
    {
        icone: Server,
        titre: "Un seul serveur possible",
        risque: "Les connexions temps réel sont gardées en mémoire, ce qui empêche d'en lancer plusieurs.",
        amelioration: "Ajouter un relais comme Redis (Pub/Sub), pour que chaque serveur reçoive les événements des autres."
    },
    // {
    //     icone: FlaskConical,
    //     titre: "Peu de tests hors de l'API",
    //     risque: "J'ai concentré les tests sur le cœur du projet. La décision hors ligne de la passerelle n'est pas encore testée.",
    //     amelioration: "Tester cette décision en premier, puis l'interface."
    // }
]
