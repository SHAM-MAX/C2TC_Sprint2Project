import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Notification } from '../models/notification.model';
import { Shop } from '../models/shop.model';

@Injectable({
    providedIn: 'root'
})
export class NotificationService {

    // ✅ ALWAYS include /admin
    private baseUrl = `${environment.apiBaseUrl}/admin`;

    constructor(private http: HttpClient) { }

    // ================= NOTIFICATIONS =================

    // GET all notifications
    getNotifications(): Observable<Notification[]> {
        return this.http.get<Notification[]>(`${this.baseUrl}/notifications`);
    }

    // SEND notification
    sendNotification(notification: Notification): Observable<Notification> {
        return this.http.post<Notification>(
            `${this.baseUrl}/notifications`,
            notification
        );
    }

    // ================= SHOPS =================

    // GET approved shops (for dropdown)
    getApprovedShops(): Observable<Shop[]> {
        return this.http.get<Shop[]>(`${this.baseUrl}/shops/active`);
    }
}
