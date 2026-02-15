import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface DashboardSummary {
    activeShops: number;
    pendingRequests: number;
    customers: number;
    guestReviews: number;
}

@Injectable({
    providedIn: 'root'
})
export class DashboardService {

    private baseUrl = `${environment.apiBaseUrl}/admin`;

    constructor(private http: HttpClient) { }

    getSummary(): Observable<DashboardSummary> {
        return this.http.get<DashboardSummary>(
            `${this.baseUrl}/dashboard/summary`
        );
    }
}
