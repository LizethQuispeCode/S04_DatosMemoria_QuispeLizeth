import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ViajService } from './services/viaj.service';
import { Viaje } from './models/viaje.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'CRUD de Viajes';
  viajes: Viaje[] = [];
  
  // Formulario
  destino: string = '';
  pais: string = '';
  presupuesto: number | null = null;
  
  // Control de edición
  editandoId: number | null = null;
  mostrarFormulario: boolean = false;

  constructor(private viajService: ViajService) {}

  ngOnInit() {
    this.viajService.viajes$.subscribe(viajes => {
      this.viajes = viajes;
    });
  }

  // Guardar o actualizar viaje
  guardarViaje() {
    if (!this.validarFormulario()) {
      alert('Por favor completa todos los campos');
      return;
    }

    const viajeData = {
      destino: this.destino,
      pais: this.pais,
      presupuesto: this.presupuesto!
    };

    if (this.editandoId !== null) {
      // Actualizar viaje existente
      this.viajService.actualizarViaje(this.editandoId, viajeData);
      alert('Viaje actualizado exitosamente');
    } else {
      // Crear nuevo viaje
      this.viajService.crearViaje(viajeData);
      alert('Viaje creado exitosamente');
    }

    this.limpiarFormulario();
  }

  // Editar un viaje
  editarViaje(viaje: Viaje) {
    this.editandoId = viaje.id;
    this.destino = viaje.destino;
    this.pais = viaje.pais;
    this.presupuesto = viaje.presupuesto;
    this.mostrarFormulario = true;
  }

  // Eliminar un viaje
  eliminarViaje(id: number) {
    if (confirm('¿Estás seguro de que deseas eliminar este viaje?')) {
      this.viajService.eliminarViaje(id);
      alert('Viaje eliminado exitosamente');
    }
  }

  // Limpiar formulario
  limpiarFormulario() {
    this.destino = '';
    this.pais = '';
    this.presupuesto = null;
    this.editandoId = null;
    this.mostrarFormulario = false;
  }

  // Validar formulario
  validarFormulario(): boolean {
    return this.destino.trim() !== '' && 
           this.pais.trim() !== '' && 
           this.presupuesto !== null && 
           this.presupuesto > 0;
  }

  // Mostrar formulario
  toggleFormulario() {
    this.mostrarFormulario = !this.mostrarFormulario;
    if (!this.mostrarFormulario) {
      this.limpiarFormulario();
    }
  }
}
