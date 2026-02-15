import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-layout',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './layout.component.html',
    styleUrls: ['./layout.component.scss']
})
export class LayoutComponent {

    sidebarCollapsed = false;
    isMobile = false;
    mobileSidebarOpen = false;

    constructor() {
        this.checkScreen();
    }

    @HostListener('window:resize')
    checkScreen() {
        this.isMobile = window.innerWidth <= 992;

        if (!this.isMobile) {
            this.mobileSidebarOpen = false;
        }
    }

    toggleSidebar() {
        if (this.isMobile) {
            this.mobileSidebarOpen = !this.mobileSidebarOpen;
        } else {
            this.sidebarCollapsed = !this.sidebarCollapsed;
        }
    }

    closeSidebarMobile() {
        this.mobileSidebarOpen = false;
    }
}
