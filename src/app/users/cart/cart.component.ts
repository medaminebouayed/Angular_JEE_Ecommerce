import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ViewEncapsulation } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { FooterComponent } from '../footer/footer.component';
import 'bootstrap/dist/js/bootstrap.min.js';
import { CartService } from '../../cart/cart.service';
import { Cart } from '../../cart/cart';
import { Login } from '../login/login';
import { FormsModule } from '@angular/forms';
import { ProductsService } from '../../products/products.service';
import { CheckoutService } from '../../checkout/checkout.service';
import { Checkout } from '../../checkout/checkout';
@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule ,NavbarComponent ,FooterComponent ,FormsModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css'] ,
  providers : [CartService,ProductsService,CheckoutService] ,
  encapsulation: ViewEncapsulation.None
})
export class CartComponent implements AfterViewInit {

  user: Login;
  constructor (private cartService : CartService , private productService : ProductsService , private checkoutService : CheckoutService) {
    const userString = localStorage.getItem('user');
    this.user = userString ? JSON.parse(userString) : null;
  }

  ngAfterViewInit () :void { 
    this.loadRelatedUserCartList();
   }
  cartList : Cart[] = [];
  totalAmount : number = 0 ;
  loadRelatedUserCartList(){
    this.cartService.getCartByUserId(this.user.id).subscribe(
      (cart: Cart[]) => {
        this.cartList = cart;
        console.log("Cart List is " +JSON.stringify(this.cartList));
        this.calculateTotalAmount();
      },
      (error) => {
        console.error('Error fetching cart list:', error);
      }
    );
  }
  removeCart(cartId: number): void {
    this.cartService.removeCart(cartId).subscribe(
      () => {
        console.log('cart item successfully removed!');
        // Remove the item from cartList directly instead of reloading the page
        this.cartList = this.cartList.filter((cartItem) => cartItem.id !== cartId);
        this.calculateTotalAmount();
      },
      (error) => {
        console.error('Error removing cart item:', error);
        if (error.error instanceof ErrorEvent) {
          // A client-side or network error occurred.
          console.error('Client-side error:', error.error.message);
        } else {
          // The backend returned an unsuccessful response code.
          console.error('Server-side error:', error.status, error.error);
        }
        // Rollback transaction if needed
      }
    );
  }
  
  incrementQuantity(cartItem: Cart): void {
    cartItem.quantity++;
    this.calculateTotalAmount();
  }

  decrementQuantity(cartItem: Cart): void {
    if (cartItem.quantity > 1) {
      cartItem.quantity--;
      this.calculateTotalAmount();
    }
  }

  updateTotalAmount(): void {
    this.calculateTotalAmount();
  }
  calculateTotalAmount() {
    this.totalAmount = this.cartList.reduce((total, cartItem) => {
      return total + cartItem.quantity * cartItem.product.price;
    }, 0);
  } 

  decrementAllProductQuantitiesAndCheckout(): void {

    const checkoutItem = {
      totalAmmount: this.totalAmount,
      confirmed: false,
      adresse: '',
      user: this.user,
      createdAt: new Date(),
      updatedAt: new Date()
    } as Checkout ;
    this.checkoutService.addCheckout(checkoutItem).subscribe(
      () => {
        console.log('checkout successfully added!');
      },
      (error) => {
        console.error('Error adding checkout:', error);
      }
    );
    this.cartList.forEach((cartItem) => {
      const product = cartItem.product;
      if (product) {
        product.quantity -= cartItem.quantity;
        this.productService.updateProduct(product.id ,product).subscribe(
          () => {
            console.log("product updated successfully !");
          },
          (error) => {
            console.error('Error updating product:', error);
          }
        );
        this.removeCart(cartItem.id);
        console.log("cart item deleted successfully !");
      }
    });
    // Clear the cartList as all items are processed
    this.cartList = [];  
    // Calculate the total amount after updating product quantities
    this.calculateTotalAmount();
  }
  
}
