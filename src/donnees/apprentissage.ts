import { CodeXml, CreditCard, Nfc, PlugZap, ShieldCheck, Workflow } from 'lucide-react'

export const ACQUIS = [
    { icone: CodeXml, titre: "Java et Spring Boot", texte: "Je venais d'Express et Node.js. J'ai construit une API complète, avec sa sécurité, sa base de données et ses tests." },
    { icone: Nfc, titre: "Programmer du matériel", texte: "Lire et écrire une carte bloc par bloc, piloter une LED, et gérer une carte retirée trop tôt." },
    { icone: ShieldCheck, titre: "Penser aux pannes et aux triches", texte: "Pour chaque fonction, me demander : et si le serveur tombe ? Et si quelqu'un essaie de tricher ?" }
]

export const BUGS = [
    { icone: CreditCard, titre: "La carte bancaire qui faisait tout planter", probleme: "Une carte bancaire posée sur le lecteur arrêtait la passerelle, donc la porte. Sa réponse était trop courte, et Java levait une erreur que je n'attendais pas.", lecon: "Un vrai utilisateur ne fait pas toujours ce qui est prévu. Toutes les commandes passent maintenant par une seule méthode, qui gère cette erreur." },
    { icone: PlugZap, titre: "Le temps réel qui se coupait", probleme: "Le serveur devait envoyer un signal toutes les 20 secondes pour garder la connexion ouverte. Il ne partait jamais, et rien ne le signalait : il manquait l'annotation @EnableScheduling.", lecon: "Un code sans erreur n'est pas forcément un code qui marche. Il faut vérifier qu'il s'exécute vraiment." },
    { icone: Workflow, titre: "Vert chez moi, rouge sur GitHub", probleme: "Au premier lancement de la CI, la compilation a échoué. Une dépendance était déclarée deux fois : IntelliJ l'acceptait, Maven non.", lecon: "« Ça marche sur mon PC » ne suffit pas. Il faut le prouver sur une machine neuve." }
]