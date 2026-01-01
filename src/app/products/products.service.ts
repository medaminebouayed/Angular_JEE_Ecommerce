import { HttpClient } from '@angular/common/http';
import { Injectable} from '@angular/core';
import { Observable } from 'rxjs';
import { Products } from './products';
@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  private productUrl = 'http://localhost:8081/Store/webapi/products';
  constructor(private http: HttpClient) { }
  
  // get all products
  getProducts(): Observable<Products[]> {
    return this.http.get<Products[]>(this.productUrl);
  }

  //get product by id
  getProductsById(productId:number): Observable<Products> {
    return this.http.get<Products>(this.productUrl + `/${productId}`);
  }
  
  //get product by id
  getProductsByName(productName:string): Observable<Products> {
    return this.http.get<Products>(this.productUrl + `/Name/${productName}`);
  }

  getProductsByCategoryId(categoryId : number) : Observable<Products[]> {
    return this.http.get<Products[]>(this.productUrl + "/GetByCategory/" + `${categoryId}`);
  }
  // Add a new product
  addProduct(product: Products): Observable<Products> {
    return this.http.post<Products>(this.productUrl + '/add', product);
  }

  // Update an existing product
  updateProduct(productId: number, updatedProduct: Products): Observable<Products> {
    const url = `${this.productUrl}/${productId}`;
    return this.http.put<Products>(url, updatedProduct);
  }

  // Remove a product
  removeProduct(productId: number): Observable<void> {
    const url = `${this.productUrl}/${productId}`;
    return this.http.delete<void>(url);
  }

  removeProductsByCategoryId(categoryId : number) : Observable<void> {
    return this.http.delete<void>(this.productUrl + "/deleteByCategory/" + `${categoryId}`);
  }

}
