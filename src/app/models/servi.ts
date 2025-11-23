import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Service } from '../interfaces/service';

const URL = "http://localhost:3000/services";

@Injectable({
  providedIn: 'root',
})
export class Servi {
  private readonly http: HttpClient = inject(HttpClient);

  getServices(): Observable<Service[]> {
    return this.http.get<Service[]>(URL);
  
}
    addService(service: Service): Observable<Service> {
    return this.http.post<Service>(URL, service);
  }


   suppService(id: String): Observable<void> {
    return this.http.delete<void>(`${URL}/${id}`);
  }



}

