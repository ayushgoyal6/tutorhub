import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../../services/theme.service';

@Component({
  selector: 'app-confirmation-dialog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './confirmation-dialog.component.html',
  styleUrl: './confirmation-dialog.component.css'
})
export class ConfirmationDialogComponent {
  @Input() isVisible: boolean = false;
  @Input() title: string = 'Confirm Action';
  @Input() message: string = 'Are you sure you want to proceed?';
  @Input() confirmText: string = 'Confirm';
  @Input() cancelText: string = 'Cancel';
  @Input() type: 'info' | 'warning' | 'danger' = 'info';

  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  constructor(private themeService: ThemeService) {}

  onConfirm(): void {
    this.confirm.emit();
  }

  onCancel(): void {
    this.cancel.emit();
  }

  close(): void {
    this.isVisible = false;
  }

  get iconClass(): string {
    const bodyTheme = document.body.getAttribute('data-theme');
    const isDark = bodyTheme === 'dark' || this.themeService.isDarkMode();
    switch (this.type) {
      case 'warning':
        return isDark ? 'text-yellow-400' : 'text-yellow-500';
      case 'danger':
        return isDark ? 'text-red-400' : 'text-red-500';
      default:
        return isDark ? 'text-blue-400' : 'text-blue-500';
    }
  }

  get buttonClass(): string {
    const bodyTheme = document.body.getAttribute('data-theme');
    const isDark = bodyTheme === 'dark' || this.themeService.isDarkMode();
    const baseColors = this.type === 'danger' 
      ? (isDark ? 'bg-red-600 hover:bg-red-700' : 'bg-red-500 hover:bg-red-600')
      : this.type === 'warning'
      ? (isDark ? 'bg-yellow-600 hover:bg-yellow-700' : 'bg-yellow-500 hover:bg-yellow-600')
      : (isDark ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600');
    
    const focusRing = isDark ? 'focus:ring-offset-gray-800' : '';
    return `${baseColors} text-white rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${focusRing}`;
  }

  get dialogBgColor(): string {
    const bodyTheme = document.body.getAttribute('data-theme');
    const isDark = bodyTheme === 'dark' || this.themeService.isDarkMode();
    return isDark ? '#1f2937' : '#ffffff';
  }

  get dialogTextColor(): string {
    const bodyTheme = document.body.getAttribute('data-theme');
    const isDark = bodyTheme === 'dark' || this.themeService.isDarkMode();
    return isDark ? '#f9fafb' : '#111827';
  }

  get titleColor(): string {
    const bodyTheme = document.body.getAttribute('data-theme');
    const isDark = bodyTheme === 'dark' || this.themeService.isDarkMode();
    return isDark ? '#ffffff' : '#111827';
  }

  get messageColor(): string {
    const bodyTheme = document.body.getAttribute('data-theme');
    const isDark = bodyTheme === 'dark' || this.themeService.isDarkMode();
    return isDark ? '#d1d5db' : '#4b5563';
  }

  get cancelButtonClass(): string {
    const bodyTheme = document.body.getAttribute('data-theme');
    const isDark = bodyTheme === 'dark' || this.themeService.isDarkMode();
    return isDark 
      ? 'px-4 py-2 text-gray-300 bg-gray-700 hover:bg-gray-600 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 focus:ring-offset-gray-800'
      : 'px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2';
  }
}
