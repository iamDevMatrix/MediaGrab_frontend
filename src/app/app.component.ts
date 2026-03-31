import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { ImageService } from './services/image.service';
import { DownloadService } from './services/download.service';
import { ExtractedImage } from './models/image.model';
import { ImageCardComponent } from './components/image-card/image-card.component';
import { TopToolbarComponent } from './components/top-toolbar/top-toolbar.component';
import { Subject } from 'rxjs';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, ImageCardComponent, TopToolbarComponent],
  providers: [ImageService, DownloadService],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  urlToExtract = '';
  images: ExtractedImage[] = [];
  isLoading = false;
  isDownloadingZip = false;
  errorMessage = '';

  constructor(
    private imageService: ImageService,
    private downloadService: DownloadService
  ) {}

  get selectedImagesCount(): number {
    return this.images.filter(img => img.selected).length;
  }

  onSubmit() {
    if (!this.urlToExtract || !this.isValidUrl(this.urlToExtract)) {
      this.errorMessage = 'Please enter a valid URL.';
      return;
    }
    
    this.errorMessage = '';
    this.isLoading = true;
    this.images = [];

    this.imageService.extractImages(this.urlToExtract)
      .pipe(finalize(() => this.isLoading = false))
      .subscribe({
        next: (images) => {
          this.images = images;
        },
        error: (err) => {
          this.errorMessage = err.error?.message || err.error?.error || 'Failed to extract images. Perhaps the website blocks scraping or is invalid.';
          console.error(err);
        }
      });
  }

  isValidUrl(string: string) {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  }

  handleSelectAll(selected: boolean) {
    this.images.forEach(img => img.selected = selected);
  }

  handleDownloadSelected() {
    const selectedUrls = this.images.filter(img => img.selected).map(img => img.url);
    if (selectedUrls.length === 0) return;

    this.isDownloadingZip = true;
    this.downloadService.downloadZipBackend(selectedUrls)
      .then(() => {
        // Success
      })
      .catch((err) => {
        this.errorMessage = 'Error generating or downloading the ZIP file.';
      })
      .finally(() => {
        this.isDownloadingZip = false;
      });
  }

  handleDownloadSingle(image: ExtractedImage) {
    let filename = 'image';
    try {
      const parts = new URL(image.url).pathname.split('/');
      filename = parts[parts.length - 1] || 'image';
    } catch {}
    this.downloadService.downloadSingleImage(image.url, filename);
  }
}
