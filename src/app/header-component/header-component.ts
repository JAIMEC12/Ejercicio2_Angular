import { Component } from '@angular/core';

@Component({
  selector: 'app-header-component',
  imports: [],
  templateUrl: './header-component.html',
  styleUrl: './header-component.css',
})
export class HeaderComponent {
  nombre: string = 'Jaime Carriel';
  activo: boolean = false;
  claseCss: string = 'inactivo';

  conectar(): void {
    this.activo = !this.activo;
    this.claseCss = this.activo ? 'activo' : 'inactivo';
  }
}
