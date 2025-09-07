import { Component, inject } from '@angular/core';
import { BrandsService } from '../../core/services/Brands/brands.service';

@Component({
  selector: 'app-brands',
  imports: [],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.css',
})
export class BrandsComponent {
  private readonly brandsService = inject(BrandsService);
  brandsData: Brands[] = [];
  ngOnInit(): void {
    this.getAllBrands();
  }
  getAllBrands(): void {
    this.brandsService.getBrands().subscribe({
      next: (res) => {
        console.log(res.data);
        this.brandsData = res.data;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
