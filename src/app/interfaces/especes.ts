export interface Espece {
  id?: string;
  nom: string;
  type: 'Oiseau' | 'Mammifère' | 'Reptile' | 'Poisson' | 'Plante';
  statut: 'Commun' | 'Rare' | 'Menacé';
  description: string;
  img: string;
  dateDecouverte?: Date;
  dernierObservation?: Date;
}


