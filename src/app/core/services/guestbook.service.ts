import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { GuestBook } from '../models/guestbook.model';

@Injectable({
    providedIn: 'root'
})
export class GuestBookService {

    private baseUrl = `${environment.apiBaseUrl}/admin/guestbook`;

    constructor(private http: HttpClient) { }

    getGuestMessages(): Observable<GuestBook[]> {
        return this.http.get<GuestBook[]>(this.baseUrl);
    }
}
