import { CommonModule } from '@angular/common';
import { Component, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule ,Validators } from '@angular/forms';
import { ProductsService } from '../../../products/products.service';
import { CategoriesService } from '../../../categories/categories.service';
import { Categories } from '../../../categories/categories';
import { Products } from '../../../products/products';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-product-update',
  standalone: true,
  imports: [CommonModule,FormsModule,ReactiveFormsModule],
  templateUrl: './product-update.component.html',
  styleUrl: './product-update.component.css' ,
  encapsulation : ViewEncapsulation.None ,
  providers : [ProductsService,CategoriesService]
})
export class ProductUpdateComponent {

  productForm: FormGroup;
  categoriesList : Categories [] = [] ;
  productId!: number;
  constructor(private fb: FormBuilder,private categoriesService :CategoriesService,private productService :ProductsService,private route: ActivatedRoute,private router: Router) { 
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
    this.route.params.subscribe(params => {
      this.productId = +params['id']; // Retrieve the product ID from the route
      if (this.productId) {
        this.fetchProductDetails(this.productId);
      }
    });
  }

  fetchProductDetails(productId: number) {
    this.productService.getProductsById(productId).subscribe(
      (product: Products) => {
        // Update the form with the fetched product details
        this.productForm.patchValue({
          productTitle: product.name,
          productBrand: product.marque,
          productQuantity: product.quantity,
          productPrice: product.price,
          category: product.category.id,
          imageUrl: product.imgPath
          // Set other form fields as needed
        });
      },
      error => {
        console.error('Error fetching product details:', error);
      }
    );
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
    let image: string = '';
    if (file === null && (imageUrl === '' || imageUrl === null)) {
      console.log("Please add an image");
      return;
    } else if (file !== null) {
      image = file;
    } else if (imageUrl !== null && imageUrl !== '') {
      image = imageUrl;
    }

    const product = {
      id: this.productId, // Include the product ID
      name: this.productForm.get('productTitle')?.value,
      marque: this.productForm.get('productBrand')?.value,
      quantity: this.productForm.get('productQuantity')?.value,
      price: this.productForm.get('productPrice')?.value,
      description: "",
      category: { id: this.productForm.get('category')?.value },
      imgPath: image,
    } as Products;

    // Update the existing product
    this.productService.updateProduct(this.productId,product).subscribe(
      () => {
        alert("Product updated successfully");
      },
      (error) => {
        console.error('Error updating product:', error);
      }
    );
  }
}

      
}
