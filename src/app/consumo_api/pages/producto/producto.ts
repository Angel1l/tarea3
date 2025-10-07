import { Component } from '@angular/core';
import { ListProductos } from "../../components/list-productos/list-productos";

@Component({
  selector: 'app-producto',
  imports: [ListProductos],
  templateUrl: './producto.html',
  styleUrl: './producto.scss'
})
export class Producto {

}
