import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-product',
  standalone: true,
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent implements OnInit {
  products: any = [
    { id: 1, name: 'Laptop', price: 1200, description: 'A high-end laptop', selected: true },
    { id: 2, name: 'Smartphone', price: 800, description: 'A latest model smartphone', selected: false },
    { id: 3, name: 'Headphones', price: 150, description: 'Noise-cancelling headphones', selected: false }
  ];

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.getAllProducts();
  }

  getAllProducts() {
    this.productService.getAllProducts().subscribe({
      next: resp => {
        this.products = resp;
      },
      error: err => {
        console.error(err);
      }
    });
  }

  handleDelete(product: any) {
    const v = confirm('Are you sure you want to delete this product?');
    if (v) {
      this.productService.deleteProduct(product).subscribe({
        next: () => {
          this.getAllProducts();
        },
        error: err => {
          console.error(err);
        }
      });
    }
  }
}
