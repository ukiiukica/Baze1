import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { Library } from '../../models/library';
import { Observable, of } from 'rxjs';
import { LibraryService } from '../../services/library-service';
import { AsyncPipe } from '@angular/common';
import { LibraryCard } from '../library-card/library-card';

@Component({
  selector: 'app-searchbar',
  imports: [MatInputModule, MatButton, AsyncPipe, LibraryCard],
  templateUrl: './searchbar.html',
  styleUrl: './searchbar.css',
})
export class Searchbar {
  libraries$: Observable<Library[]> = of([]);
  constructor(private libraryService: LibraryService){}

  ngOnInit():void{
    this.libraries$ = this.libraryService.getAll();
  }
}
