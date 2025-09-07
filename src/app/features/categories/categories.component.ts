import { Category } from './../../core/models/category.interface';
import { Component, inject } from '@angular/core';
import { CategoriesService } from '../../core/services/categories/categories.service';
import { CardComponent } from '../../shared/components/card/card.component';

@Component({
  selector: 'app-categories',
  imports: [],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css',
})
export class CategoriesComponent {
  private readonly categoriesService = inject(CategoriesService);
  categoryData: Category[] = [];
  ngOnInit(): void {
    this.getCateg();
  }
  getCateg(): void {
    this.categoriesService.getAllCategories().subscribe({
      next: (res) => {
        console.log(res.data);
        this.categoryData = res.data;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
