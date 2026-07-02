import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contacto',

  imports: [FormsModule],

  templateUrl: './contacto.html',
  styleUrl: './contacto.css'
})

export class Contacto {

  nombre: string = '';
  apellido: string = '';
  email: string = '';
  asunto: string = '';
  mensaje: string = '';

  enviarFormulario() {

    if (
      this.nombre === '' ||
      this.apellido === '' ||
      this.email === '' ||
      this.asunto === '' ||
      this.mensaje === ''
    ) {

      alert('Por favor, complete todos los campos.');

    }

    else {

      alert(
        '¡Gracias ' +
        this.nombre +
        '! Tu mensaje fue enviado correctamente.'
      );

      // Limpiamos el formulario

      this.nombre = '';
      this.apellido = '';
      this.email = '';
      this.asunto = '';
      this.mensaje = '';

    }

  }

}