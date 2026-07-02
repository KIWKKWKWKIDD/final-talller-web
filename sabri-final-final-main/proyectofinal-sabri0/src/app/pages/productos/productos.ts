import { Component } from '@angular/core';
import { Producto } from '../../models/producto/producto';
import { ProductoCard } from '../../component/producto-card/producto-card';

@Component({
  selector: 'app-productos',

  imports: [ProductoCard],

  templateUrl: './productos.html',
  styleUrl: './productos.css'
})

export class Productos {

  productos: Producto[] = [

    {
      id: 1,
      nombre: 'Buzo Oversize',
      precio: 80000,
      descripcion: 'Estilo urbano y moderno.',
      imagen: 'TaeParadoBuzo.jpg'
    },

    {
      id: 2,
      nombre: 'Campera Cuero',
      precio: 150000,
      descripcion: 'Elegancia clásica.',
      imagen: 'taeParadoRopa.jpg'
    },

    {
      id: 3,
      nombre: 'Suéter Trenzado',
      precio: 90000,
      descripcion: 'Ideal para el invierno.',
      imagen: 'TaePradoSueter.jpg'
    },

    {
      id: 4,
      nombre: 'Traje Elegance',
      precio: 220000,
      descripcion: 'Sofisticación y distinción.',
      imagen: 'taeParadoTraje.jpg'
    },

    {
      id: 5,
      nombre: 'Buzo Beige Con Flores',
      precio: 505000,
      descripcion: 'Comodo y Liviano.',
      imagen: 'taeBUZOFLORES.jpg'
      
    },

    {
      id: 6,
      nombre: 'Camisa Beige Holgada',
      precio: 505000,
      descripcion: 'Suave y Fresca.',
      imagen: 'mujerCAMISA.jpg'
      
    },

    {
      id: 7,
      nombre: 'Pollera Larga Casual',
      precio: 70000,
      descripcion: 'Elegancia clásica para cada ocasión.',
      imagen: 'mujerPOLLERA.jpg'
      
    },

    {
      id: 8,
      nombre: 'Conjunto Sastrero Elence',
      precio: 350000,
      descripcion: 'Sastrería moderna con estilo atemporal.',
      imagen: 'mujerTRAJE.jpg'
      
    },

    {
      id: 9,
      nombre: 'Mono Clasico Prestidge',
      precio: 120000,
      descripcion: 'Diseño sofisticado y distinguido.',
      imagen: 'nosotrosMUJER2.jpg'
      
    },

    {
      id: 10,
      nombre: 'Buzo Essential Ivory',
      precio: 47000,
      descripcion: 'Buzo de corte relajado en tono marfil, ideal para un estilo elegante y casual.',
      imagen: 'taeBUZOGRIS.jpg'
      
    },

    {
      id: 11,
      nombre: 'Suéter Classic Navy',
      precio: 60000,
      descripcion: 'Suéter tejido azul marino con escote en V, perfecto para un look sofisticado.',
      imagen: 'hombreBUZOAZUL.jpg'
      
    },

    {
      id: 12,
      nombre: 'Camisa Linen Sky',
      precio: 80000,
      descripcion: 'Camisa de lino celeste, fresca y versátil para ocasiones informales o elegantes.',
      imagen: '385d5292cc7038c6830dfc1092f5a63f.jpg'
      
    },




  ];

  mensaje: string = ""
  onAgregar(producto:Producto):void {
    this.mensaje=`"${producto.nombre}"Producto Agegado al Carrito`;
  }
}
//array botones etc
