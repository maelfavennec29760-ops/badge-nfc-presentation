import { Database, FlaskConical, Hand, Monitor, Router, Server, CreditCard, ServerOff } from 'lucide-react'

export const TESTS = [
    { icone: FlaskConical, titre: "Tests unitaires", texte: "Ils vérifient une règle à la fois, sans base ni réseau : la signature, les droits..." },
    { icone: Database, titre: "Tests d'intégration", texte: "Ils appellent la vraie API, avec un vrai PostgreSQL démarré dans Docker par Testcontainers." },
    { icone: Hand, titre: "Tests à la main", texte: "Le système complet, avec le vrai lecteur et de vraies cartes. J'ai aussi provoqué des pannes exprès, pour voir comment il réagit." }
]

export const CI = [
    { icone: Server, titre: "Le serveur", texte: "Compilation, puis les 45 tests." },
    { icone: Monitor, titre: "Le site web", texte: "Vérification du code avec ESLint, puis des types TypeScript et du build." },
    { icone: Router, titre: "La passerelle", texte: "Compilation, puis les 12 tests, sans lecteur branché." }
]

export const PANNES = [
    { icone: CreditCard, titre: "Une carte bancaire sur le lecteur", texte: "Elle est refusée proprement, et le passage est noté dans le journal." },
    { icone: Hand, titre: "La carte retirée trop tôt", texte: "L'encodage est annulé, et aucun badge n'est créé dans la base." },
    { icone: ServerOff, titre: "Le serveur coupé en plein encodage", texte: "La carte est écrite mais inconnue du système : elle n'ouvre aucune porte." },
    { icone: Router, titre: "Le serveur redémarre", texte: "La passerelle se reconnecte toute seule en 5 secondes." }
]

export const CODE_TEST = `// Un dimanche choisi, pour que le test marche n'importe quel jour
private static final Clock DIMANCHE =
        Clock.fixed(Instant.parse("2026-12-06T10:00:00Z"), PARIS);

@Test
void dimanche_estRefuse() {
    assertRefus(badger(DIMANCHE, THOMAS, CARTE, 2), "FERMETURE_DIMANCHE");
}

// Contenu recopié sur une autre carte : l'UID ne correspond plus
@Test
void badgeCopieSurUneAutreCarte_estRefuse() {
    assertRefus(badger(MERCREDI, THOMAS, "04FFFFFF", 2), "CARTE_NON_CORRESPONDANTE");
}`