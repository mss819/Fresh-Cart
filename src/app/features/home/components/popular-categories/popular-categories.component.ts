import { CategoriesComponent } from './../../../categories/categories.component';
import { Component, inject, OnInit } from '@angular/core';
import { CategoriesService } from '../../../../core/services/categories/categories.service';
import { Category } from '../../../../core/models/category.interface';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';

@Component({
  selector: 'app-popular-categories',
  imports: [CarouselModule],
  templateUrl: './popular-categories.component.html',
  styleUrl: './popular-categories.component.css',
})
export class PopularCategoriesComponent implements OnInit {
  private readonly categoriesService = inject(CategoriesService);
  categoryOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    autoplayTimeout: 3500,
    autoplay: true,
    autoplayHoverPause: true,
    pullDrag: true,
    dots: false,
    margin: 10,
    navSpeed: 700,
    navText: [
      '<i class="fa-solid fa-circle-chevron-left fa-2xl"></i>',
      '<i class="fa-solid fa-circle-chevron-right fa-2xl"></i>',
    ],
    responsive: {
      0: {
        items: 1,
      },
      400: {
        items: 2,
      },
      740: {
        items: 3,
      },
      940: {
        items: 4,
      },
    },
    nav: true,
  };
  categoriesData: Category[] = [];
  ngOnInit() {
    this.getCategoriesData();
  }
  getCategoriesData(): void {
    this.categoriesService.getAllCategories().subscribe({
      next: (res) => {
        console.log(res.data);
        this.categoriesData = res.data;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
