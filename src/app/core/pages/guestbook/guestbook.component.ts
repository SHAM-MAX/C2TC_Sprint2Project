import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminService } from '../../services/admin.service';
import { GuestBook } from '../../models/guestbook.model';
import { ConfirmToastComponent } from '../../components/confirm-toast.component';

@Component({
  selector: 'app-guestbook',
  standalone: true,
  imports: [CommonModule, ConfirmToastComponent],
  templateUrl: './guestbook.component.html',
  styleUrls: ['./guestbook.component.scss']
})
export class GuestbookComponent implements OnInit {

  reviews: GuestBook[] = [];

  totalReviews = 0;
  averageRating = 0;
  positiveReviews = 0;

  loading = false;

  /* 🔥 DELETE TOAST STATE */
  showDeleteToast = false;
  reviewToDeleteId: number | null = null;

  constructor(private adminService: AdminService) { }

  ngOnInit(): void {
    this.loadReviews();
  }

  loadReviews(): void {
    this.loading = true;

    this.adminService.getGuestBook().subscribe({
      next: (data) => {
        this.reviews = data;
        this.calculateStats();
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  calculateStats(): void {
    this.totalReviews = this.reviews.length;

    if (this.totalReviews === 0) {
      this.averageRating = 0;
      this.positiveReviews = 0;
      return;
    }

    const totalStars = this.reviews.reduce(
      (sum, r) => sum + r.rating,
      0
    );

    this.averageRating = +(totalStars / this.totalReviews).toFixed(1);

    this.positiveReviews = this.reviews.filter(
      r => r.rating >= 4
    ).length;
  }

  stars(count: number): number[] {
    return Array(count).fill(0);
  }

  emptyStars(count: number): number[] {
    return Array(5 - count).fill(0);
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  /* 🔥 DELETE FLOW */
  requestDelete(id: number): void {
    this.reviewToDeleteId = id;
    this.showDeleteToast = true;
  }

  confirmDelete(): void {
    if (this.reviewToDeleteId === null) return;

    this.adminService.deleteGuestMessage(this.reviewToDeleteId).subscribe(() => {
      this.reviews = this.reviews.filter(
        r => r.guestId !== this.reviewToDeleteId
      );
      this.calculateStats();
      this.closeDeleteToast();
    });
  }

  closeDeleteToast(): void {
    this.showDeleteToast = false;
    this.reviewToDeleteId = null;
  }
}
