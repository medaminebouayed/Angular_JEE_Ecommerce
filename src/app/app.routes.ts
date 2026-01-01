import { Routes } from '@angular/router';
import { LoginComponent } from './users/login/login.component';
import { AuthGuard } from './users/login/login.guard';
import { HomeComponent } from './users/home/home.component';
import { CartComponent } from './users/cart/cart.component';
import { AdminLoginComponent } from './admin/admin-login/admin-login.component';
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { AdminGuard } from './admin/admin-login/admin-login.guard';
import { ProductsListComponent } from './admin/ProductsManagement/products-list/products-list.component';
import { ProductAddComponent } from './admin/ProductsManagement/product-add/product-add.component';
import { CategoriesListComponent } from './admin/ProductsManagement/categories-list/categories-list.component';
import { ProductUpdateComponent } from './admin/ProductsManagement/product-update/product-update.component';


export const routes: Routes = [
    {path : "UserLogin" , component :LoginComponent} , 
    {path : "Home" ,component : HomeComponent ,canActivate: [AuthGuard]} ,
    {path : "Cart" ,component : CartComponent ,canActivate: [AuthGuard]} ,
    {path : "AdminLogin" ,component : AdminLoginComponent} ,
    {path : "Dashboard" , component : DashboardComponent ,canActivate: [AdminGuard]} ,
    {path : "Dashboard/ProductsList" ,component : ProductsListComponent,canActivate: [AdminGuard]},
    {path : "Dashboard/ProductAdd" ,component : ProductAddComponent,canActivate: [AdminGuard]} , 
    {path : "Dashboard/ProductUpdate/:id" ,component : ProductUpdateComponent,canActivate: [AdminGuard]} , 
    {path : "Dashboard/CategoriesList" , component : CategoriesListComponent,canActivate: [AdminGuard]}
];
