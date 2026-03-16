import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { Product, Category } from '../../models/models';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  loading = true;
  searchQuery = '';
  selectedCategory: number | null = null;
  selectedSort = '';
  categoryName = 'All Products';

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.productService.getCategories().subscribe(c => this.categories = c);
    this.route.queryParams.subscribe(params => {
      this.selectedCategory = params['category'] ? +params['category'] : null;
      this.searchQuery = params['search'] || '';
      this.loadProducts();
    });
  }

  loadProducts() {
    this.loading = true;
    const params: any = {};
    if (this.selectedCategory) params.categoryId = this.selectedCategory;
    if (this.searchQuery) params.search = this.searchQuery;
    if (this.selectedSort) params.sort = this.selectedSort;
    params.pageSize = 50;

    this.productService.getProducts(params).subscribe(p => {
      this.products = p;
      this.loading = false;
      if (this.selectedCategory) {
        const cat = this.categories.find(c => c.id === this.selectedCategory);
        this.categoryName = cat ? cat.name : 'Products';
      } else {
        this.categoryName = 'All Products';
      }
    });
  }

  onSortChange() { this.loadProducts(); }
  onCategoryChange(catId: number | null) { this.selectedCategory = catId; this.loadProducts(); }
  onSearch() { this.loadProducts(); }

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
