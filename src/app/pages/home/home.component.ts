import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { Product, Category } from '../../models/models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  categories: Category[] = [];
  trendingProducts: Product[] = [];
  saleProducts: Product[] = [];
  loading = true;

  bannerSlides = [
    { title: 'The Spring Edit', subtitle: 'Discover the latest trends in premium fashion', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80', cta: 'Shop New Arrivals' },
    { title: 'Elegant & Bold', subtitle: 'Statement pieces that redefine your wardrobe', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80', cta: 'Explore Collection' },
    { title: 'Exclusive Accessories', subtitle: 'The perfect finishing touch to any outfit', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=1600&q=80', cta: 'Shop Accessories' },
    { title: 'Timeless Classics', subtitle: 'Handcrafted elegance for every occasion', image: 'https://images.unsplash.com/photo-1572804013309-82a89b4f259e?w=1600&q=80', cta: 'Discover' }
  ];
  currentSlide = 0;

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.productService.getCategories().subscribe(c => this.categories = c);
    this.productService.getProducts({ trending: true, pageSize: 8 }).subscribe(p => {
      this.trendingProducts = p;
      this.loading = false;
    });
    this.productService.getProducts({ onSale: true, pageSize: 4 }).subscribe(p => this.saleProducts = p);
    setInterval(() => this.nextSlide(), 5000);
  }

  nextSlide() { this.currentSlide = (this.currentSlide + 1) % this.bannerSlides.length; }
  prevSlide() { this.currentSlide = (this.currentSlide - 1 + this.bannerSlides.length) % this.bannerSlides.length; }

  getStars(rating: number): string[] {
    const stars: string[] = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(rating)) stars.push('fas fa-star');
      else if (i - 0.5 <= rating) stars.push('fas fa-star-half-alt');
      else stars.push('far fa-star');
    }
    return stars;
  }
}
