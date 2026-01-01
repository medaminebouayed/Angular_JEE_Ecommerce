import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { ProductsService } from '../../../products/products.service';
import { CommonModule } from '@angular/common';
import { Products } from '../../../products/products';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products-list.component.html',
  styleUrl: './products-list.component.css',
  encapsulation : ViewEncapsulation.None ,
  providers : [ProductsService]
})
export class ProductsListComponent implements OnInit{

  productsList : Products[] = [] ;
  constructor (private productService : ProductsService,private router: Router){}
  ngOnInit(){
    this.loadProducts();    
  }
  loadProducts() {
      this.productService.getProducts().subscribe(
      (products: Products[]) => {
        this.productsList = products;
        console.log(this.productsList);
      },
      (error) => {
        console.error('Error fetching products:', error);
      }
    ); 
  }

  openSubMenus: string[] = [];

  toggleSubMenu(menu: string): void {
    const index = this.openSubMenus.indexOf(menu);
    if (index === -1) {
      this.openSubMenus.push(menu);
    } else {
      this.openSubMenus = this.openSubMenus.filter(item => item !== menu);
    }
    console.log(this.openSubMenus)
  }

  isSubMenuOpen(menu: string): boolean {
    return this.openSubMenus.some((openMenu) => menu.startsWith(openMenu));
  }
  goToUpdateProduct(productId: number) {
    this.router.navigate(['Dashboard/ProductUpdate', productId]);
  }

  deleteProduct(id : number) {
    this.productService.removeProduct(id).subscribe(
      ()=> {
        // Remove the product from the productsList locally
        this.productsList = this.productsList.filter(product => product.id !== id);
      },
      (error)=> {
        console.error('Error deleting product:', error);
      }
    );
  }
}
