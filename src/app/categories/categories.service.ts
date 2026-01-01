import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Categories } from './categories';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CategoriesService {

  constructor(private http :HttpClient) { }
  private apiUrl = 'http://localhost:8081/Store/webapi/Categories';
  getAllCategories(): Observable<Categories[]> {
    return this.http.get<Categories[]>(this.apiUrl);
  }
  
  deleteCategory(id :number){
    return this.http.delete<Categories>(this.apiUrl+'/'+id);
  }
}
