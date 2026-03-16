import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Product, Category } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getProducts(params?: {
    categoryId?: number;
    search?: string;
    trending?: boolean;
    onSale?: boolean;
    sort?: string;
    page?: number;
    pageSize?: number;
  }): Observable<Product[]> {
    let httpParams = new HttpParams();
    if (params) {
      if (params.categoryId) httpParams = httpParams.set('categoryId', params.categoryId.toString());
      if (params.search) httpParams = httpParams.set('search', params.search);
      if (params.trending) httpParams = httpParams.set('trending', 'true');
      if (params.onSale) httpParams = httpParams.set('onSale', 'true');
      if (params.sort) httpParams = httpParams.set('sort', params.sort);
      if (params.page) httpParams = httpParams.set('page', params.page.toString());
      if (params.pageSize) httpParams = httpParams.set('pageSize', params.pageSize.toString());
    }
    return this.http.get<Product[]>(`${this.apiUrl}/products`, { params: httpParams });
  }

  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/products/${id}`);
  }

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.apiUrl}/categories`);
  }

  getCategory(id: number): Observable<Category> {
    return this.http.get<Category>(`${this.apiUrl}/categories/${id}`);
  }
}
