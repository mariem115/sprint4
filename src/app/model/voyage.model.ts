import { Circuit } from './circuit.model';

export class Voyage {
    idVoyage?: number;
    destination?: string;
    prix?: number;
    dateDepart?: Date;
    dateRetour?: Date;
    circuit?: Circuit;
}
