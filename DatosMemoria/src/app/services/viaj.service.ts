import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Viaje } from '../models/viaje.model';

@Injectable({
  providedIn: 'root'
})
export class ViajService {
  private viajes: Viaje[] = [];
  private nextId = 1;
  private viajesSubject = new BehaviorSubject<Viaje[]>([]);
  
  public viajes$ = this.viajesSubject.asObservable();

  constructor() {
    // Datos iniciales de ejemplo
    this.viajes = [
      { id: 1, destino: 'París', pais: 'Francia', presupuesto: 2500 },
      { id: 2, destino: 'Tokyo', pais: 'Japón', presupuesto: 3000 },
      { id: 3, destino: 'Nueva York', pais: 'Estados Unidos', presupuesto: 2000 }
    ];
    this.nextId = 4;
    this.viajesSubject.next([...this.viajes]);
  }

  // Obtener todos los viajes
  getViajes(): Observable<Viaje[]> {
    return this.viajes$;
  }

  // Crear un nuevo viaje
  crearViaje(viaje: Omit<Viaje, 'id'>): void {
    const nuevoViaje: Viaje = {
      id: this.nextId++,
      ...viaje
    };
    this.viajes.push(nuevoViaje);
    this.viajesSubject.next([...this.viajes]);
  }

  // Actualizar un viaje
  actualizarViaje(id: number, viajeActualizado: Omit<Viaje, 'id'>): void {
    const index = this.viajes.findIndex(v => v.id === id);
    if (index !== -1) {
      this.viajes[index] = { id, ...viajeActualizado };
      this.viajesSubject.next([...this.viajes]);
    }
  }

  // Eliminar un viaje
  eliminarViaje(id: number): void {
    this.viajes = this.viajes.filter(v => v.id !== id);
    this.viajesSubject.next([...this.viajes]);
  }

  // Obtener un viaje por ID
  obtenerViajePorId(id: number): Viaje | undefined {
    return this.viajes.find(v => v.id === id);
  }
}
