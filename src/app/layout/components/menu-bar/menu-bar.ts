import {Component, HostListener, input, OnInit} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatSidenav} from '@angular/material/sidenav';
import {MatButtonModule} from '@angular/material/button';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {shrinkAnimation} from '../animations';

@Component({
  selector: 'menu-bar',
  templateUrl: './menu-bar.html',
  styleUrl: './menu-bar.css',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    RouterLink,
    RouterLinkActive,
  ],
  animations: [shrinkAnimation],
})
export class MenuBar implements OnInit {
  navigator = input.required<MatSidenav>();
  routes = input.required<string[]>();
  title = input.required<string>();
  isMenuSmall = false;
  isMobile = false;

  @HostListener('window:scroll')
  checkScrollPosition() {
    const scrollPosition = window.scrollY;
    this.isMenuSmall = scrollPosition > 25;
  }

  @HostListener('window:resize')
  onResize() {
    this.isMobile = this.checkIsMobile();
    if (!this.isMobile) {
      this.navigator().close();
    }
  }

  ngOnInit() {
    this.checkScrollPosition();
    this.isMobile = this.checkIsMobile();
  }

  private checkIsMobile(): boolean {
    return window.innerWidth < 768;
  }
}
