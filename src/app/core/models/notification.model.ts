// src/app/core/models/notification.model.ts

export type NotificationType = 'ANNOUNCEMENT' | 'APPROVAL';

export interface Notification {
    notificationId?: number;


    shopId: number;

    title: string;
    message: string;
    type: NotificationType;

    createdAt?: string;

    shopName?: string;
    shopOwnerName?: string;
}
