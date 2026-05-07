import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Voyage } from '../model/voyage.model';
import { Circuit } from '../model/circuit.model';

@Injectable({
  providedIn: 'root'
})
export class VoyageService {

  circuits: Circuit[] = [
    { idCircuit: 1, nom: 'Circuit Sahara', description: 'Découverte du désert tunisien' },
    { idCircuit: 2, nom: 'Circuit Méditerranée', description: 'Tour des côtes méditerranéennes' },
    { idCircuit: 3, nom: 'Circuit Europe', description: 'Voyage à travers les capitales européennes' }
  ];

  voyages: Voyage[] = [
    {
      idVoyage: 1,
      destination: 'Douz',
      prix: 450,
      dateDepart: new Date('2026-06-01'),
      dateRetour: new Date('2026-06-07'),
      circuit: this.circuits[0]
    },
    {
      idVoyage: 2,
      destination: 'Tozeur',
      prix: 520,
      dateDepart: new Date('2026-07-10'),
      dateRetour: new Date('2026-07-17'),
      circuit: this.circuits[0]
    },
    {
      idVoyage: 3,
      destination: 'Hammamet',
      prix: 300,
      dateDepart: new Date('2026-08-05'),
      dateRetour: new Date('2026-08-12'),
      circuit: this.circuits[1]
    },
    {
      idVoyage: 4,
      destination: 'Paris',
      prix: 1200,
      dateDepart: new Date('2026-09-15'),
      dateRetour: new Date('2026-09-22'),
      circuit: this.circuits[2]
    },
    {
      idVoyage: 5,
      destination: 'Rome',
      prix: 1100,
      dateDepart: new Date('2026-10-01'),
      dateRetour: new Date('2026-10-08'),
      circuit: this.circuits[2]
    }
  ];

  constructor() { }

  listeVoyages(): Observable<Voyage[]> {
    return of(this.voyages);
  }

  listeCircuits(): Observable<Circuit[]> {
    return of(this.circuits);
  }
}
