import {AfterViewInit, ChangeDetectorRef, Component, input, ViewChild,} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatListModule} from '@angular/material/list';
import {MatSidenav, MatSidenavModule} from '@angular/material/sidenav';
import {MatToolbarModule} from '@angular/material/toolbar';
import {ChildrenOutletContexts, NavigationEnd, Router, RouterOutlet} from '@angular/router';
import {MenuBar} from './components/menu-bar/menu-bar';
import {Sidenav} from './components/sidenav/sidenav';
import {Footer} from './components/footer/footer';
import {slideInAnimation} from './components/animations';
import {BusinessInformation} from './components/interfaces';
import {filter} from 'rxjs';

@Component({
  selector: 'main',
  templateUrl: './main.html',
  styleUrl: './main.css',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatButtonModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    RouterOutlet,
    MenuBar,
    Sidenav,
    Footer,
  ],
  animations: [slideInAnimation],
})
export class Main implements AfterViewInit {
  businessInformation = input.required<BusinessInformation>();
  routes = input.required<string[]>();
  title = input.required<string>();
  @ViewChild('navigator') navigator!: MatSidenav;
  closeAnimation: boolean = false;

  constructor(
    private cd: ChangeDetectorRef,
    private contexts: ChildrenOutletContexts,
    private router: Router
  ) {
  }

  ngAfterViewInit() {
    this.cd.detectChanges();
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd)
    ).subscribe(() => {
      window.scrollTo({top: 0, behavior: 'smooth'});
    })
  }

  getRouteAnimationData() {
    return this.contexts.getContext('primary')?.route?.snapshot?.data?.[
      'animation'
      ];
  }
}
