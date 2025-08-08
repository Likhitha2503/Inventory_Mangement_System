import { Router, RouterModule } from '@angular/router';
import { Product } from '../Interfaces/Product';
import { MaterialModule } from '../shared/material/material.module';
import { ProductService } from './../Product.service';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-product-table',
  standalone: true,
  imports: [MaterialModule,RouterModule],
  templateUrl: './product-table.component.html',
  styleUrl: './product-table.component.css'
})
export class ProductTableComponent implements OnInit {
  columns: string[] = ['productName', 'productDescription', 'productPrice', 'productStock','productQuantity','productCategory','edit','delete'];
  constructor(private productService : ProductService,private router : Router){

  }
  
  products!: Product[];
  
  ngOnInit(): void {

    this.loadProducts();

    
    
  }

  loadProducts(){
    this.products = this.productService.getAllProducts();

  }

  addProduct()
  {
    this.router.navigate(['product']);
  }

  deleteProduct(product: Product){
    this.productService.deleteProduct(product.id);
    this.loadProducts();

  }

  editProduct(id: number){
    this.router.navigate(['product',id]);
  }

 

}


