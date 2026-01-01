import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Checkout } from './checkout';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CheckoutService {

  constructor(private http : HttpClient) { }
  private apiUrl ="http://localhost:8081/Store/webapi/checkouts" ;

  getCheckoutById(checkoutId : number): Observable<Checkout> {
    return this.http.get<Checkout>(this.apiUrl + `/${checkoutId}`);
  }
  /*getCheckoutByUserId(userId : number): Observable<Checkout[]> {
    return this.http.get<Checkout[]>(this.apiUrl + `/findCheckoutByUser/${userId}`);
  }*/
  addCheckout(checkout: Checkout): Observable<Checkout> {
    return this.http.post<Checkout>(this.apiUrl + '/add', checkout);
  }
  updateCheckout(checkout: Checkout , checkoutId : number): Observable<Checkout> {
    const url = `${this.apiUrl}/${checkoutId}`;
    return this.http.put<Checkout>(url, checkout);
  }
  // Remove a product
  removeCheckout(checkoutId: number): Observable<void> {
    const url = `${this.apiUrl}/${checkoutId}`;
    return this.http.delete<void>(url);
  }
}
