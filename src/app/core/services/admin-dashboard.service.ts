import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class AdminDashboardService {

    private baseUrl = `${environment.apiBaseUrl}/admin`;

    constructor(private http: HttpClient) { }


    getDashboardSummary(): Observable<any> {
        return this.http.get(`${this.baseUrl}/dashboard/summary`);
    }

    getPendingShops(): Observable<any[]> {
        return this.http.get<any[]>(`${this.baseUrl}/shops/pending`);
    }

    getGuestBook(): Observable<any[]> {
        return this.http.get<any[]>(`${this.baseUrl}/guestbook`);
    }
}
