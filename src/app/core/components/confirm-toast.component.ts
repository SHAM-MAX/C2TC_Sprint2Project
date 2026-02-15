import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-confirm-toast',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './confirm-toast.component.html',
    styleUrls: ['./confirm-toast.component.scss']
})

export class ConfirmToastComponent {

    @Input() visible = false;
    @Input() message = '';
    @Input() confirmText = 'Confirm';
    @Input() cancelText = 'Cancel';
    @Input() danger = false;

    @Output() confirm = new EventEmitter<void>();
    @Output() cancel = new EventEmitter<void>();
}
