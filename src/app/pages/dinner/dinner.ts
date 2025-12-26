import { Component } from '@angular/core';

@Component({
  selector: 'app-dinner',
  imports: [],
  templateUrl: './dinner.html',
  styleUrl: './dinner.scss',
})
export class Dinner {
amenities = [
    {
      icon: '🍽️', // replace with SVG icon below
      title: 'Indoor & Outdoor Seating',
      desc: 'Enjoy your meal in our elegant indoor dining room '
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
