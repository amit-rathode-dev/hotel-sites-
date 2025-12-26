import { Component } from '@angular/core';

@Component({
  selector: 'app-ammenities',
  imports: [],
  templateUrl: './ammenities.html',
  styleUrl: './ammenities.scss',
})
export class Ammenities {
amenities = [
    {
      icon: '🍽️', // replace with SVG icon below
      title: 'Indoor & Outdoor Seating',
      desc: 'Enjoy your meal in our elegant indoor dining room or on our scenic outdoor terrace'
    },
    {
      icon: '👥',
      title: 'Room Service Available',
      desc: 'Breakfast and lunch can be delivered to your room for maximum convenience'
    },
    {
      icon: '🍃',
      title: 'Dietary Options',
      desc: 'We accommodate vegetarian, vegan, gluten-free, and other dietary requirements'
    }
  ];
}
