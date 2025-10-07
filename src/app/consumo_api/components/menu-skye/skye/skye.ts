import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface Menu{
  icon:string,
  nombre:string,
  route: string,
  descripcion:string
}

@Component({
  selector: 'app-skye',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './skye.html',
  styleUrl: './skye.scss'
})
export class Skye {
 menus: Menu[]=[
    {
      icon:'fa-solid fa-magnifying-glass',
      nombre:'Busqueda',
      route: 'busqueda',
      descripcion:'Buscar productos'
    },
    {
      icon:'fa-solid fa-list',
      nombre:'Productos',
      route: 'producto',
      descripcion:'Productos'
    }
  ]
}
