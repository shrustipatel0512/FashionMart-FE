import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { CartItem } from '../models/models';

@Injectable({ providedIn: 'root' })
export class CartService {
  private apiUrl = environment.apiUrl;
  private cartCountSubject = new BehaviorSubject<number>(0);
  cartCount$ = this.cartCountSubject.asObservable();

  constructor(private http: HttpClient) {}

  getCart(): Observable<CartItem[]> {
    return this.http.get<CartItem[]>(`${this.apiUrl}/cart`)
      .pipe(tap(items => this.cartCountSubject.next(items.reduce((sum, i) => sum + i.quantity, 0))));
  }

  addToCart(productId: number, size: string, quantity: number = 1): Observable<CartItem> {
    return this.http.post<CartItem>(`${this.apiUrl}/cart`, { productId, size, quantity })
      .pipe(tap(() => this.cartCountSubject.next(this.cartCountSubject.value + quantity)));
  }

  updateQuantity(id: number, quantity: number): Observable<CartItem> {
    return this.http.put<CartItem>(`${this.apiUrl}/cart/${id}`, { quantity });
  }

  removeFromCart(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/cart/${id}`)
      .pipe(tap(() => this.refreshCount()));
  }

  clearCart(): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/cart`)
      .pipe(tap(() => this.cartCountSubject.next(0)));
  }

  refreshCount(): void {
    this.getCart().subscribe();
  }

  resetCount(): void {
    this.cartCountSubject.next(0);
  }
}
