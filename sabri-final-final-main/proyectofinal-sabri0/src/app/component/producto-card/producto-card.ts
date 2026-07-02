import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Producto } from '../../models/producto/producto';

@Component({
  selector: 'app-producto-card',
  imports: [],
  templateUrl: './producto-card.html',
  styleUrl: './producto-card.css'
})

export class ProductoCard {

  @Input() producto!: Producto;

  @Output()
  agregarAlCarrito = new EventEmitter<Producto>();

  agregado: boolean = false;

  onAgregar() {

    alert('¡Tu producto espera en el Carrito de Compras!');

    this.agregado = true;

    this.agregarAlCarrito.emit(this.producto);

  }

}
//input output