import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface TeacherProfileData {
  qualification: string;
  experience_years: number | null;
  bio: string;
  specializations: string;
  hourly_rate: number | null;
}

@Component({
  selector: 'app-teacher-profile-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './teacher-profile-form.component.html',
  styleUrl: './teacher-profile-form.component.css'
})
export class TeacherProfileFormComponent implements OnInit {
  @Input() initialData: TeacherProfileData = {
    qualification: '',
    experience_years: null,
    bio: '',
    specializations: '',
    hourly_rate: null
  };
  @Input() isLoading: boolean = false;
  @Input() submitButtonText: string = 'Save Profile';
  @Input() cancelButtonText: string = 'Cancel';
  @Output() submit = new EventEmitter<TeacherProfileData>();
  @Output() cancel = new EventEmitter<void>();

  // Form fields
  qualification: string = '';
  experience_years: number | null = null;
  bio: string = '';
  specializations: string = '';
  hourly_rate: number | null = null;
  
  validationErrors: string[] = [];

  ngOnInit() {
    // Initialize form with existing data
    this.qualification = this.initialData.qualification || '';
    this.experience_years = this.initialData.experience_years;
    this.bio = this.initialData.bio || '';
    this.specializations = this.initialData.specializations || '';
    this.hourly_rate = this.initialData.hourly_rate;
  }

  validateForm(): boolean {
    this.validationErrors = [];
    
    // Qualification validation
    if (!this.qualification.trim()) {
      this.validationErrors.push('Qualification is required');
    } else if (this.qualification.trim().length < 2) {
      this.validationErrors.push('Qualification must be at least 2 characters');
    } else if (this.qualification.trim().length > 255) {
      this.validationErrors.push('Qualification must not exceed 255 characters');
    }
    
    // Experience validation
    if (this.experience_years !== null && this.experience_years !== undefined) {
      if (this.experience_years < 0) {
        this.validationErrors.push('Experience years cannot be negative');
      } else if (this.experience_years > 70) {
        this.validationErrors.push('Experience years cannot exceed 70');
      }
    }
    
    // Bio validation
    if (!this.bio.trim()) {
      this.validationErrors.push('Bio is required');
    } else if (this.bio.trim().length < 10) {
      this.validationErrors.push('Bio must be at least 10 characters');
    } else if (this.bio.trim().length > 1000) {
      this.validationErrors.push('Bio must not exceed 1000 characters');
    }
    
    // Specializations validation
    if (!this.specializations.trim()) {
      this.validationErrors.push('Specializations are required');
    } else if (this.specializations.trim().length < 3) {
      this.validationErrors.push('Specializations must be at least 3 characters');
    } else if (this.specializations.trim().length > 500) {
      this.validationErrors.push('Specializations must not exceed 500 characters');
    }
    
    // Hourly rate validation
    if (this.hourly_rate !== null && this.hourly_rate !== undefined) {
      if (this.hourly_rate < 0) {
        this.validationErrors.push('Hourly rate cannot be negative');
      } else if (this.hourly_rate > 10000) {
        this.validationErrors.push('Hourly rate cannot exceed ₹10,000');
      }
    }
    
    return this.validationErrors.length === 0;
  }

  onSubmit(): void {
    if (this.validateForm()) {
      const profileData: TeacherProfileData = {
        qualification: this.qualification.trim(),
        experience_years: this.experience_years,
        bio: this.bio.trim(),
        specializations: this.specializations.trim(),
        hourly_rate: this.hourly_rate
      };
      this.submit.emit(profileData);
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }

  // Clear validation errors when user types
  onQualificationInput(): void {
    this.validationErrors = this.validationErrors.filter(error => 
      !error.includes('Qualification')
    );
  }

  onExperienceInput(): void {
    this.validationErrors = this.validationErrors.filter(error => 
      !error.includes('Experience')
    );
  }

  onBioInput(): void {
    this.validationErrors = this.validationErrors.filter(error => 
      !error.includes('Bio')
    );
  }

  onSpecializationsInput(): void {
    this.validationErrors = this.validationErrors.filter(error => 
      !error.includes('Specializations')
    );
  }

  onHourlyRateInput(): void {
    this.validationErrors = this.validationErrors.filter(error => 
      !error.includes('Hourly rate')
    );
  }

  // Helper methods for character counting
  getBioCharCount(): number {
    return this.bio.length;
  }

  getQualificationCharCount(): number {
    return this.qualification.length;
  }

  getSpecializationsCharCount(): number {
    return this.specializations.length;
  }
}
