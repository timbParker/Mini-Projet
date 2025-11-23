import { Component, inject, OnInit } from '@angular/core';
import { Espece } from '../../interfaces/especes';
import { EspeceService } from '../../models/espece-service';
import { CommonModule, DatePipe } from '@angular/common';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-especes',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './especes.html',
  styleUrl: './especes.css',
})
export class Especes implements OnInit {
  showDescriptions: boolean[] = [];
  private toutesEspeces: Espece[] = []; 
  public filteredEspeces: Espece[] = []; 
  readonly especeService: EspeceService = inject(EspeceService);

  ngOnInit(): void {
    this.displayEspeces();
  }

  displayEspeces(): void {
    this.especeService.getEspeces().subscribe({
      next: (data: Espece[]) => {
        this.toutesEspeces = data;
        
        
        this.filteredEspeces = [...data]; 
        
        this.showDescriptions = new Array(data.length).fill(false);
      },
      error: (err) => {
        console.error("Erreur lors de la récupération des espèces :", err);
      }
    });
  }

  filterEspeces(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    const terme = inputElement.value.toLowerCase().trim();

    if (!terme) {
      this.filteredEspeces = [...this.toutesEspeces];
    } else {
      this.filteredEspeces = this.toutesEspeces.filter(espece =>
        espece.nom.toLowerCase().includes(terme) ||
        espece.statut.toLowerCase().includes(terme)
      );
    }
    
    this.showDescriptions = new Array(this.filteredEspeces.length).fill(false);
  }

  toggleDescription(index: number): void {
    this.showDescriptions[index] = !this.showDescriptions[index];
  }
}