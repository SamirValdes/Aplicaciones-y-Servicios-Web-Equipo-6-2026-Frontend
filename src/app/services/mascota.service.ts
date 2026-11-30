import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
 
import { environment } from '../../environments/environment';
import { Mascota, MascotaActualizar, MascotaCrear } from '../models/mascota.model';
 
@Injectable({ providedIn: 'root' })
export class MascotaService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/mascotas`;
 
  listar(): Observable<Mascota[]> {
    return this.http.get<Mascota[]>(this.base);
  }
 
  obtener(id: string): Observable<Mascota> {
    return this.http.get<Mascota>(`${this.base}/${id}`);
  }
 
  crear(datos: MascotaCrear): Observable<Mascota> {
    return this.http.post<Mascota>(this.base, datos);
  }
 
  actualizar(id: string, datos: MascotaActualizar): Observable<Mascota> {
    return this.http.put<Mascota>(`${this.base}/${id}`, datos);
  }
 
  eliminar(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}