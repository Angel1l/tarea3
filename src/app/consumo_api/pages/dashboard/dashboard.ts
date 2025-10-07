import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SideMenu } from "../../components/side-menu/side-menu";
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [RouterOutlet, SideMenu, NgClass],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {
  isMenuOpen = false;
}
