import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Category } from '../models/category.model';

@Injectable({
    providedIn: 'root'
})
export class CategoryService {

    private baseUrl = 'http://localhost:8080/admin/categories';

    constructor(private http: HttpClient) { }

    getCategories(): Observable<Category[]> {
        return this.http.get<Category[]>(this.baseUrl);
    }

    addCategory(category: Category): Observable<any> {
        return this.http.post(this.baseUrl, category);
    }

    updateCategory(category: Category): Observable<any> {
        return this.http.put(`${this.baseUrl}/${category.categoryId}`, category);
    }

    deleteCategory(id: number): Observable<any> {
        return this.http.delete(`${this.baseUrl}/${id}`);
    }
}
