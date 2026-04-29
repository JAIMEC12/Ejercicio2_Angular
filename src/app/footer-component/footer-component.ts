import { Component } from '@angular/core';

@Component({
  selector: 'app-footer-component',
  imports: [],
  templateUrl: './footer-component.html',
  styleUrl: './footer-component.css',
})
export class FooterComponent {
  anio_actual : string = '2026';
  mensaje : string = '';
  activo : boolean = false;

  showCopyright() : void {
    this.activo = !this.activo;
    this.mensaje = '@2026 - Portal de Proyecto Angular. Todos los derechos reservados';
  }
}
