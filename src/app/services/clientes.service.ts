import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, of } from 'rxjs';
import { environment } from '../../environments/environment';

export interface ClienteDto {
  clienteId: number;
  identificacion?: string;
  nombre?: string;
  direccion?: string;
}

@Injectable({ providedIn: 'root' })
export class ClientesService {
  private http = inject(HttpClient);
  private cache = new Map<number, string>();
  private apiUrl = `${environment.apiUrl}/api/Clientes`;

  getNombreCliente(clienteId: number): Observable<string> {
    if (this.cache.has(clienteId)) {
      return of(this.cache.get(clienteId) as string);
    }

    // Intentamos obtener el cliente por id. Si falla, devolvemos cadena vacía.
    return this.http.get<ClienteDto>(`${this.apiUrl}/${clienteId}`).pipe(
      map((c) => {
        const nombre = (c && (c as any).nombre) || '';
        this.cache.set(clienteId, nombre);
        return nombre;
      })
    );
  }
}
