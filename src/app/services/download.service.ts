import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import * as JSZip from 'jszip';

@Injectable({
  providedIn: 'root'
})
export class DownloadService {
  private apiUrl = 'https://mediagrab-backend-0lrb.onrender.com/api';

  constructor(private http: HttpClient) { }

  downloadSingleImage(url: string, filename: string) {
    // Attempt frontend download
    fetch(url)
      .then(res => res.blob())
      .then(blob => {
        const urlObj = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = urlObj;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(urlObj);
        document.body.removeChild(a);
      })
      .catch(err => {
        console.error('Direct download failed (CORS likely). Try opening in new tab.', err);
        window.open(url, '_blank');
      });
  }

  downloadZipBackend(imageUrls: string[]): Promise<void> {
    return new Promise((resolve, reject) => {
      this.http.post(`${this.apiUrl}/download-zip`, { images: imageUrls }, { responseType: 'blob' })
        .subscribe({
          next: (blob) => {
            const urlObj = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = urlObj;
            a.download = 'extracted_images.zip';
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(urlObj);
            document.body.removeChild(a);
            resolve();
          },
          error: (err) => {
            console.error('Failed to download zip from backend', err);
            reject(err);
          }
        });
    });
  }
}
