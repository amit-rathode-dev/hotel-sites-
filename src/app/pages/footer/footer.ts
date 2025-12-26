import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,                 // ⭐ REQUIRED
  imports: [],                      // add directives/pipes here if needed
  templateUrl: './footer.html',
  styleUrls: ['./footer.scss'],     // ⭐ MUST be styleUrls (plural)
})
export class Footer {

  quickLinks = [
    'Breakfast Menu',
    'Lunch Menu',
    'Amenities',
    'Make a Reservation'
  ];

  contacts = [
    { icon: '📞', text: '7448052417' },
    { icon: '✉️', text: 'dining@lighthouse.com' },
    { icon: '📍', text: '123 Hingane Home Colony, Karve Nagar Pune' }
  ];
}