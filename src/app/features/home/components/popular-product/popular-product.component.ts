import { Component, inject, OnInit } from '@angular/core';
import { ProductsService } from '../../../../core/services/products/products.service';
import { CardComponent } from '../../../../shared/components/card/card.component';

@Component({
  selector: 'app-popular-product',
  imports: [CardComponent],
  templateUrl: './popular-product.component.html',
  styleUrl: './popular-product.component.css',
})
export class PopularProductComponent implements OnInit {
  private readonly productsService = inject(ProductsService);
  productData: Product[] = [];
  ngOnInit(): void {
    this.getProductData();
  }
  getProductData(): void {
    this.productsService.getProduct().subscribe({
      next: (res) => {
        this.productData = res.data;
        console.log(this.productData);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
