import { Component, Input, Output, EventEmitter, OnChanges, OnDestroy, SimpleChanges, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Project, ProjectImage } from '../../../../Services/data.service';

@Component({
  selector: 'app-project-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project-modal.component.html',
  styleUrl: './project-modal.component.css'
})
export class ProjectModalComponent implements OnChanges, OnDestroy {
  @Input() project: Project | null = null;
  @Output() close = new EventEmitter<void>();

  galleryIndex: number | null = null;

  ngOnChanges(changes: SimpleChanges): void {
    if ('project' in changes) {
      document.body.style.overflow = this.project ? 'hidden' : '';
      this.galleryIndex = null;
    }
  }

  ngOnDestroy(): void {
    document.body.style.overflow = '';
  }

  get images(): ProjectImage[] {
    if (!this.project) return [];
    if (this.project.images?.length) return this.project.images;
    return this.project.image ? [{ src: this.project.image, caption: '' }] : [];
  }

  get currentImage(): ProjectImage | null {
    return this.galleryIndex === null ? null : this.images[this.galleryIndex] ?? null;
  }

  openGallery(index = 0): void {
    this.galleryIndex = index;
  }

  closeGallery(): void {
    this.galleryIndex = null;
  }

  nextImage(): void {
    if (this.galleryIndex === null) return;
    this.galleryIndex = (this.galleryIndex + 1) % this.images.length;
  }

  prevImage(): void {
    if (this.galleryIndex === null) return;
    this.galleryIndex = (this.galleryIndex - 1 + this.images.length) % this.images.length;
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (!this.project) return;
    if (event.key === 'Escape') {
      this.galleryIndex !== null ? this.closeGallery() : this.closeModal();
    } else if (this.galleryIndex !== null && event.key === 'ArrowRight') {
      this.nextImage();
    } else if (this.galleryIndex !== null && event.key === 'ArrowLeft') {
      this.prevImage();
    }
  }

  closeModal(): void {
    this.close.emit();
  }

  openLink(url: string): void {
    if (url) {
      window.open(url, '_blank');
    }
  }
}
