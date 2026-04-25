import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Movie } from '../../services/movie';

@Component({
  selector: 'app-movie',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './movie.html',
  styleUrls: ['./movie.css'],
})
export class MovieComponent implements OnInit {
  movies: any[] = [];
  searchText: string = '';

  constructor(private movieService: Movie) {}

  ngOnInit(): void {
    this.loadPopularMovies();
  }

  loadPopularMovies() {
    this.movieService.getPopularMovies().subscribe({
      next: (res) => {
        console.log('DATA:', res); // 👈 check console
        this.movies = res.results;
      },
      error: (err) => {
        console.error('ERROR:', err);
      },
    });
  }

  searchMovies() {
    const query = this.searchText.trim();

    if (query) {
      this.movieService.searchMovies(query).subscribe({
        next: (res) => {
          this.movies = res.results;
          this.searchText = '';
        },
        error: (err) => {
          console.error(err);
        },
      });
    } else {
      // If empty → reload popular movies
      this.loadPopularMovies();
    }
  }

  getImage(path: string) {
    return `https://image.tmdb.org/t/p/w1280${path}`;
  }
}
