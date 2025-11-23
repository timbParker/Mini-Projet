import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, ɵInternalFormsSharedModule } from '@angular/forms';
import { EspeceService } from '../../models/espece-service';
import { Servi } from '../../models/servi';
import { Service } from '../../interfaces/service';
import { ReservationService } from '../../models/reservationservice';
import { Reservation } from '../../interfaces/reservation';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule, DatePipe, CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  readonly especeService = inject(EspeceService);
  readonly serviceService = inject(Servi);
  readonly reservationService = inject(ReservationService);
  private cdr = inject(ChangeDetectorRef);

  services: Service[] = [];
  reservations: Reservation[] = [];



  ngOnInit(): void {
    this.serviceService.getServices().subscribe(
      data => {
        this.services = data;
        this.cdr.detectChanges();
      }


    );


    this.reservationService.getReservations().subscribe(
      data => {
        this.reservations = data;
        this.cdr.detectChanges();
      }
    )


  }











  servicesForm = new FormGroup({
    id: new FormControl(''),
    nom: new FormControl(''),
    duree: new FormControl(''),
    description: new FormControl(''),
    prix: new FormControl(0),
  });


  addService(): void {
    const newService: Service = {
      id: (this.servicesForm.get('id')?.value ?? '') as unknown as String,
      nom: (this.servicesForm.get('nom')?.value ?? '') as unknown as String,
      duree: (this.servicesForm.get('duree')?.value ?? '') as unknown as String,
      description: (this.servicesForm.get('description')?.value ?? '') as unknown as String,
      prix: (Number(this.servicesForm.get('prix')?.value ?? 0)) as unknown as Number,
    };

    this.serviceService.addService(newService).subscribe(
      (service) => {
        this.services.push(service);
        this.cdr.detectChanges();
        this.servicesForm.reset();
      });


  }

  deleteService(id: String): void {
    this.serviceService.suppService(id).subscribe(() => {

      this.services = this.services.filter(s => s.id !== id);
      this.cdr.detectChanges();
    });
  }

  suppres(id:string): void {
    this.reservationService.deleteReservation(id).subscribe(()=> {
      this.reservations=this.reservations.filter(r=> r.id!== id);
      this.cdr.detectChanges();
    })
  }


}
