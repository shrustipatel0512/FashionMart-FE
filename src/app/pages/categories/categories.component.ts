import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { Category } from '../../models/models';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page-wrapper">
      <div class="container">
        <div class="page-header">
          <h1 class="section-title">Shop by Category</h1>
          <p class="section-subtitle">Find your perfect style from our curated collections</p>
        </div>
        <div class="cat-grid">
          @for (cat of categories; track cat.id) {
            <a [routerLink]="['/products']" [queryParams]="{category: cat.id}" class="cat-card glass-card" [attr.id]="'category-' + cat.id">
              <div class="cat-image">
                <img [src]="cat.imageUrl" [alt]="cat.name" loading="lazy">
                <div class="cat-overlay">
                  <span class="explore-btn">Explore <i class="fas fa-arrow-right"></i></span>
                </div>
              </div>
              <div class="cat-body">
                <h3>{{ cat.name }}</h3>
                <p>{{ cat.description }}</p>
                <span class="product-count">{{ cat.productCount }} Products</span>
              </div>
            </a>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-wrapper { padding-top: 110px; min-height: 80vh; }
    .page-header { text-align: center; margin-bottom: 40px; }
    .cat-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 28px; }
    .cat-card { overflow: hidden; cursor: pointer; }
    .cat-image {
      position: relative; height: 220px; overflow: hidden;
      img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s; }
    }
    .cat-card:hover .cat-image img { transform: scale(1.1); }
    .cat-overlay {
      position: absolute; inset: 0; background: rgba(108,43,217,0.4);
      display: flex; align-items: center; justify-content: center;
      opacity: 0; transition: opacity 0.3s;
    }
    .cat-card:hover .cat-overlay { opacity: 1; }
    .explore-btn {
      padding: 10px 24px; background: white; color: var(--primary-dark);
      border-radius: var(--radius-full); font-weight: 600; font-size: 0.9rem;
    }
    .cat-body {
      padding: 20px;
      h3 { font-size: 1.15rem; color: var(--text-primary); margin-bottom: 6px; }
      p { font-size: 0.85rem; color: var(--text-muted); margin-bottom: 8px; }
    }
    .product-count {
      font-size: 0.8rem; color: var(--primary-light); font-weight: 600;
    }
    @media (max-width: 640px) { .cat-grid { grid-template-columns: 1fr; } }
  `]
})
export class CategoriesComponent implements OnInit {
  categories: Category[] = [];
  constructor(private productService: ProductService) {}
  ngOnInit() { this.productService.getCategories().subscribe(c => this.categories = c); }
}
