import { Clock, CreditCard, ListChecks } from 'lucide-react'

export const ETAPES = [
    { titre: "Avant la panne", texte: "La passerelle garde une copie des droits, mise à jour à chaque modification et chaque nuit à 3 h." },
    { titre: "Le serveur ne répond plus", texte: "Au bout de 3 seconde sans réponse, elle décide seule avec sa copie locale (SQLite)." },
    { titre: "Rien n'est perdu", texte: "Chaque passage est gardé dans SQLite, avec son heure exacte et son résultat." },
    { titre: "Le serveur revient", texte: "La passerelle renvoie tout ce qui est en attente, puis refait sa copie des droits." }
]

export const CONTENU = [
    { icone: ListChecks, titre: "Les droits", texte: "Pour chaque badge : le salarié, l'UID de sa carte, ses portes, et s'il est bloqué." },
    { icone: Clock, titre: "Les passages et les pointages", texte: "Ceux faits pendant la panne, en attente d'être envoyés au serveur." },
    { icone: CreditCard, titre: "Les badges remplacés", texte: "Les nouveaux badges encodés sans le serveur, à lui transmettre en premier." }
]

export const CODE_DECISION = `// Extrait simplifié
try {
    return client.envoyerPassage(demande); // Le serveur décide
} catch (ServeurInjoignableException e) {
    etat.changer(false); // Affiche "HORS LIGNE"
    ReponseServeur reponse = decisionLocale.decider(
            demande.contenuBadge(), demande.uidCarte(), demande.numeroPorte());
    garderTrace(demande, reponse); // Dans SQLite
    return reponse;
}`

export const CODE_RENVOI = `// Extrait simplifié : au retour du serveur, et toutes les minutes
for (PassageHorsLigne passage : fileAttente.lister()) {
    try {
        client.envoyerPassageHorsLigne(passage);
        fileAttente.supprimer(passage.evenementUuid());
    } catch (ServeurInjoignableException e) {
        return; // Encore en panne : on garde le reste pour plus tard
    }
}`