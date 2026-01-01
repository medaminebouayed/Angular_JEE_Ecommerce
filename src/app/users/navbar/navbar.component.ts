import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Login } from '../login/login';
import { LoginService } from '../login/login.service';
import { CartService } from '../../cart/cart.service';
import { Cart } from '../../cart/cart';
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  providers : [LoginService,CartService],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css' ,
  encapsulation: ViewEncapsulation.None,
})
export class NavbarComponent implements OnInit{
  user: Login;

  constructor(public authService: LoginService,public cartService: CartService) {
    const userString = localStorage.getItem('user');
    this.user = userString ? JSON.parse(userString) : null;
  }
  ngOnInit() {
    this.loadRelatedUserCartList();
  }
  cartList : Cart[] = [];
  loadRelatedUserCartList(){
    console.log(this.user);
    this.cartService.getCartByUserId(this.user.id).subscribe(
      (cart: Cart[]) => {
        this.cartList = cart;
      },
      (error) => {
        console.error('Error fetching cart list:', error);
      }
    );
  }
  logout(): void {
    this.authService.logoutUser();
  }
  count : number = 0 ;
  increment(){
    this.count ++ ;
  }
}
