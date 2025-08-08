import { Injectable, OnInit } from '@angular/core';
import { Product } from './Interfaces/Product';


@Injectable({
  providedIn: 'root'
})
export class ProductService{

constructor() { }


getAllProducts(): Product[]{
  return JSON.parse(localStorage.getItem('products') || '[]');
}

addProduct(product: Product) : void{
  const products = this.getAllProducts();
  const maxId = products.length > 0 ? Math.max(...products.map(p => p.id)) : 0;
  product.id = maxId + 1;

  products.push(product);
  localStorage.setItem('products',JSON.stringify(products));
  
}

editProduct(updatedProduct: Product): void {
  const products = this.getAllProducts();
  const index = products.findIndex(p => p.id === updatedProduct.id);

  if (index !== -1) {
    products[index] = updatedProduct;
    localStorage.setItem('products', JSON.stringify(products));
  }
}

deleteProduct(productId: number): void {
  const products = this.getAllProducts().filter(p => p.id !== productId);
  localStorage.setItem('products', JSON.stringify(products));
}




}
