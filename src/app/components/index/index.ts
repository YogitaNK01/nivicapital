import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { Sidemenu } from '../sidemenu/sidemenu';
import { CommonModule } from '@angular/common';


interface MenuItem {
  icon: string;
  label: string;
  route: string;
  expanded?: boolean;
}

@Component({
  selector: 'app-index',
  standalone: true,
  imports: [RouterOutlet,CommonModule,RouterModule],
  templateUrl: './index.html',
  styleUrl: './index.scss'
})
export class Index {
sidebarOpen = true;
  
  menuItems: MenuItem[] = [
    { icon: '👤', label: 'Customer Management', route: '/customer', expanded: false },
    { icon: '⚙️', label: 'Loan Operations', route: '/loan-operations', expanded: false },
    // { icon: '💱', label: 'FX Operations', route: '/fx-operations', expanded: false },
    // { icon: '💼', label: 'Loan Management', route: '/loan-management', expanded: false },
    // { icon: '📄', label: 'Documents', route: '/documents', expanded: false },
    // { icon: '💬', label: 'Communication', route: '/communication', expanded: false },
    // { icon: '⚙️', label: 'Configuration', route: '/configuration', expanded: false },
    // { icon: '👥', label: 'User Management', route: '/user-management', expanded: false },
    // { icon: '📊', label: 'Analytics', route: '/analytics' },
    // { icon: '📦', label: 'Products', route: '/products' }
  ];

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }

  toggleMenuItem(item: MenuItem) {
    if (item.expanded !== undefined) {
      item.expanded = !item.expanded;
    }
  }
}
