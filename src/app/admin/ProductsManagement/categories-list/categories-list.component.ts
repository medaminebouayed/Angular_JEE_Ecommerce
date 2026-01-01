import { CommonModule } from '@angular/common';
import { Component, ViewEncapsulation } from '@angular/core';
import { ProductsService } from '../../../products/products.service';
import { CategoriesService } from '../../../categories/categories.service';
import { Categories } from '../../../categories/categories';
import { Products } from '../../../products/products';

@Component({
  selector: 'app-categories-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './categories-list.component.html',
  styleUrl: './categories-list.component.css',
  encapsulation : ViewEncapsulation.None , 
  providers : [ProductsService,CategoriesService]
})
export class CategoriesListComponent {

  categoriesList : Categories[] = [] ;
  constructor (private productService : ProductsService,private categoryService : CategoriesService){}
  ngOnInit(){
    this.loadCategories();    
  }
  loadCategories() {
    this.categoryService.getAllCategories().subscribe(
      (categories: Categories[]) => {
        this.categoriesList = categories;
  
        // Fetch products for each category
        this.categoriesList.forEach(category => {
          this.productService.getProductsByCategoryId(category.id).subscribe(
            (products: Products[]) => {
              category.products = products;
              // Calculate total earnings for each category
              category.totalEarnings = products.reduce((total, product) => total + (product.price * product.quantity), 0);
              // Calculate total number of products for each category
              category.totalProducts = products.length;
            },
            (error) => {
              console.error(`Error fetching products for category ${category.id}:`, error);
            }
          );
        });
        console.log(this.categoriesList);
      },
      (error) => {
        console.error('Error fetching categories:', error);
      }
    );
  }

  deleteCategory(id : number){
    this.categoryService.deleteCategory(id).subscribe(
      (response) => {
        console.log(response);
        this.categoriesList = this.categoriesList.filter(category => category.id !== id);
      },
      (error) => {
        console.error('Error deleting category:', error);
      }
    );
  }
}
