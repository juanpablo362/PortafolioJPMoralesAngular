import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService, Project } from '../../../Services/data.service';
import { ProjectModalComponent } from './project-modal/project-modal.component';
import { ScrollRevealDirective } from '../../../Directives/scroll-reveal.directive';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, ProjectModalComponent, ScrollRevealDirective],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent implements OnInit {
  projects: Project[] = [];
  isLoading: boolean = true;
  error: string | null = null;
  selectedProject: Project | null = null;

  constructor(private dataService: DataService) {}

  revealDelay(index: number): number {
    return Math.min(index, 4) * 40;
  }

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.isLoading = true;
    this.error = null;
    this.dataService.getProjects().subscribe({
      next: (projects) => {
        this.projects = projects;
        this.isLoading = false;
      },
      error: (error) => {
        this.error = 'Error al cargar los proyectos';
        this.isLoading = false;
        console.error('Error loading projects:', error);
      }
    });
  }

  openProjectModal(project: Project): void {
    this.selectedProject = project;
  }

  closeProjectModal(): void {
    this.selectedProject = null;
  }

  openLink(url: string, event?: Event): void {
    event?.stopPropagation();
    if (url) {
      window.open(url, '_blank');
    }
  }
}
