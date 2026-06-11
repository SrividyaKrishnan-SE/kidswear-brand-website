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
      name: 'Rainbow Dress',
      price: 899,
      image: 'https://picsum.photos/300?1'
    },
    {
      name: 'Summer T-Shirt',
      price: 499,
      image: 'https://picsum.photos/300?2'
    },
    {
      name: 'Kids Hoodie',
      price: 999,
      image: 'https://picsum.photos/300?3'
    },
    {
      name: 'Party Wear',
      price: 1299,
      image: 'https://picsum.photos/300?4'
    },
    {
      name: 'Baby Romper',
      price: 699,
      image: 'https://picsum.photos/300?5'
    },
    {
      name: 'Denim Jacket',
      price: 1499,
      image: 'https://picsum.photos/300?6'
    }
  ];
}
