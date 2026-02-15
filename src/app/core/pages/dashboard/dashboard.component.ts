import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { DashboardService } from '../../services/dashboard.service';
import { ShopService } from '../../services/shop.service';
import { GuestBookService } from '../../services/guestbook.service';

import { Shop } from '../../models/shop.model';
import { GuestBook } from '../../models/guestbook.model';
import { ConfirmToastComponent } from '../../components/confirm-toast.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ConfirmToastComponent
  ],

  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  /* ---------- STATE ---------- */
  loading = true;
  manageMode = false;

  showDeleteToast = false;
  shopToDeleteId: number | null = null;

  summary = {
    activeShops: 0,
    pendingRequests: 0,
    customers: 0,
    guestReviews: 0
  };

  activeShops: Shop[] = [];
  pendingShops: Shop[] = [];
  guestMessages: GuestBook[] = [];

  private completedCalls = 0;
  private readonly TOTAL_CALLS = 4;

  constructor(
    private dashboardService: DashboardService,
    private shopService: ShopService,
    private guestBookService: GuestBookService
  ) { }

  ngOnInit(): void {
    this.loadDashboard();
  }

  /* ---------- LOADERS ---------- */
  private markLoaded(): void {
    this.completedCalls++;
    if (this.completedCalls === this.TOTAL_CALLS) {
      this.loading = false;
    }
  }

  loadDashboard(): void {
    this.loading = true;
    this.completedCalls = 0;

    this.dashboardService.getSummary().subscribe({
      next: res => this.summary = res,
      error: err => console.error(err),
      complete: () => this.markLoaded()
    });

    this.shopService.getActiveShops().subscribe({
      next: res => this.activeShops = res,
      error: err => console.error(err),
      complete: () => this.markLoaded()
    });

    this.shopService.getPendingShops().subscribe({
      next: res => this.pendingShops = res.slice(0, 2),
      error: err => console.error(err),
      complete: () => this.markLoaded()
    });

    this.guestBookService.getGuestMessages().subscribe({
      next: res => this.guestMessages = res.slice(0, 2),
      error: err => console.error(err),
      complete: () => this.markLoaded()
    });
  }

  /* ---------- UI ACTIONS ---------- */
  toggleManageMode(): void {
    this.manageMode = !this.manageMode;
  }

  requestDelete(shopId: number): void {
    this.shopToDeleteId = shopId;
    this.showDeleteToast = true;
  }

  confirmDelete(): void {
    if (this.shopToDeleteId === null) return;

    this.shopService.deleteShop(this.shopToDeleteId).subscribe({
      next: () => {
        this.shopService.getActiveShops().subscribe(res => {
          this.activeShops = res;
          this.closeDeleteToast();
        });
      },
      error: err => {
        console.error('Delete failed', err);
        this.closeDeleteToast();
      }
    });
  }

  closeDeleteToast(): void {
    this.showDeleteToast = false;
    this.shopToDeleteId = null;
  }
}
