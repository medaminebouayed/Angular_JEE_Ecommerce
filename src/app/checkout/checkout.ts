import { Login } from "../users/login/login"

export class Checkout {

    id!:number 
    totalAmmount!: number
    confirmed!: boolean
    adresse!: string 
    user!: Login
    createdAt!: Date
    updatedAt!: Date 
}
