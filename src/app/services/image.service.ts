import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ExtractedImage } from '../models/image.model';

@Injectable({
  providedIn: 'root'
})
export class ImageService {
  private apiUrl = 'https://mediagrab-backend-0lrb.onrender.com/api'; // In production, provide via environment

  constructor(private http: HttpClient) { }

  extractImages(url: string): Observable<ExtractedImage[]> {
    return this.http.get<{images: string[]}>(`${this.apiUrl}/extract-images?url=${encodeURIComponent(url)}`)
      .pipe(
        map(response => {
          return response.images.map(imgUrl => ({
            url: imgUrl,
            selected: true // By default all are selected
          }));
        })
      );
  }
}
