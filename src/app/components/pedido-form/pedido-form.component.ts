import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PedidosService } from '../../services/pedidos.service';
import { CrearPedidoDto, CrearDetallePedidoDto } from '../../models/pedido.model';

@Component({
  selector: 'app-pedido-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './pedido-form.component.html',
  styleUrl: './pedido-form.component.css'
})
export class PedidoFormComponent {
  private fb = inject(FormBuilder);
  private pedidosService = inject(PedidosService);
  private router = inject(Router);

  pedidoForm: FormGroup;
  submitting = false;
  error: string | null = null;

  constructor() {
    this.pedidoForm = this.fb.group({
      clienteId: ['', [Validators.required, Validators.min(1)]],
      direccionEntrega: ['', [Validators.required, Validators.minLength(3)]],
      detalles: this.fb.array([])
    });

    // Agregar un detalle inicial
    this.agregarDetalle();
  }

  get detalles(): FormArray {
    return this.pedidoForm.get('detalles') as FormArray;
  }

  crearDetalleGroup(): FormGroup {
    return this.fb.group({
      productoId: ['', [Validators.required, Validators.min(1)]],
      cantidad: ['', [Validators.required, Validators.min(1)]],
      valorUnitario: ['', [Validators.required, Validators.min(0)]]
    });
  }

  agregarDetalle(): void {
    this.detalles.push(this.crearDetalleGroup());
  }

  eliminarDetalle(index: number): void {
    if (this.detalles.length > 1) {
      this.detalles.removeAt(index);
    }
  }

  calcularSubtotal(index: number): number {
    const detalle = this.detalles.at(index).value;
    return (detalle.cantidad || 0) * (detalle.valorUnitario || 0);
  }

  calcularTotal(): number {
    return this.detalles.controls.reduce((sum, control) => {
      const detalle = control.value;
      return sum + ((detalle.cantidad || 0) * (detalle.valorUnitario || 0));
    }, 0);
  }

  onSubmit(): void {
    if (this.pedidoForm.valid && !this.submitting) {
      this.submitting = true;
      this.error = null;

      const dto: CrearPedidoDto = this.pedidoForm.value;

      this.pedidosService.create(dto).subscribe({
        next: () => {
          this.router.navigate(['/']);
        },
        error: (err: any) => {
          const status = err?.status ?? 0;

          if ((status >= 200 && status < 400) || status === 0) {
            console.warn('Creación de pedido reportó error no crítico, continuando con navegación.', err);
            this.router.navigate(['/']);
            return;
          }
          //this.error = 'Error al crear el pedido. Por favor intente nuevamente.';
          this.submitting = false;
          console.error(err);
        }
      });
    }
  }

  cancelar(): void {
    this.router.navigate(['/']);
  }
}
