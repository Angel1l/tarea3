import { Component } from '@angular/core';
import { Producto } from './producto/producto';

interface Produ {
  name:string,
  imagen:string,
  descripccion: string
}

@Component({
  selector: 'app-list-productos',
  imports: [Producto],
  templateUrl: './list-productos.html',
  styleUrl: './list-productos.scss'
})
export class ListProductos {
  lista: Produ[]=[
    {
      name:"coca cola",
      imagen:"https://socialdrinks.pe/wp-content/uploads/2024/11/765_coca-1.png",
      descripccion: " bebida azucarada"
    },
    {
      name:"Inka cola",
      imagen:"https://socialdrinks.pe/wp-content/uploads/2023/11/762_21186201.png",
      descripccion: " bebida azucarada"
    },
    {
      name:"Fanta",
      imagen:"https://wongfood.vtexassets.com/arquivos/ids/727406-800-auto?v=638633469973930000&width=800&height=auto&aspect=true",
      descripccion: " bebida azucarada"
    },
  ]
}
