import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class ProductDetailsService {
  private readonly httpClient = inject(HttpClient);
  getProductDetails(productId: string | null): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `products/${productId}`);
  }
}
