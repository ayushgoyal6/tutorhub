import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-dashboard-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-header.component.html',
  styleUrl: './dashboard-header.component.css'
})
export class DashboardHeaderComponent {
  @Input() dashboardTitle: string = 'Dashboard';
  @Input() showProfileEdit: boolean = false;
  @Output() profileEdit = new EventEmitter<void>();

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  async logout(): Promise<void> {
    await this.authService.logoutWithConfirmation();
  }

  onProfileEdit(): void {
    this.profileEdit.emit();
  }

  get user() {
    return this.authService.user();
  }
}
