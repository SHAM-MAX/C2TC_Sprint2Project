import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Shop } from '../models/shop.model';

@Injectable({
    providedIn: 'root'
})
export class ShopService {

    // ✅ single source of truth
    private baseUrl = `${environment.apiBaseUrl}/admin/shops`;

    constructor(private http: HttpClient) { }

    // ================= ACTIVE / PENDING =================

    getActiveShops(): Observable<Shop[]> {
        return this.http.get<Shop[]>(`${this.baseUrl}/active`);
    }

    getPendingShops(): Observable<Shop[]> {
        return this.http.get<Shop[]>(`${this.baseUrl}/pending`);
    }

    // ================= ACTIONS =================

    approveShop(id: number): Observable<void> {
        return this.http.put<void>(`${this.baseUrl}/approve/${id}`, {});
    }

    rejectShop(id: number): Observable<void> {
        return this.http.put<void>(`${this.baseUrl}/reject/${id}`, {});
    }

    deleteShop(shopId: number): Observable<void> {
        return this.http.delete<void>(`${this.baseUrl}/${shopId}`);
    }
}
