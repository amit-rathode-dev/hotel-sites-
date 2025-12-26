import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// import { RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { MenubarModule } from 'primeng/menubar';
import { Home } from './pages/home/home';
import { Ammenities } from './pages/ammenities/ammenities';
import { Breakfast } from './pages/breakfast/breakfast';
import { Contact } from './pages/contact/contact';
import { Footer } from './pages/footer/footer';

@Component({
  selector: 'app-root',
 imports: [ RouterOutlet,MenubarModule, ButtonModule,Home,Footer,Ammenities,Breakfast,Contact],
  templateUrl: './app.html',
  //   template: `
  //   <div style="padding: 2rem;">
  //     <p-card header="PrimeNG 20 Test">
  //       <p>Theme is working! 🎉</p>
  //       <p-button label="Book Now"></p-button>
  //     </p-card>
  //   </div>
  // `,
  
  

  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('hotel-site-app');
  

  // menu = [
  //   { label: 'Home', routerLink: '/' },
  //   { label: 'Breakfast', routerLink: '/breakfast' },
  //   // { label: 'Lunch', routerLink: '/lunch' },
  //   // { label: 'Chinese', routerLink: '/chinese' },
  //   { label: 'Ammenities', routerLink: '/ammenities' },
  //   // { label: 'Menu', routerLink: '/menu' },
  //   // { label: 'Contact', routerLink: '/contact' },
  //       { label: 'Footer', routerLink: '/footer' }
  // ];


  menu = [
  { label: 'Home', command: () => this.scrollTo('home') },
  { label: 'Breakfast', command: () => this.scrollTo('breakfast') },
  { label: 'Amenities', command: () => this.scrollTo('amenities') },
  // { label: 'Footer', command: () => this.scrollTo('footer') }
];



  scrollTo(sectionId: string) {
  document.getElementById(sectionId)?.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
}

}
