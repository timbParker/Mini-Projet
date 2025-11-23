import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Espece } from '../interfaces/especes';

const URL = "http://localhost:3000/especes";

@Injectable({
  providedIn: 'root'
})
export class EspeceService {
  private readonly http: HttpClient = inject(HttpClient);

  getEspeces(): Observable<Espece[]> {
    return this.http.get<Espece[]>(URL);
  }
}
