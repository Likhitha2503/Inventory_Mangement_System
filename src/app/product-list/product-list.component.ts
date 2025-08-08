import { Component, OnInit } from '@angular/core';
import { ProductService } from './../Product.service';
import { Router, RouterModule } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';
import { Product } from '../Interfaces/Product';
import { MaterialModule } from '../shared/material/material.module';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [MaterialModule, CommonModule, RouterModule, FormsModule],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css'],
})
export class ProductListComponent implements OnInit {
  products!: Product[];              
  filteredProducts: Product[] = [];   
  totalStocks: number = 0;            
  searchTerm: string = '';            
  selectedCategory: string = '';       
  sortOption: string = 'NameAsc';    

  constructor(
    private productService: ProductService,
    private router: Router,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }


  loadProducts(): void {
    this.products = this.productService.getAllProducts();
    this.filteredProducts = [...this.products];
    this.calculateTotalStock();
  }

 
  calculateTotalStock(): void {
    this.totalStocks = this.products.reduce(
      (sum, product) => sum + product.productStock,
      0
    );
  }


  confirmDelete(product: Product): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '350px',
      data: {
        title: 'Delete Product',
        message: `Are you sure you want to delete "${product.productName}"?`,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.deleteProduct(product);
        this.snackBar.open('Product deleted successfully!', 'Close', {
          duration: 3000,
          horizontalPosition: 'right',
          verticalPosition: 'top',
        });
      }
    });
  }

  
  deleteProduct(product: Product): void {
    this.productService.deleteProduct(product.id);
    this.loadProducts(); 
  }

 
  confirmEdit(product: Product): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '350px',
      data: {
        title: 'Edit Product',
        message: `Do you want to edit "${product.productName}"?`,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.editProduct(product.id);
      }
    });
  }


  editProduct(id: number): void {
    this.router.navigate(['product', id]);
  }


  filterByCategory(): void {
    if (this.selectedCategory) {
      this.filteredProducts = this.products.filter(
        (product) => product.productCategory === this.selectedCategory
      );
    } else {
      this.filteredProducts = [...this.products];
    }
  }

 
  filterProducts(): void {
    const term = this.searchTerm.trim().toLowerCase();

 
    this.filteredProducts = this.products.filter(
      (product) =>
        product.productName.toLowerCase().includes(term) ||
        product.productCategory.toLowerCase().includes(term)
    );

  
    const priceRangeMatch = term.match(/^(\d+)-(\d+)$/);
    if (priceRangeMatch) {
      const min = parseFloat(priceRangeMatch[1]);
      const max = parseFloat(priceRangeMatch[2]);

      this.filteredProducts = this.filteredProducts.filter(
        (product) =>
          product.productPrice >= min && product.productPrice <= max
      );
    }
  }

  sortProducts(): void {
    switch (this.sortOption) {
      case 'NameAsc':
        this.filteredProducts.sort((a, b) => a.productName.localeCompare(b.productName));
        break;
      case 'NameDesc':
        this.filteredProducts.sort((a, b) => b.productName.localeCompare(a.productName));
        break;
      case 'StockAsc':
        this.filteredProducts.sort((a, b) => a.productStock - b.productStock);
        break;
      case 'StockDesc':
        this.filteredProducts.sort((a, b) => b.productStock - a.productStock);
        break;
      case 'PriceAsc':
        this.filteredProducts.sort((a, b) => a.productPrice - b.productPrice);
        break;
      case 'PriceDesc':
        this.filteredProducts.sort((a, b) => b.productPrice - a.productPrice);
        break;
    }
  }

  
  changeStock(product: Product, change: number): void {
    const updatedStock = product.productStock + change;
    if (updatedStock >= 0) {
      product.productStock = updatedStock;
      const allProducts = [...this.products];
      const index = allProducts.findIndex((p) => p.id === product.id);
      if (index !== -1) {
        allProducts[index].productStock = updatedStock;
        localStorage.setItem('products', JSON.stringify(allProducts));
      }
      this.calculateTotalStock(); 
    }
  }
}
