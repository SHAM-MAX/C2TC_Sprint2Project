import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { NotificationService } from '../../services/notification.service';
import { Notification } from '../../models/notification.model';
import { Shop } from '../../models/shop.model';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './notifications.component.html',
  styleUrls: ['./notifications.component.scss']
})
export class NotificationsComponent implements OnInit {

  loading = false;
  showModal = false;

  notifications: Notification[] = [];
  approvedShops: Shop[] = [];

  // ✅ SINGLE FORM OBJECT (CORRECT)
  form = {
    shopId: 0,
    title: '',
    message: '',
    type: 'ANNOUNCEMENT' as 'ANNOUNCEMENT' | 'APPROVAL'
  };

  constructor(private notificationService: NotificationService) { }

  ngOnInit(): void {
    this.loadNotifications();
    this.loadApprovedShops();
  }

  loadNotifications(): void {
    this.loading = true;
    this.notificationService.getNotifications().subscribe({
      next: res => this.notifications = res,
      error: err => console.error('Failed to load notifications', err),
      complete: () => this.loading = false
    });
  }

  loadApprovedShops(): void {
    this.notificationService.getApprovedShops().subscribe({
      next: res => this.approvedShops = res,
      error: err => console.error('Failed to load shops', err)
    });
  }

  openModal(): void {
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.form = {
      shopId: 0,
      title: '',
      message: '',
      type: 'ANNOUNCEMENT'
    };
  }

  sendNotification(): void {
    if (!this.form.shopId || !this.form.title || !this.form.message) {
      alert('All fields are required');
      return;
    }

    this.notificationService.sendNotification(this.form).subscribe({
      next: saved => {
        this.notifications.unshift(saved);
        this.closeModal();
      },
      error: () => alert('Failed to send notification')
    });
  }
}
