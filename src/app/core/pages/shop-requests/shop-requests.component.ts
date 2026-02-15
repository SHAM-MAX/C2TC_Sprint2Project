import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ShopService } from '../../services/shop.service';
import { AdminStateService } from '../../services/admin-state.service';
import { ConfirmToastComponent } from '../../components/confirm-toast.component';

@Component({
  selector: 'app-shop-requests',
  standalone: true,
  imports: [CommonModule, ConfirmToastComponent],
  templateUrl: './shop-requests.component.html',
  styleUrls: ['./shop-requests.component.scss']
})
export class ShopRequestsComponent implements OnInit {

  pendingShops: any[] = [];
  loading = false;

  approving = new Set<number>();
  rejecting = new Set<number>();

  // 🔥 CONFIRM TOAST STATE
  showConfirmToast = false;
  selectedShopId: number | null = null;
  actionType: 'approve' | 'reject' | null = null;

  constructor(
    private shopService: ShopService,
    private adminState: AdminStateService
  ) { }

  ngOnInit(): void {
    this.loadPendingShops();
  }

  loadPendingShops(): void {
    this.loading = true;

    this.shopService.getPendingShops().subscribe({
      next: data => {
        this.pendingShops = data;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  /* 🔥 STEP 1 — OPEN TOAST */
  requestAction(shopId: number, type: 'approve' | 'reject'): void {
    this.selectedShopId = shopId;
    this.actionType = type;
    this.showConfirmToast = true;
  }

  /* 🔥 STEP 2 — CONFIRM ACTION */
  confirmAction(): void {
    if (this.selectedShopId === null || this.actionType === null) return;

    const shopId = this.selectedShopId;

    if (this.actionType === 'approve') {
      this.executeApprove(shopId);
    } else {
      this.executeReject(shopId);
    }

    this.closeToast();
  }

  /* 🔥 ACTUAL APPROVE LOGIC */
  private executeApprove(shopId: number): void {
    this.approving.add(shopId);

    this.shopService.approveShop(shopId).subscribe({
      next: () => {
        setTimeout(() => {
          this.pendingShops = this.pendingShops.filter(
            shop => shop.shopId !== shopId
          );
          this.approving.delete(shopId);
          this.adminState.triggerDashboardRefresh();
        }, 800);
      },
      error: () => {
        this.approving.delete(shopId);
      }
    });
  }

  /* 🔥 ACTUAL REJECT LOGIC */
  private executeReject(shopId: number): void {
    this.rejecting.add(shopId);

    this.shopService.rejectShop(shopId).subscribe({
      next: () => {
        setTimeout(() => {
          this.pendingShops = this.pendingShops.filter(
            shop => shop.shopId !== shopId
          );
          this.rejecting.delete(shopId);
          this.adminState.triggerDashboardRefresh();
        }, 800);
      },
      error: () => {
        this.rejecting.delete(shopId);
      }
    });
  }

  closeToast(): void {
    this.showConfirmToast = false;
    this.selectedShopId = null;
    this.actionType = null;
  }

  isApproving(id: number): boolean {
    return this.approving.has(id);
  }

  isRejecting(id: number): boolean {
    return this.rejecting.has(id);
  }
}
