import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-top-toolbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6 flex flex-wrap items-center justify-between gap-4 sticky top-4 z-50">
      
      <div class="flex items-center gap-3">
        <label class="flex items-center cursor-pointer space-x-2">
          <input type="checkbox" 
                 class="w-5 h-5 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
                 [checked]="allSelected"
                 (change)="onSelectAllChange($event)"/>
          <span class="text-sm font-semibold text-gray-700">Select All</span>
        </label>
        <span class="text-sm text-gray-400 bg-gray-50 px-3 py-1 rounded-full border border-gray-100">
           {{selectedCount}} / {{totalCount}} Selected
        </span>
      </div>

      <div class="flex items-center gap-3">
         <button (click)="onDownloadSelected()"
                 [disabled]="selectedCount === 0 || isDownloading"
                 class="px-4 py-2 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-sm font-semibold transition-colors flex items-center gap-2">
           
           <!-- Spinner -->
           <svg *ngIf="isDownloading" class="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
           </svg>
           <svg *ngIf="!isDownloading" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-4 h-4">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
           </svg>

           {{ isDownloading ? 'Zipping...' : 'Download Selected' }}
         </button>
      </div>
    </div>
  `
})
export class TopToolbarComponent {
  @Input() totalCount = 0;
  @Input() selectedCount = 0;
  @Input() isDownloading = false;
  
  @Output() selectAll = new EventEmitter<boolean>();
  @Output() downloadSelected = new EventEmitter<void>();

  get allSelected(): boolean {
    return this.totalCount > 0 && this.selectedCount === this.totalCount;
  }

  onSelectAllChange(event: any) {
    this.selectAll.emit(event.target.checked);
  }

  onDownloadSelected() {
    this.downloadSelected.emit();
  }
}
