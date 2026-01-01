import { Component ,ViewEncapsulation,AfterViewInit , ViewChild, ElementRef} from '@angular/core';
import 'bootstrap/dist/js/bootstrap.min.js';
import Splide from '@splidejs/splide';
import { ProductsService } from '../../products/products.service';
import { Products } from '../../products/products';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';
import { FooterComponent } from '../footer/footer.component';
import { Login } from '../login/login';
import { Cart } from '../../cart/cart';
import { CartService } from '../../cart/cart.service';
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'] ,
  encapsulation: ViewEncapsulation.None,
  providers: [ProductsService,CartService],
  standalone :true ,
  imports : [CommonModule ,NavbarComponent , FooterComponent]
})
export class HomeComponent implements AfterViewInit{
  @ViewChild('splide1') splideElement1!: ElementRef;
  @ViewChild('splide2') splideElement2!: ElementRef;

  user: Login;
  constructor(private productService: ProductsService,private cartService : CartService) { 
    const userString = localStorage.getItem('user');
    this.user = userString ? JSON.parse(userString) : null;
  }
  
  ngAfterViewInit(): void {

    if (this.splideElement1) {
      const splide1 = new Splide(this.splideElement1.nativeElement, {
        // Splide configuration options
        type: 'fade',
        perPage: 1,
        focus: 'center',
        rewind : true
      });
  
      splide1.mount();
    } else {
      console.error('Splide element is undefined.');
    }

    if (this.splideElement2) {
      const splide2 = new Splide(this.splideElement2.nativeElement, {
        // Splide configuration options
        type: 'scroll',
        perPage: 5,
        rewind : true,
        start :0 ,
      });
  
      splide2.mount();
    } else {
      console.error('Splide element is undefined.');
    }
    this.loadProducts();
  }

  productsList: Products[] = [];  
  loadProducts() {
      this.productService.getProducts().subscribe(
      (products: Products[]) => {
        this.productsList = products;
      },
      (error) => {
        console.error('Error fetching products:', error);
      }
    );
  }
  addToUserCart(userid : number,productId : number):void{
    const cartItem : Cart = {
      quantity : 1 ,
      product: {id : productId} as Products  ,
      user:{id : userid} as Login,
    } as Cart ;
    this.cartService.addCart(cartItem)
    .subscribe(
      () => {
        console.log('cart successfully added!');
      },
      error => {
        console.error('Error adding cart:', error);
      }
    );  
  }
}
