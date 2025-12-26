import { Component,signal } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import {ImageModule} from 'primeng/image';
@Component({
  selector: 'app-home',
imports: [CardModule, ButtonModule, TagModule, ImageModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

   specials = signal([
    { name: 'Masala Dosa', desc: 'Crispy, tasty & served hot.', price: 80 },
    { name: 'Veg Thali', desc: 'Complete home-style lunch.', price: 150 },
    { name: 'Chinese Fried Rice', desc: 'Spicy and flavour rich.', price: 120 }
  ]);
  
}
