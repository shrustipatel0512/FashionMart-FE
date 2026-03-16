import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { OrderService } from '../../services/order.service';
import { Order, UserProfile } from '../../models/models';

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page-wrapper">
      <div class="container">
        <h1 class="section-title">My Account</h1>
        <div class="account-layout">
          <div class="profile-card glass-card">
            <div class="avatar"><i class="fas fa-user-circle"></i></div>
            @if (profile) {
              <h3>{{ profile.fullName }}</h3>
              <p class="email">{{ profile.email }}</p>
              <div class="profile-details">
                @if (profile.phone) {
                  <div class="detail"><i class="fas fa-phone"></i> {{ profile.phone }}</div>
                }
                @if (profile.address) {
                  <div class="detail"><i class="fas fa-map-marker-alt"></i> {{ profile.address }}</div>
                }
                <div class="detail"><i class="fas fa-calendar"></i> Member since {{ profile.createdAt | date:'mediumDate' }}</div>
              </div>
            }
          </div>

          <div class="orders-section">
            <h2>Order History</h2>
            @if (orders.length === 0) {
              <div class="empty-orders glass-card">
                <i class="fas fa-receipt"></i>
                <p>No orders yet</p>
                <a routerLink="/products" class="btn-primary">Start Shopping</a>
              </div>
            } @else {
              @for (order of orders; track order.id) {
                <div class="order-card glass-card" [attr.id]="'order-' + order.id">
                  <div class="order-header">
                    <div>
                      <span class="order-id">Order #{{ order.id }}</span>
                      <span class="order-date">{{ order.orderDate | date:'medium' }}</span>
                    </div>
                    <span class="order-status" [class]="'status-' + order.status.toLowerCase()">{{ order.status }}</span>
                  </div>
                  <div class="order-items">
                    @for (item of order.items; track $index) {
                      <div class="order-item">
                        <span class="item-name">{{ item.productName }}</span>
                        <span class="item-detail">Size: {{ item.size }} × {{ item.quantity }}</span>
                        <span class="item-price">₹{{ item.price * item.quantity | number }}</span>
                      </div>
                    }
                  </div>
                  <div class="order-footer">
                    <span>Total: <strong>₹{{ order.totalAmount | number }}</strong></span>
                  </div>
                </div>
              }
            }
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-wrapper { padding-top: 100px; min-height: 80vh; }
    .account-layout { display: grid; grid-template-columns: 300px 1fr; gap: 28px; margin-top: 28px; }
    .profile-card {
      padding: 32px; text-align: center; height: fit-content; position: sticky; top: 90px;
      .avatar { font-size: 4rem; color: var(--primary-light); margin-bottom: 16px; }
      h3 { font-size: 1.2rem; margin-bottom: 4px; }
      .email { color: var(--text-muted); font-size: 0.9rem; margin-bottom: 20px; }
      .profile-details { text-align: left; }
      .detail { padding: 8px 0; color: var(--text-secondary); font-size: 0.9rem;
        border-bottom: 1px solid var(--border-color);
        i { color: var(--primary-light); width: 20px; margin-right: 8px; } }
    }
    .orders-section {
      h2 { font-size: 1.3rem; margin-bottom: 20px; }
    }
    .empty-orders {
      text-align: center; padding: 48px;
      i { font-size: 3rem; color: var(--text-muted); margin-bottom: 12px; }
      p { color: var(--text-muted); margin-bottom: 20px; }
    }
    .order-card { padding: 20px; margin-bottom: 16px; }
    .order-header {
      display: flex; justify-content: space-between; align-items: center;
      margin-bottom: 16px; padding-bottom: 12px; border-bottom: 1px solid var(--border-color);
      .order-id { font-weight: 600; color: var(--text-primary); margin-right: 12px; }
      .order-date { font-size: 0.85rem; color: var(--text-muted); }
    }
    .order-status {
      padding: 4px 14px; border-radius: var(--radius-full); font-size: 0.8rem; font-weight: 600;
      &.status-confirmed { background: rgba(34,197,94,0.15); color: #22c55e; }
      &.status-pending { background: rgba(245,158,11,0.15); color: #f59e0b; }
      &.status-delivered { background: rgba(59,130,246,0.15); color: #3b82f6; }
    }
    .order-item {
      display: flex; align-items: center; gap: 12px; padding: 8px 0;
      .item-name { flex: 1; color: var(--text-primary); font-size: 0.95rem; }
      .item-detail { color: var(--text-muted); font-size: 0.85rem; }
      .item-price { font-weight: 600; color: var(--text-primary); }
    }
    .order-footer {
      padding-top: 12px; text-align: right; border-top: 1px solid var(--border-color); margin-top: 8px;
      font-size: 1rem; color: var(--text-secondary);
      strong { color: var(--text-primary); font-size: 1.1rem; }
    }
    @media (max-width: 768px) {
      .account-layout { grid-template-columns: 1fr; }
      .profile-card { position: static; }
    }
  `]
})
export class AccountComponent implements OnInit {
  profile: UserProfile | null = null;
  orders: Order[] = [];
  constructor(private auth: AuthService, private orderService: OrderService) {}
  ngOnInit() {
    this.auth.getProfile().subscribe(p => this.profile = p);
    this.orderService.getOrders().subscribe(o => this.orders = o);
  }
}
