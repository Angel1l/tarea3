import { Component } from '@angular/core';
import { Mensaje } from "../../components/mensaje/mensaje";

@Component({
  selector: 'app-mensajes',
  imports: [Mensaje],
  templateUrl: './mensajes.html',
  styleUrl: './mensajes.scss'
})
export class Mensajes {

}
