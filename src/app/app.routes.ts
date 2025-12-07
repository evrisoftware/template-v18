import {Routes} from '@angular/router';
import {BusinessInformation} from './layout/components/interfaces';

export const PROJECT_TITLE = 'Template';
export const PROJECT_ROUTES = ['Home', 'About', 'Contact', 'Blog'];
export const BUSINESS_INFORMATION: BusinessInformation = {
  address: 'New York Avenue State 123, United States of America',
  schedule: '9:00 AM to 8:00 PM from Monday to Sunday',
  telephone: '+01 999666333',
  email: 'template@template.com',
};

export const routes: Routes = [
  {
    path: 'Home',
    loadComponent: () =>
      import('./pages/home/home.component').then((c) => c.HomeComponent),
    title: `Home | ${PROJECT_TITLE}`,
    data: {animation: 'HomePage'},
  },
  {
    path: 'About',
    loadComponent: () =>
      import('./pages/about/about.component').then((c) => c.AboutComponent),
    title: `About | ${PROJECT_TITLE}`,
    data: {animation: 'AboutPage'},
  },
  {
    path: 'Contact',
    loadComponent: () =>
      import('./pages/contact/contact.component').then(
        (c) => c.ContactComponent
      ),
    title: `Contact | ${PROJECT_TITLE}`,
    data: {animation: 'ContactPage'},
  },
  {
    path: '',
    redirectTo: '/Home',
    pathMatch: 'full',
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/page-not-found/page-not-found.component').then(
        (c) => c.PageNotFoundComponent
      ),
    title: `404 Not Found | ${PROJECT_TITLE}`,
  },
];
