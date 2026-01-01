import { HttpClient } from '@angular/common/http';
import { Injectable} from '@angular/core';
import { Observable } from 'rxjs';
import { Cart } from './cart';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartUrl = 'http://localhost:8081/Store/webapi/carts' ;
  constructor(private http: HttpClient) {}

  getCartById(cartId : number): Observable<Cart> {
    return this.http.get<Cart>(this.cartUrl + `/${cartId}`);
  }

  getCartByUserId(userId : number): Observable<Cart[]> {
    return this.http.get<Cart[]>(this.cartUrl + `/findCartByUser/${userId}`);
  }

  addCart(cart: Cart): Observable<Cart> {
    return this.http.post<Cart>(this.cartUrl + '/add', cart)
  }

  updateCart(cart: Cart ,cartId : number): Observable<Cart> {
    const url = `${this.cartUrl}/${cartId}`;
    return this.http.put<Cart>(url, cart);
  }

  // Remove a product
  removeCart(cartId: number): Observable<void> {
    const url = `${this.cartUrl}/${cartId}`;
    return this.http.delete<void>(url);
  }

}
