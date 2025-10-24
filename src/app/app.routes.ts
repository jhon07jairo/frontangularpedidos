import { Routes } from '@angular/router';
import { PedidosListComponent } from './components/pedidos-list/pedidos-list.component';
import { PedidoFormComponent } from './components/pedido-form/pedido-form.component';

export const routes: Routes = [
  { path: '', redirectTo: '/pedidos', pathMatch: 'full' },
  { path: 'pedidos', component: PedidosListComponent },
  { path: 'pedidos/nuevo', component: PedidoFormComponent },
  { path: '**', redirectTo: '/pedidos' }
];
