import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
 imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('little-stars-kidswear');

  products = [
    {
      name: 'Dungrees',
      price: 899,
      image: 'https://plus.unsplash.com/premium_photo-1675183690442-b5de4b8a3571?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8a2lkcyUyMGNsb3RoaW5nfGVufDB8fDB8fHww'
    },
    {
      name: 'Summer T-Shirt',
      price: 499,
      image: 'https://media.istockphoto.com/id/1370083473/photo/portrait-of-a-smiling-little-boy-in-a-summer-camp.webp?a=1&b=1&s=612x612&w=0&k=20&c=t_p0EUEq21F023lZgTUKrLOfPLZ1n3189i7eQ6_ZTSA='
    },
    {
      name: 'Kids Hoodie',
      price: 999,
      image: 'https://plus.unsplash.com/premium_photo-1675183713626-81e6de4552e1'
    },
    {
      name: 'Party Wear',
      price: 1299,
      image: 'https://plus.unsplash.com/premium_photo-1661497509874-d7d53fa52334'
    },
    {
      name: 'Baby Romper',
      price: 699,
      image: 'https://plus.unsplash.com/premium_photo-1770674716043-dfea95dec9e1'
    },
    {
      name: 'Denim Jacket',
      price: 1499,
      image: 'https://media.istockphoto.com/id/182228346/photo/dark-eyed-cutie-waving.webp?a=1&b=1&s=612x612&w=0&k=20&c=qeaKUrpo_QG8jbaFaC__8XwB5yr8-YAnptd9KH-03AU='
    }
  ];
}
