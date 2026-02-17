import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { DashboardHeaderComponent } from '../dashboard-header/dashboard-header.component';
import { DashboardNavComponent, NavItem } from '../dashboard-nav/dashboard-nav.component';
import { DashboardFooterComponent } from '../../../components/dashboard-footer/dashboard-footer.component';
import { HamburgerMenuComponent, MenuItem } from '../hamburger-menu/hamburger-menu.component';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [CommonModule, DashboardHeaderComponent, DashboardNavComponent, DashboardFooterComponent, HamburgerMenuComponent],
  templateUrl: './dashboard-layout.component.html',
  styleUrl: './dashboard-layout.component.css'
})
export class DashboardLayoutComponent {
  @Input() dashboardTitle: string = 'Dashboard';
  @Input() showNav: boolean = true;
  @Input() navItems: NavItem[] = [];
  @Input() activeNavTab: string = '';
  @Input() menuItems: MenuItem[] = [];
  @Output() navTabChange = new EventEmitter<string>();
  
  isMenuOpen = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onNavTabChange(tabId: string): void {
    this.navTabChange.emit(tabId);
  }

  onMenuToggle(isOpen: boolean): void {
    this.isMenuOpen = isOpen;
  }

  onMenuClick(item: MenuItem): void {
    if (item.id === 'logout') {
      this.logout();
    } else if (item.id === 'dashboard') {
      // Navigate based on user role
      const user = this.authService.user();
      if (user?.role === 'teacher') {
        this.router.navigate(['/teacher']);
      } else if (user?.role === 'student') {
        this.router.navigate(['/student']);
      } else if (user?.role === 'admin') {
        this.router.navigate(['/admin']);
      }
    } else if (item.id === 'settings') {
      this.router.navigate(['/settings']);
    } else if (item.id === 'create-course' || item.id === 'my-courses' || item.id === 'enrollment-requests') {
      // Navigate to teacher dashboard with specific section
      this.router.navigate(['/teacher'], { fragment: item.id });
    } else {
      // Handle other navigation
      this.router.navigate([`/${item.id}`]);
    }
  }

  async logout(): Promise<void> {
    await this.authService.logout();
  }

  get user() {
    return this.authService.user();
  }
}
