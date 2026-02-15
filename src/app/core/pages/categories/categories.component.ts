import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { CategoryService } from '../../services/category.service';
import { Category } from '../../models/category.model';

import { ConfirmToastComponent } from '../../components/confirm-toast.component';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ConfirmToastComponent
  ],
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.scss']
})
export class CategoriesComponent implements OnInit {

  categories: Category[] = [];

  showModal = false;
  isEditMode = false;

  formCategory: Category = {
    categoryId: 0,
    categoryName: '',
    description: ''
  };

  // delete toast state
  showDeleteToast = false;
  categoryToDeleteId: number | null = null;

  constructor(private categoryService: CategoryService) { }

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.categoryService.getCategories().subscribe(res => {
      this.categories = res;
    });
  }

  openAddCategory(): void {
    this.isEditMode = false;
    this.showModal = true;
    this.formCategory = {
      categoryId: 0,
      categoryName: '',
      description: ''
    };
  }

  openEditCategory(category: Category): void {
    this.isEditMode = true;
    this.showModal = true;
    this.formCategory = { ...category };
  }

  saveCategory(): void {
    if (this.isEditMode) {
      this.categoryService.updateCategory(this.formCategory).subscribe(() => {
        const i = this.categories.findIndex(
          c => c.categoryId === this.formCategory.categoryId
        );

        if (i !== -1) {
          this.categories[i] = { ...this.formCategory };
          this.categories = [...this.categories];
        }

        this.closeModal();
      });
    } else {
      this.categoryService.addCategory(this.formCategory).subscribe(newCat => {
        this.categories = [newCat, ...this.categories];
        this.closeModal();
      });
    }
  }

  closeModal(): void {
    this.showModal = false;
  }

  requestDelete(categoryId: number): void {
    this.categoryToDeleteId = categoryId;
    this.showDeleteToast = true;
  }

  confirmDelete(): void {
    if (this.categoryToDeleteId === null) return;

    this.categoryService.deleteCategory(this.categoryToDeleteId).subscribe(() => {
      this.categories = this.categories.filter(
        c => c.categoryId !== this.categoryToDeleteId
      );
      this.closeDeleteToast();
    });
  }

  closeDeleteToast(): void {
    this.showDeleteToast = false;
    this.categoryToDeleteId = null;
  }
}
