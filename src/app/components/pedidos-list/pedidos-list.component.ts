import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Pedido, EstadoPedido } from '../../models/pedido.model';
import { PedidosService } from '../../services/pedidos.service';
import { environment } from '../../../environments/environment';
import { ClientesService } from '../../services/clientes.service';

@Component({
  selector: 'app-pedidos-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './pedidos-list.component.html',
  styleUrl: './pedidos-list.component.css'
})
export class PedidosListComponent implements OnInit {
  private pedidosService = inject(PedidosService);
  private clientesService = inject(ClientesService);

  pedidos: Pedido[] = [];
  loading = false;
  error: string | null = null;
  EstadoPedido = EstadoPedido;
  apiBase = environment.apiUrl;

  ngOnInit(): void {
    this.cargarPedidos();
  }

  private cargarNombresClientes(pedidos: Pedido[]): void {
    pedidos.forEach(p => {
      if (!p.clienteNombre && p.clienteId) {
        this.clientesService.getNombreCliente(p.clienteId).subscribe({
          next: (nombre) => (p.clienteNombre = nombre || undefined),
          error: () => { /* ignorar errores de nombre para no romper la lista */ }
        });
      }
    });
  }

  cargarPedidos(): void {
    this.loading = true;
    this.error = null;

    this.pedidosService.getAll().subscribe({
      next: (data) => {
        this.pedidos = data;
        this.cargarNombresClientes(this.pedidos);
        this.loading = false;
      },
      error: (err) => {
        this.error = `Error al cargar pedidos. ¿Está levantado el backend en ${this.apiBase}? Verifique el endpoint /api/Pedidos.`;
        this.loading = false;
        console.error(err);
      }
    });
  }

  confirmarPedido(id: number): void {
    const ped = this.pedidos.find(x => x.pedidoId === id);
    const nombreCliente = ped?.clienteNombre ? ` (Cliente: ${ped?.clienteId} - ${ped?.clienteNombre})` : ` (Cliente: ${ped?.clienteId})`;
    if (confirm(`¿Confirmar este pedido${nombreCliente}?`)) {
      this.pedidosService.confirmar(id).subscribe({
        next: () => {
          this.cargarPedidos();
        },
        error: (err) => {
          alert('Error al confirmar pedido');
          console.error(err);
        }
      });
    }
  }

  anularPedido(id: number): void {
    const ped = this.pedidos.find(x => x.pedidoId === id);
    const nombreCliente = ped?.clienteNombre ? ` (Cliente: ${ped?.clienteId} - ${ped?.clienteNombre})` : ` (Cliente: ${ped?.clienteId})`;
    if (confirm(`¿Anular este pedido${nombreCliente}?`)) {
      this.pedidosService.anular(id).subscribe({
        next: () => {
          this.cargarPedidos();
        },
        error: (err) => {
          alert('Error al anular pedido');
          console.error(err);
        }
      });
    }
  }

  getEstadoClass(estado: EstadoPedido): string {
    switch (estado) {
      case EstadoPedido.Confirmado:
        return 'badge-success';
      case EstadoPedido.Anulado:
        return 'badge-danger';
      default:
        return 'badge-warning';
    }
  }
}
