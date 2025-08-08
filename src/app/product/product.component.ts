import { ProductService } from './../Product.service';
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from '../shared/material/material.module';
import { Product } from '../Interfaces/Product';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [ReactiveFormsModule,MaterialModule],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent implements OnInit{
  productForm! : FormGroup;
  editMode:boolean =  false;
  productId!: number;

  constructor(private fb: FormBuilder,
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar)
  {

  }


  ngOnInit(): void {

    this.productForm = this.fb.group({
      productName : ["",Validators.required],
      productDescription : ["",Validators.required],
      productPrice : ["",Validators.required],
      productStock : ["",Validators.required],
      productQuantity : ["",Validators.required],
      productCategory : ["",Validators.required],
      productImage : ["", Validators.required]
    })

    
    console.log(this.productService.getAllProducts());

    this.route.paramMap.subscribe(params => {
      const id =  params.get('id');
      if(id)
      {
        this.editMode = true;
        this.productId = +id;

        const product = this.productService.getAllProducts().find(p=> p.id == this.productId);

        if(product)
        {
          this.productForm.patchValue(product);
        }


      }

    })
  
  
    
    
  }

  loadProducts(){
    return this.productService.getAllProducts();

  }

  onSubmit()
  {
    if(this.productForm.invalid)
    {
      return;
    }
    if (this.editMode) {
      const updatedProduct: Product = {
        id: this.productId,
        ...this.productForm.value
      };
      this.productService.editProduct(updatedProduct);
      this.snackBar.open('Product updated successfully!', 'Close', {
        duration: 3000,
        horizontalPosition: 'right',
        verticalPosition: 'top',
      });

      this.router.navigate(['/productList']);
    } else{
      const newProduct = this.productForm.value;
      this.productService.addProduct(newProduct);
      this.snackBar.open('Product added successfully!', 'Close', {
        duration: 3000,
        horizontalPosition: 'right',
        verticalPosition: 'top',
      });
      console.log(this.productService.getAllProducts());
      this.router.navigate(['/productList']);

    }
   

  }
 


}
