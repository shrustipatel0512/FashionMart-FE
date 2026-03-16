import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { CartItem } from '../../models/models';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="page-wrapper">
      <div class="container">
        <h1 class="section-title">Shopping Cart</h1>
        @if (loading) {
          <div class="loading-state"><i class="fas fa-spinner fa-spin"></i> Loading...</div>
        } @else if (cartItems.length === 0) {
          <div class="empty-cart">
            <i class="fas fa-shopping-bag"></i>
            <h3>Your cart is empty</h3>
            <p>Looks like you haven't added any items to your cart yet.</p>
            <a routerLink="/products" class="btn-primary"><i class="fas fa-arrow-left"></i> Continue Shopping</a>
          </div>
        } @else {
          <div class="cart-layout">
            <div class="cart-items">
              @for (item of cartItems; track item.id) {
                <div class="cart-item glass-card" [attr.id]="'cart-item-' + item.id">
                  <div class="item-image">
                    <img [src]="item.productImage" [alt]="item.productName">
                  </div>
                  <div class="item-details">
                    <h3>{{ item.productName }}</h3>
                    <p class="item-size">Size: {{ item.size }}</p>
                    <p class="item-price">₹{{ item.price | number }}</p>
                  </div>
                  <div class="item-qty">
                    <button (click)="updateQty(item, item.quantity - 1)"><i class="fas fa-minus"></i></button>
                    <span>{{ item.quantity }}</span>
                    <button (click)="updateQty(item, item.quantity + 1)"><i class="fas fa-plus"></i></button>
                  </div>
                  <div class="item-total">₹{{ item.total | number }}</div>
                  <button class="remove-btn" (click)="removeItem(item.id)" [attr.id]="'remove-' + item.id">
                    <i class="fas fa-trash-alt"></i>
                  </button>
                </div>
              }
            </div>
            <div class="cart-summary glass-card">
              <h3>Order Summary</h3>
              <div class="summary-row">
                <span>Subtotal ({{ totalItems }} items)</span>
                <span>₹{{ subtotal | number }}</span>
              </div>
              <div class="summary-row">
                <span>Shipping</span>
                <span class="free">{{ subtotal >= 999 ? 'FREE' : '₹99' }}</span>
              </div>
              <div class="summary-row total">
                <span>Total</span>
                <span>₹{{ total | number }}</span>
              </div>
              <div class="checkout-section">
                <input type="text" [(ngModel)]="shippingAddress" placeholder="Shipping address..." class="address-input" id="shipping-address">
                <button class="btn-primary btn-full" (click)="placeOrder()" [disabled]="ordering" id="checkout-btn">
                  @if (ordering) {
                    <i class="fas fa-spinner fa-spin"></i> Placing Order...
                  } @else {
                    <i class="fas fa-lock"></i> Place Order
                  }
                </button>
              </div>
              @if (orderSuccess) {
                <div class="success-msg"><i class="fas fa-check-circle"></i> Order placed successfully!</div>
              }
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .page-wrapper { padding-top: 100px; min-height: 80vh; }
    .loading-state { text-align: center; padding: 60px; color: var(--text-muted); font-size: 1.1rem; }
    .empty-cart {
      text-align: center; padding: 80px 20px;
      i { font-size: 4rem; color: var(--text-muted); margin-bottom: 20px; }
      h3 { color: var(--text-secondary); margin-bottom: 8px; font-size: 1.4rem; }
      p { color: var(--text-muted); margin-bottom: 28px; }
    }
    .cart-layout { display: grid; grid-template-columns: 1fr 380px; gap: 28px; margin-top: 28px; }
    .cart-items { display: flex; flex-direction: column; gap: 16px; }
    .cart-item {
      display: flex; align-items: center; gap: 20px; padding: 16px;
      .item-image { width: 100px; height: 100px; border-radius: var(--radius-sm); overflow: hidden;
        img { width: 100%; height: 100%; object-fit: cover; } }
      .item-details { flex: 1;
        h3 { font-size: 1rem; color: var(--text-primary); margin-bottom: 4px; }
        .item-size { font-size: 0.85rem; color: var(--text-muted); }
        .item-price { color: var(--primary-light); font-weight: 600; margin-top: 4px; } }
      .item-qty {
        display: flex; align-items: center; gap: 0; border: 1px solid var(--border-glass); border-radius: var(--radius-sm); overflow: hidden;
        button { width: 32px; height: 32px; background: var(--bg-glass); color: var(--text-primary);
          display: flex; align-items: center; justify-content: center; font-size: 0.7rem;
          &:hover { background: var(--primary); color: white; } }
        span { width: 36px; height: 32px; display: flex; align-items: center; justify-content: center;
          font-weight: 600; font-size: 0.9rem; background: var(--bg-card); color: var(--text-primary); } }
      .item-total { font-weight: 700; font-size: 1.05rem; color: var(--text-primary); min-width: 80px; text-align: right; }
      .remove-btn { background: none; color: var(--text-muted); font-size: 0.9rem; padding: 8px;
        &:hover { color: #ef4444; } }
    }
    .cart-summary {
      padding: 28px; height: fit-content; position: sticky; top: 90px;
      h3 { font-size: 1.15rem; margin-bottom: 20px; }
    }
    .summary-row {
      display: flex; justify-content: space-between; padding: 10px 0;
      font-size: 0.95rem; color: var(--text-secondary);
      border-bottom: 1px solid var(--border-color);
      .free { color: #22c55e; font-weight: 600; }
      &.total { border-bottom: none; padding-top: 16px;
        span { font-size: 1.2rem; font-weight: 700; color: var(--text-primary); } }
    }
    .checkout-section { margin-top: 20px; }
    .address-input {
      width: 100%; padding: 12px 16px; margin-bottom: 14px;
      background: var(--bg-glass); border: 1px solid var(--border-glass);
      border-radius: var(--radius-sm); color: var(--text-primary); font-size: 0.9rem;
      &:focus { border-color: var(--primary); }
      &::placeholder { color: var(--text-muted); }
    }
    .btn-full { width: 100%; justify-content: center; }
    .success-msg {
      margin-top: 16px; padding: 12px; border-radius: var(--radius-sm);
      background: rgba(34,197,94,0.1); color: #22c55e; text-align: center; font-weight: 600; font-size: 0.9rem;
    }
    @media (max-width: 768px) {
      .cart-layout { grid-template-columns: 1fr; }
      .cart-item { flex-wrap: wrap; .item-total { min-width: auto; } }
    }
  `]
})
export class CartComponent implements OnInit {
  cartItems: CartItem[] = [];
  loading = true;
  ordering = false;
  orderSuccess = false;
  shippingAddress = '';

  constructor(private cartService: CartService, private orderService: OrderService, private router: Router) {}

  ngOnInit() { this.loadCart(); }

  loadCart() {
    this.loading = true;
    this.cartService.getCart().subscribe(items => { this.cartItems = items; this.loading = false; });
  }

  get subtotal() { return this.cartItems.reduce((s, i) => s + i.total, 0); }
  get totalItems() { return this.cartItems.reduce((s, i) => s + i.quantity, 0); }
  get total() { return this.subtotal + (this.subtotal >= 999 ? 0 : 99); }

  updateQty(item: CartItem, qty: number) {
    if (qty < 1) { this.removeItem(item.id); return; }
    this.cartService.updateQuantity(item.id, qty).subscribe(() => this.loadCart());
  }

  removeItem(id: number) {
    this.cartService.removeFromCart(id).subscribe(() => this.loadCart());
  }

  placeOrder() {
    if (!this.shippingAddress.trim()) { alert('Please enter a shipping address'); return; }
    this.ordering = true;
    this.orderService.placeOrder(this.shippingAddress).subscribe({
      next: () => { this.ordering = false; this.orderSuccess = true; this.cartItems = [];
        this.cartService.resetCount(); setTimeout(() => this.router.navigate(['/account']), 2000); },
      error: () => { this.ordering = false; alert('Failed to place order'); }
    });
  }
}
