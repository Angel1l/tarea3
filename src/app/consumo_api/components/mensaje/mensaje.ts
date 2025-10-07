import { Component } from '@angular/core';
import { MensajePri } from './mensaje-pri/mensaje-pri';

@Component({
  selector: 'app-mensaje',
  imports: [MensajePri],
  templateUrl: './mensaje.html',
  styleUrl: './mensaje.scss'
})
export class Mensaje {

}
