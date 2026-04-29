import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Materia {
  nombre: string;
  creditos: number;
  aprobada: boolean;
}

@Component({
  selector: 'app-body-component',
  imports: [FormsModule, NgClass],
  templateUrl: './body-component.html',
  styleUrl: './body-component.css',
})
export class BodyComponent {
  busqueda: string = '';
  creditos: number = 45;
  materias: Materia[] = [
    { nombre: 'Cálculo', creditos: 4, aprobada: true },
    { nombre: 'Física', creditos: 4, aprobada: false },
    { nombre: 'Programación', creditos: 3, aprobada: true },
    { nombre: 'Base de Datos', creditos: 3, aprobada: false },
    { nombre: 'Inglés', creditos: 2, aprobada: true },
  ];

  getPercentage(): number {
    let percentage: number = (this.creditos / 120) * 100;
    return Math.round(percentage);
  }

  substract(): void {
    if (this.creditos - 10 <= 0) {
      this.creditos = 0;
      return;
    }
    this.creditos -= 10;
  }
  add(): void {
    if (this.creditos + 10 >= 120) {
      this.creditos = 120;
      return;
    }
    this.creditos += 10;
  }
}
