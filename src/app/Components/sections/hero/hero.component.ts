import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService, PersonalInfo } from '../../../Services/data.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent implements OnInit {
  personalInfo: PersonalInfo | null = null;
  isLoading: boolean = true;
  error: string | null = null;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.isLoading = true;
    this.dataService.getAboutData().subscribe({
      next: (about) => {
        this.personalInfo = about.personal;
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'No se pudo cargar la información personal.';
        this.isLoading = false;
        console.error('Error loading hero data:', err);
      }
    });
  }

  loadPersonalInfo(): void {
    this.loadData();
  }

  getInitials(name: string | undefined): string {
    if (!name) return '';
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }
}
