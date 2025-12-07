import {Component, input} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {MatListModule} from '@angular/material/list';
import {MatSidenav, MatSidenavModule} from '@angular/material/sidenav';
import {MatButtonModule} from '@angular/material/button';
import {RouterLink, RouterLinkActive} from '@angular/router';

@Component({
  selector: 'sidenav',
  templateUrl: './sidenav.html',
  styleUrl: './sidenav.css',
  standalone: true,
  imports: [
    MatSidenavModule,
    MatButtonModule,
    MatIconModule,
    MatListModule,
    RouterLink,
    RouterLinkActive,
  ],
})
export class Sidenav {
  routes = input.required<string[]>();
  title = input.required<string>();
  navigator = input.required<MatSidenav>();
  closeAnimation = input.required<boolean>();
  currentYear: number = new Date().getFullYear();
}
