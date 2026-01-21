import { Component, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Sidemenu } from "./sidemenu/sidemenu";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Sidemenu],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('dedukt-pay-test');
  showSideMenu: boolean = false

  constructor(private router: Router){
    
    this.router.events.subscribe(() => {
      if (this.router.url.startsWith('/user')) this.showSideMenu = true;
    })
  }
}
