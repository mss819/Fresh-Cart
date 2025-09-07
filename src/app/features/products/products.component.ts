import { Component, inject, OnInit } from '@angular/core';
import { CardComponent } from '../../shared/components/card/card.component';
import { ProductsService } from '../../core/services/products/products.service';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-products',
  imports: [CardComponent, NgxPaginationModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent implements OnInit {
  private readonly productsService = inject(ProductsService);
  productData: Product[] = [];

  pageSize!: number;
  p!: number;
  total!: number;
  ngOnInit(): void {
    this.getProductData();
  }
  getProductData(pageNumber: number = 1): void {
    this.productsService.getProduct(pageNumber).subscribe({
      next: (res) => {
        this.productData = res.data;
        console.log(this.productData);
        this.pageSize = res.metadata.limit;
        this.p = res.metadata.currentPage;
        this.total = res.results;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
