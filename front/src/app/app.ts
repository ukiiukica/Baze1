import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Searchbar } from './components/searchbar/searchbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Searchbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('front');
}
