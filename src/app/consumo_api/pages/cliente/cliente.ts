import { Component } from '@angular/core';
import { Clientes } from "../../components/clientes/clientes";

@Component({
  selector: 'app-cliente',
  imports: [Clientes],
  templateUrl: './cliente.html',
  styleUrl: './cliente.scss'
})
export class Cliente {

}
