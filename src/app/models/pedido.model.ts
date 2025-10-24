export interface Pedido {
  pedidoId: number;
  clienteId: number;
  clienteNombre?: string;
  fechaRegistro: string | Date;
  estado: EstadoPedido;
  direccionEntrega: string;
  prioridad: string;
  totalPedido: number;
  detalles?: PedidoDetalle[];
}

export interface PedidoDetalle {
  pedidoDetalleId: number;
  pedidoId: number;
  productoId: number;
  productoNombre?: string;
  cantidad: number;
  valorUnitario: number;
}

export interface CrearPedidoDto {
  clienteId: number;
  direccionEntrega: string;
  detalles: CrearDetallePedidoDto[];
}

export interface CrearDetallePedidoDto {
  productoId: number;
  cantidad: number;
  valorUnitario: number;
}

export enum EstadoPedido {
  Registrado = 'Registrado',
  Confirmado = 'Confirmado',
  Anulado = 'Anulado'
}
