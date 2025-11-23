import { Component, inject, ChangeDetectorRef, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { CommonModule } from '@angular/common';
import { Service } from '../../interfaces/service';
import { Servi } from '../../models/servi';

@Component({
  selector: 'app-services',
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services implements OnInit {
  services: Service[] = [];
  readonly servi: Servi = inject(Servi);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.servi.getServices().subscribe(
      data => {
        this.services = data;
        this.cdr.detectChanges();
      }
    );
  }

  
}