import { Monitor, Nfc, Router, Server } from 'lucide-react'

// base : la base de données de la brique | lien : ce qui la relie à la suivante
export const BRIQUES = [
    { icone: Nfc, titre: "Lecteur NFC", techno: "ACR122U", role: "Il lit et écrit les cartes, et donne la réponse avec sa LED et son bip.", base: "", lien: "USB" },
    { icone: Router, titre: "Passerelle", techno: "Java, Spring Boot", role: "Elle fait le lien entre le lecteur et le serveur, et décide seule si le serveur est en panne.", base: "SQLite", lien: "REST + SSE" },
    { icone: Server, titre: "Serveur", techno: "Java, Spring Boot", role: "Il applique les règles d'accès et enregistre chaque passage.", base: "PostgreSQL", lien: "REST + SSE" },
    { icone: Monitor, titre: "Site web", techno: "React, TypeScript", role: "Il sert à gérer les salariés et les badges, et à suivre les portes en direct.", base: "", lien: "" }
]

export const CHOIX = [
    { titre: "Pourquoi une passerelle à part ?", texte: "Le serveur ne peut pas parler directement au lecteur : il faut un programme sur place pour faire le lien. Ici, il tourne sur mon PC avec le lecteur en USB. Dans une vraie usine, ce rôle revient au contrôleur de porte." },
    { titre: "Pourquoi deux bases de données ?", texte: "PostgreSQL garde toutes les données, côté serveur. SQLite est un simple fichier sur la passerelle, avec une copie des droits, mise à jour à chaque modification et chaque nuit. Si le serveur ne répond plus, la passerelle s'en sert pour décider seule." },
    { titre: "Qui a le droit de parler au serveur ?", texte: "L'administrateur se connecte et reçoit un token (JWT), qui l'identifie à chaque action. La passerelle a sa propre clé d'API, donnée à sa création et envoyée a chaque requête. Le serveur n'en garde que l'empreinte." }
]

