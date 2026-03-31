import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExtractedImage } from '../../models/image.model';

@Component({
  selector: 'app-image-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="relative group rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 bg-white border border-gray-100 h-64 flex items-center justify-center">
      <!-- Media Rendering -->
      <ng-container *ngIf="!hasError; else errorTemplate">
        <video *ngIf="isVideo(image.url)" 
               [src]="image.url" 
               class="object-contain w-full h-full bg-black group-hover:scale-105 transition-transform duration-500" 
               controls
               preload="metadata"
               (error)="onImageError()">
        </video>
        <img *ngIf="!isVideo(image.url)"
             [src]="image.url" 
             class="object-contain w-full h-full transform group-hover:scale-105 transition-transform duration-500 bg-gray-50" 
             loading="lazy"
             (error)="onImageError()"/>
      </ng-container>
      
      <!-- Error Template -->
      <ng-template #errorTemplate>
        <div class="flex flex-col items-center justify-center text-gray-400">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-10 h-10 mb-2 opacity-50">
             <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span class="text-xs">Failed to load</span>
        </div>
      </ng-template>

      <!-- Selection Overlay -->
      <!-- <div 
  class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
  [class.opacity-100]="image.selected"
  [class.bg-black/20]="image.selected">
</div> -->

      <!-- Top Right Checkbox -->
      <button class="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-white/90 shadow text-gray-700 hover:text-indigo-600 transition-colors pointer-events-auto"
              (click)="toggleSelection()">
        <svg *ngIf="image.selected" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-6 h-6 text-indigo-600">
          <path fill-rule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clip-rule="evenodd" />
        </svg>
        <svg *ngIf="!image.selected" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </button>

      <!-- Bottom Actions -->
      <div class="absolute bottom-0 inset-x-0 p-3 flex justify-between items-center transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 pointer-events-auto bg-gradient-to-t from-black/80 to-transparent">
         <span class="text-xs text-white truncate w-32" [title]="image.url">{{getFilename(image.url)}}</span>
         <button (click)="onDownload()" class="bg-indigo-600 hover:bg-indigo-500 text-white rounded-md p-1.5 shadow-sm transition-colors" title="Download Image">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
               <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
         </button>
      </div>
    </div>
  `
})
export class ImageCardComponent {
  @Input() image!: ExtractedImage;
  @Output() download = new EventEmitter<ExtractedImage>();

  hasError = false;

  toggleSelection() {
    this.image.selected = !this.image.selected;
  }

  onDownload() {
    this.download.emit(this.image);
  }

  onImageError() {
    this.hasError = true;
  }

  getFilename(url: string): string {
    try {
      const parts = new URL(url).pathname.split('/');
      return parts[parts.length - 1] || 'media';
    } catch {
      return 'media';
    }
  }

  isVideo(url: string): boolean {
    if (!url) return false;
    const lowerUrl = url.toLowerCase();
    return lowerUrl.endsWith('.mp4') || lowerUrl.endsWith('.webm') || lowerUrl.endsWith('.ogg') || lowerUrl.includes('data:video');
  }
}
