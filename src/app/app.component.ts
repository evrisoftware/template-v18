import {Component} from '@angular/core';
import {BUSINESS_INFORMATION, PROJECT_ROUTES, PROJECT_TITLE,} from './app.routes';
import {Main} from './layout/main';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Main],
  template: '<main [title]="title" [routes]="routes" [businessInformation]="businessInformation"></main>',
})
export class AppComponent {
  title = PROJECT_TITLE;
  routes = PROJECT_ROUTES;
  businessInformation = BUSINESS_INFORMATION;
}
