import { Component, OnInit } from '@angular/core';
import { Voyage } from '../model/voyage.model';
import { VoyageService } from '../services/voyage.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-voyages',
  imports: [CommonModule],
  templateUrl: './voyages.component.html',
  styleUrl: './voyages.component.css'
})
export class VoyagesComponent implements OnInit {

  voyages!: Voyage[];

  constructor(private voyageService: VoyageService) { }

  ngOnInit(): void {
    this.chargerVoyages();
  }

  chargerVoyages() {
    this.voyageService.listeVoyages().subscribe(vs => {
      console.log(vs);
      this.voyages = vs;
    });
  }
}
