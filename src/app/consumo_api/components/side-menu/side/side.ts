import { Component, EventEmitter, Output} from '@angular/core';
import { RouterLink, RouterLinkActive, } from '@angular/router';

interface Menu {
  icon: string;
  nombre: string;
  route: string;
  descripcion: string;
  categoria: 'general' | 'herramientas' | 'soporte';
}

@Component({
  selector: 'app-side',
    standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './side.html',
  styleUrl: './side.scss'
})
export class Side {
  @Output() toggle = new EventEmitter<boolean>();
  isCollapsed = false;

  toggleSidebar() {
    this.isCollapsed = !this.isCollapsed; 
    this.toggle.emit(this.isCollapsed); 
  }

  menus: Menu[] = [
    // GENERAL
    { icon: 'fa-solid fa-table-columns', nombre: 'Panel de control', route: 'principal', descripcion: 'Panel principal', categoria: 'general' },
    { icon: 'fa-solid fa-credit-card', nombre: 'Pago', route: 'pago', descripcion: 'Pagos y cobros', categoria: 'general' },
    { icon: 'fa-solid fa-users', nombre: 'Clientes', route: 'clientes', descripcion: 'Clientes', categoria: 'general' },
    { icon: 'fa-solid fa-message', nombre: 'Mensaje', route: 'mensaje', descripcion: 'Mensajes', categoria: 'general' },

    // HERRAMIENTAS
    { icon: 'fa-solid fa-box', nombre: 'Producto', route: 'producto', descripcion: 'Productos', categoria: 'herramientas' },
    { icon: 'fa-solid fa-file-invoice', nombre: 'Factura', route: '', descripcion: 'Facturas', categoria: 'herramientas' },
    { icon: 'fa-solid fa-chart-line', nombre: 'Análisis', route: '', descripcion: 'Estadísticas', categoria: 'herramientas' },
    { icon: 'fa-solid fa-robot', nombre: 'Automatización', route: '', descripcion: 'Automatizaciones', categoria: 'herramientas' },

    // SOPORTE
    { icon: 'fa-solid fa-gear', nombre: 'Configuracion', route: '', descripcion: 'Configuraciones', categoria: 'soporte' },
    { icon: 'fa-solid fa-shield-halved', nombre: 'Seguridad', route: '', descripcion: 'Seguridad', categoria: 'soporte' },
    { icon: 'fa-solid fa-circle-question', nombre: 'Ayuda', route: '', descripcion: 'Ayuda', categoria: 'soporte' },
  ];
}
