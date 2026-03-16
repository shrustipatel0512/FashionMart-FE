import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { Product } from '../../models/models';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.scss'
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  selectedSize = '';
  selectedImage = '';
  quantity = 1;
  loading = true;
  addedToCart = false;
  relatedProducts: Product[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService,
    public auth: AuthService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = +params['id'];
      this.loading = true;
      this.productService.getProduct(id).subscribe(p => {
        this.product = p;
        this.selectedImage = p.imageUrl;
        this.selectedSize = p.sizes.length > 0 ? p.sizes[0] : '';
        this.loading = false;
        this.productService.getProducts({ categoryId: p.categoryId, pageSize: 4 }).subscribe(
          related => this.relatedProducts = related.filter(r => r.id !== p.id).slice(0, 4)
        );
      });
    });
  }

  selectImage(img: string) { this.selectedImage = img; }
  selectSize(s: string) { this.selectedSize = s; }
  incrementQty() { this.quantity++; }
  decrementQty() { if (this.quantity > 1) this.quantity--; }

  addToCart() {
    if (!this.auth.isLoggedIn) { this.router.navigate(['/login']); return; }
    if (!this.product) return;
    this.cartService.addToCart(this.product.id, this.selectedSize, this.quantity).subscribe(() => {
      this.addedToCart = true;
      setTimeout(() => this.addedToCart = false, 3000);
    });
  }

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
