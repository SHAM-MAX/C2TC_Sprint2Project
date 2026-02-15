import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class AdminStateService {

    private dashboardRefreshSource = new Subject<void>();

    dashboardRefresh$ = this.dashboardRefreshSource.asObservable();

    triggerDashboardRefresh(): void {
        this.dashboardRefreshSource.next();
    }
}
