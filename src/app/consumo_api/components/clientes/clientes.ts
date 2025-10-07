import { Component } from '@angular/core';
import { ClientesPri } from './clientes-pri/clientes-pri';

@Component({
  selector: 'app-clientes',
  imports: [ClientesPri],
  templateUrl: './clientes.html',
  styleUrl: './clientes.scss'
})
export class Clientes {

}
