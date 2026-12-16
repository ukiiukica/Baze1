import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { Library } from '../../models/library';
import { Observable, of } from 'rxjs';
import { LibraryService } from '../../services/library-service';
import { MatCheckbox } from '@angular/material/checkbox';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { LibraryColumn } from '../library-column/library-column';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-searchbar',
  imports: [MatInputModule, MatButton, MatCheckbox, ReactiveFormsModule, LibraryColumn, AsyncPipe],
  templateUrl: './searchbar.html',
  styleUrl: './searchbar.css',
})
export class Searchbar {
  
  constructor(private libraryService: LibraryService){}
  
  searchForm: FormGroup = new FormGroup({
    query: new FormControl('', {nonNullable: true}),
    github: new FormControl(true, {nonNullable: true}),
    npm: new FormControl(true, {nonNullable: true})
  });

  libraries$: Observable<Library[]> = of([]);

  onSearch() {
    const { query, github, npm} = this.searchForm.getRawValue();
    if(!query.trim() || (!github && !npm)){
      return;
    }
    
    this.libraries$ = this.libraryService.getAll();
  }
  
  ngOnInit():void{
  }
}
