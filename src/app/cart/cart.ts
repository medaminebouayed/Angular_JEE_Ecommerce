import { Products } from "../products/products"
import { Login } from "../users/login/login"

export class Cart {
    id!: number
    quantity!: number
    product!: Products
    user !: Login

    constructor(id:number ,quantity :number , product : Products ,user : Login) {
        this.id = id ;
        this.quantity = quantity ;
        this.product= product;
        this.user = user ;
    }
}
