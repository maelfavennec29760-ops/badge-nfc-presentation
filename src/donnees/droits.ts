export type Salarie = { prenom: string, role: string, zones: string, portes: number[] }

export const SALARIES: Salarie[] = [
    { prenom: "Claire", role: "Direction",zones: "Toutes les zones", portes: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
    { prenom: "Thomas", role: "Opérateur",zones: "Accueil, Atelier", portes: [1, 2, 9] },
    { prenom: "Samira", role: "Magasinière",zones: "Accueil, Atelier, Entrepôt", portes: [1, 2, 7, 8, 9] }
]

export function aLeDroit(salarie: Salarie, numero: number) {
    return salarie.portes.includes(numero)
}