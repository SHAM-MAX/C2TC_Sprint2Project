import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GuestBook } from '../models/guestbook.model';

@Injectable({
    providedIn: 'root'
})
export class AdminService {
    private BASE_URL = 'http://localhost:8080/admin';

    constructor(private http: HttpClient) { }

    getGuestBook(): Observable<GuestBook[]> {
        return this.http.get<GuestBook[]>(`${this.BASE_URL}/guestbook`);
    }

    deleteGuestMessage(id: number): Observable<any> {
        return this.http.delete(`${this.BASE_URL}/guestbook/${id}`);
    }
}
