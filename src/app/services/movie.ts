import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Movie {
  private apiKey = '32c7a542d8ddf1f79f0fd53a504756d3';
  private baseUrl = 'https://api.themoviedb.org/3';
  private imageUrl = 'https://image.tmdb.org/t/p/w1280';

  constructor(private http: HttpClient) {}

  // GET POPULAR MOVIES
  getPopularMovies(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/movie/popular?api_key=${this.apiKey}`);
  }

  // SEARCH MOVIES
  searchMovies(query: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/search/movie?api_key=${this.apiKey}&query=${query}`);
  }

  // IMAGE URL
  getImage(path: string): string {
    return `${this.imageUrl}${path}`;
  }
}
