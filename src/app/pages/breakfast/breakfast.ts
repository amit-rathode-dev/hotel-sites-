import { Component,signal } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
// import { NgOptimizedImage } from '@angular/common';
import { TitleCasePipe, NgClass } from '@angular/common';

@Component({
  selector: 'app-breakfast',
 imports: [CardModule, ButtonModule,    TitleCasePipe,
    NgClass,
    ],
  templateUrl: './breakfast.html',
  styleUrl: './breakfast.scss',
})
export class Breakfast {
  
    selectedMenu = signal<'breakfast' | 'lunch'>('breakfast');

  breakfastItems = [
    {
      name: 'Classic Fries and cips',
      // price: 12,
      desc: 'Fluffy pancakes with maple syrup',
      image: '/assets/classic-fish-and-chips.png'
    },
    {
      name: 'Continental Pastries',
      // price: 12,
      desc: 'Fluffy pancakes with maple syrup',
      image: '/assets/continental-breakfast-pastries.jpg'
    },
    {
      name: 'Grilled Burger',
      // price: 12,
      desc: 'Fluffy pancakes with maple syrup',
      image: '/assets/grilled-burger.png'
    },
    {
      name: 'Mediterranean Wrap',
      // price: 12,
      desc: 'Fluffy pancakes with maple syrup',
      image: '/assets/mediterranean-wrap.png'
    },
    {
      name: 'Ceasar Salad',
      // price: 12,
      desc: 'Fluffy pancakes with maple syrup',
      image: '/assets/caesar-salad-lunch.jpg'
    },
    {
      name: 'Caprese Sandwich',
      // price: 12,
      desc: 'Fluffy pancakes with maple syrup',
      image: '/assets/caprese-sandwich.jpg'
    },

    // add more...
  ];

  lunchItems = [
      {
      name: 'Tandoori Chicken',
      // price: 12,
      desc: 'Delicious tandoori chicken with spices',
      image: '/assets/TCL.jpg'
    },
    {
      name: 'Butter Chicken',
      // price: 12,
      desc: 'Delicious butter chicken with spices',
      image: '/assets/bc.jpg'
    },
    {
      name: 'Chicken Biryani',
      // price: 12,
      desc: 'delicious chicken biryani with spices',
      image: '/assets/cbiryani.jpg'
    },
    {
      name: 'paneer masala',
      // price: 12,
      desc: ' delicious testy paneer-tikka-masala-creamy-curry',
      image: '/assets/paneer-tikka-masala-creamy-curry.jpg'
    },
    {
      name: 'Channa Masala',
      // price: 12,
      desc: 'Channa Masala with spices',
      image: '/assets/cm.jpg'
    },
    {
      name: 'Caprese Sandwich',
      // price: 12,
      desc: 'Fluffy pancakes with maple syrup',
      image: '/assets/caprese-sandwich.jpg'
    },

    // add more...
  ];

  get items() {
    return this.selectedMenu() === 'breakfast' ? this.breakfastItems : this.lunchItems;
  }
}