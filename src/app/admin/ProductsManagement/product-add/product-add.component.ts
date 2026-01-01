import { CommonModule } from '@angular/common';
import { Component, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule ,Validators } from '@angular/forms';
import { ProductsService } from '../../../products/products.service';
import { CategoriesService } from '../../../categories/categories.service';
import { Categories } from '../../../categories/categories';
import { Products } from '../../../products/products';

@Component({
  selector: 'app-product-add',
  standalone: true,
  imports: [CommonModule,FormsModule,ReactiveFormsModule],
  templateUrl: './product-add.component.html',
  styleUrl: './product-add.component.css' ,
  encapsulation : ViewEncapsulation.None ,
  providers : [ProductsService,CategoriesService]
})
export class ProductAddComponent {

  productForm: FormGroup;
  categoriesList : Categories [] = [] ;
  constructor(private fb: FormBuilder,private categoriesService :CategoriesService,private productService :ProductsService) { 
    this.productForm = this.fb.group({
      productTitle: ['', Validators.required],
      productBrand: ['', Validators.required],
      productQuantity: ['', Validators.required],
      productPrice: ['', Validators.required],
      productDiscountedPrice: [''],
      category : [undefined,Validators.required],
      file: [null], // For local file upload
      imageUrl: ['', Validators.pattern('(https?://.*.(?:png|jpg|jpeg))')]
      // Add other form controls as needed
    });
  }

  ngOnInit(): void {
    this.getAllCategories();
  }


  getAllCategories() {
    this.categoriesService.getAllCategories().subscribe(
      (categories: Categories[]) => {
        this.categoriesList = categories;
        console.log(this.categoriesList);
      },
      (error) => {
        console.error('Error fetching categories:', error);
      }
    );
  }
  // Add your form submission logic here
  onSubmit() {
    if (this.productForm.valid) {
      const file = this.productForm.get('file')?.value;
      const imageUrl = this.productForm.get('imageUrl')?.value;
      let image : string = '';
      if(file === null && (imageUrl==='' || imageUrl===null)){
        console.log("please add an image")
        return ;
      } else if(file !== null){
        image = file ;
      } else if(imageUrl !== null && imageUrl !==''){
        image = imageUrl ;
      }
      const product = {
        name: this.productForm.get('productTitle')?.value,
        marque: this.productForm.get('productBrand')?.value,
        quantity: this.productForm.get('productQuantity')?.value,
        price: this.productForm.get('productPrice')?.value,
        description :"",
        category: {id : this.productForm.get('category')?.value} as Categories,
        imgPath: image,
      } as Products;
      this.productService.getProductsByName(product.name).subscribe(
        (products: Products) => {
          alert('Product already exists');
        },
        (error) => {
          this.productService.addProduct(product).subscribe(
            ()=> {
              alert("Produit ajouté avec succès");
            },
            (error) => {
              console.error('Error adding product:', error);
            }
          );
        }
      );
    }
  }
}
