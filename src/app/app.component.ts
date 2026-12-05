// ============================================================
// app.component.ts - COMPONENTE RAÍZ
// ============================================================
// El @Component({...}) "decora" la clase y le dice a Angular:
//   - selector: nombre de la etiqueta HTML (<app-root>)
//   - standalone: este componente se usa solo (no necesita módulos)
//   - templateUrl: archivo HTML responsable de la vista
//   - styleUrls: archivo CSS responsable de la apariencia
// ============================================================

import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ListaComponent } from './lista/lista.component';
import { SaludoComponent } from './saludo/saludo.component';

@Component({
  selector: 'app-root',                  // <app-root> en index.html
  standalone: true,                       // Componente independiente (Angular moderno)
  imports: [FormsModule, ListaComponent, SaludoComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  // -------- DATOS (estado del componente) --------

  // Con "signal" Angular sabe CUÁNDO cambia el dato y actualiza la vista.
  // Piensa en un signal como una variable "reactiva".
  contador = signal(0);

  titulo = 'Hola, este es tu primer proyecto Angular.';
  elementos = ['Manzana', 'Banana', 'Naranja'];

  // -------- MÉTODOS (comportamiento) --------

  cambiarTitulo() {
    this.titulo = '¡El título ha cambiado! Has hecho clic a las ' + new Date().toLocaleTimeString();
  }

  reiniciarContador() {
    this.contador.set(0);
  }

  // Se ejecuta cuando el componente hijo (<app-saludo>) emite el evento "incrementar"
  contadorActualizado(nuevoValor: number) {
    this.contador.set(nuevoValor);
  }
}
