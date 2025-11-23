import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule, DatePipe } from '@angular/common';
import { Reservation } from '../../interfaces/reservation';
import { ReservationService } from '../../models/reservationservice';


@Component({
  selector: 'app-formulaire',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './formulaire.html',
  styleUrl: './formulaire.css',
})
export class Formulaire { 
  private fb = inject(FormBuilder);
  private reservationService = inject(ReservationService);
  
  
  reservationForm: FormGroup = this.fb.group({
    nom: ['', [Validators.required, Validators.minLength(3)]],
    tel: ['', [Validators.required, Validators.pattern('^[0-9]{8,15}$')]],
    email: ['', [Validators.required, Validators.email]],
    randonnee: ['', Validators.required],
    date: ['', [Validators.required]],
    personnes: [1, [Validators.required, Validators.min(1), Validators.max(20)]],
  });

 


  onSubmit(): void {
    

    if (this.reservationForm.valid) {
  
      const reservationData: Reservation = this.reservationForm.value as Reservation;

      this.reservationService.addReservation(reservationData).subscribe({
        next: (response) => {
          console.log('Réservation ajoutée avec succès:', response);
  
          this.reservationForm.reset({ personnes: 1, randonnee: '', nom: '', tel: '', email: '', date: '' });
        },
        error: (err) => {
          console.error('Erreur lors de l\'ajout de la réservation:', err);
      
        }
      })
  }

  
}}