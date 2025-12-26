import { Routes } from '@angular/router';


export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
     import('./pages/home/home').then(m => m.Home)
  },
  {
    path: 'breakfast',
    loadComponent: () =>
     import('./pages/breakfast/breakfast').then(m => m.Breakfast)
  },
  { 
    path: 'lunch',
    loadComponent: () =>
     import('./pages/lunch/lunch').then(m => m.Lunch)
  },
  {   
      path: 'dinner',
      loadComponent: () =>
       import('./pages/dinner/dinner').then(m => m.Dinner)
  },
  {
    path: 'ammenities',
    loadComponent: () =>
     import('./pages/ammenities/ammenities').then(m => m.Ammenities)
  },
  {
    path: 'contact',
    loadComponent: () =>
     import('./pages/contact/contact').then(m => m.Contact) 

  },
    {
    path: 'footer',
    loadComponent: () =>
     import('./pages/footer/footer').then(m => m.Footer) 

  },
    
      { path: '**', redirectTo: '' }


];

