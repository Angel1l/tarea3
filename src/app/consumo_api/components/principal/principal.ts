import { Component } from '@angular/core';
import { MenuPrincipal } from './menu-principal/menu-principal';
import { DashboardBarComponent } from "../dashboard-bar/dashboard-bar";

@Component({
  selector: 'app-principal',
  imports: [MenuPrincipal, DashboardBarComponent],
  templateUrl: './principal.html',
  styleUrl: './principal.scss'
})
export class Principal {

}
