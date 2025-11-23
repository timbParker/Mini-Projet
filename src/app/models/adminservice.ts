import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { adminint } from '../interfaces/adminint';

const URL="http://localhost:3000/admins"

@Injectable({
  providedIn: 'root',
})
export class Adminservice {
  private readonly http:HttpClient=inject(HttpClient);

  getAdmin(): Observable<adminint[]>{
    return this.http.get<adminint[]>(URL);

  }

  
}
