import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'daniel-mens-wear';

  slides = [
    {
      image:
        '/assets/images/team-members/Daniel.jpg',
      name: 'Daniel Barnabas',
      role: 'Proprietor',
    },
    {
      image:
        '/assets/images/team-members/dummyUser.png',
      name: 'Jaya Mary',
      role: 'Proprietor',
    },
    {
      image:
        '/assets/images/team-members/dummyUser.png',
      name: 'Shashidharan',
      role: 'Mananging Partner',
    },
    {
      image:
        '/assets/images/team-members/dummyUser.png',
      name: 'Diana Barnabas',
      role: 'Mananging Partner',
    },
  ];

  currentIndex = 0;
  autoSlideInterval!: any;

  constructor() {
    this.startAutoSlide();
  }

  startAutoSlide() {
    this.autoSlideInterval = setInterval(() => this.nextSlide(), 3000);
  }

  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % this.slides.length;
  }

  prevSlide() {
    this.currentIndex =
      (this.currentIndex - 1 + this.slides.length) % this.slides.length;
  }

  goToSlide(index: number) {
    this.currentIndex = index;
  }

  ngOnDestroy() {
    clearInterval(this.autoSlideInterval);
  }
}
