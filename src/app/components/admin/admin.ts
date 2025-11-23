import { Component, inject, ChangeDetectorRef, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Adminservice } from '../../models/adminservice';
import { adminint } from '../../interfaces/adminint';

@Component({
  selector: 'app-admin',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin implements OnInit {
  admins: adminint[] = [];
  readonly adminservice: Adminservice = inject(Adminservice);
  loginForm: FormGroup;
  errorMessage: string = '';
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);
  private fb = inject(FormBuilder);

  constructor() {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.adminservice.getAdmin().subscribe(
      data => {
        this.admins = data;
        this.cdr.detectChanges();
      }
    );
  }

  login(): void {
    if (this.loginForm.valid) {
      const formUsername = this.loginForm.value.username;
      const formPassword = this.loginForm.value.password;
      
      const validAdmin = this.admins.find(
        admin => admin.username === formUsername && admin.password === formPassword
      );
      
      if (validAdmin) {
        this.router.navigate(['/dashboard']);
      } else {
        this.errorMessage = 'Nom d\'utilisateur ou mot de passe incorrect';
        this.cdr.detectChanges();
      }
    }
  }
}