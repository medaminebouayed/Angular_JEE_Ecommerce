import { Products } from "../products/products";

export class Categories {
    id!: number
    name!: string
    products?: Products[];
    totalEarnings?: number;
    totalProducts?: number;
}
