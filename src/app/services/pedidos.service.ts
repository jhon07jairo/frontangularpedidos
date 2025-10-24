import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Pedido, CrearPedidoDto } from '../models/pedido.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PedidosService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/Pedidos`;

  getAll(): Observable<Pedido[]> {
    return this.http.get<Pedido[]>(this.apiUrl);
  }

  // Algunos backends devuelven 201 Created con cuerpo vacío o con content-type no JSON.
  // Para evitar errores de parseo (aunque el pedido se cree bien), solicitamos texto y lo ignoramos.
  create(dto: CrearPedidoDto): Observable<void> {
    return this.http.post(this.apiUrl, dto, { responseType: 'text' }).pipe(map(() => void 0));
  }

  confirmar(id: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}/confirmar`, {});
  }

  anular(id: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}/anular`, {});
  }
}
