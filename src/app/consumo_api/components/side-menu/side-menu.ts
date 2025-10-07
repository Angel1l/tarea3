import { Component } from '@angular/core';
import { Header } from "./header/header";
import { Side } from "./side/side";


@Component({
  selector: 'app-side-menu',
  imports: [Header, Side],
  templateUrl: './side-menu.html',
  styleUrl: './side-menu.scss'
})
export class SideMenu {

}
