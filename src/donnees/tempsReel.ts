import { ArrowDownToLine, ArrowLeftRight, RefreshCw } from 'lucide-react'

export const ETAPES = [
    { titre: "Le site ouvre le flux", texte: "En arrivant sur le tableau de bord, il se connecte au serveur et reste à l'écoute." },
    { titre: "Claire badge", texte: "Le serveur vérifie ses droits et enregistre le passage." },
    { titre: "Le serveur prévient", texte: "Il envoie l'événement à tous les tableaux de bord ouverts : qui, quelle porte, quel résultat." },
    { titre: "La porte s'allume", texte: "Le tableau de bord lit l'événement et allume la bonne porte, en vert ou en rouge." }
]

export const SOLUTIONS = [
    { icone: RefreshCw, titre: "Demander toutes les 2 secondes", texte: "Simple, mais presque toutes les requêtes reviennent vides, et la porte s'allume en retard." },
    { icone: ArrowLeftRight, titre: "WebSocket", texte: "Les deux côtés peuvent parler. C'est utile pour un chat, mais ici, seul le serveur a des choses à annoncer." },
    { icone: ArrowDownToLine, titre: "SSE, mon choix", texte: "Le serveur parle, les autres écoutent. C'est du simple HTTP, et le navigateur sait déjà le lire." }
]

export const CODE_SERVEUR = `// Extrait simplifié
private final List<SseEmitter> abonnes = new CopyOnWriteArrayList<>();

public SseEmitter abonner() {
    SseEmitter emitter = new SseEmitter(0L); // 0 = jamais d'expiration
    abonnes.add(emitter);
    return emitter;
}

@TransactionalEventListener
public void surPassage(PassageEvenement evenement) {
    abonnes.forEach(e -> envoyer(e, SseEmitter.event().name("passage").data(evenement)));
}`

export const CODE_SITE = `// Extrait simplifié : sans la reconnexion
const { ticket } = await appelApi('/api/flux/ticket', { method: "POST" })

const source = new EventSource(\`/api/flux?ticket=\${ticket}\`)

source.addEventListener("passage", (message) => {
    const evenement = JSON.parse(message.data)
    allumer(evenement) // La porte s'allume sur le plan
})`

export const CODE_PASSERELLE = `// Extrait simplifié
HttpRequest requete = HttpRequest.newBuilder(URI.create(urlServeur + "/api/gateway/flux"))
        .header("X-API-Key", cleApi)
        .header("Accept", "text/event-stream")
        .GET().build();

// Le flux est lu ligne par ligne, tant qu'il reste ouvert
if ("encodage".equals(type)) {
    demande.set(json.readValue(texte, DemandeEncodage.class));
} else if ("droits".equals(type)) {
    synchronisationDroits.synchroniser();
}`