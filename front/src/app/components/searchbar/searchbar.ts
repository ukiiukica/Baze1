import { Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { Library } from '../../models/library';
import { Observable, of } from 'rxjs';
import { LibraryService } from '../../services/library-service';
import { MatCheckbox } from '@angular/material/checkbox';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { LibraryColumn } from '../library-column/library-column';
import { AsyncPipe } from '@angular/common';
import { Store } from '@ngrx/store';
import { SearchActions } from '../../ngrx/library.actions';
import { selectAllNpmPackages } from '../../ngrx/npm-packages/npm-packages.selector';
import { selectAllGithubRepos } from '../../ngrx/github-repos/github-repos.selector';

@Component({
  selector: 'app-searchbar',
  imports: [MatInputModule, MatButton, MatCheckbox, ReactiveFormsModule, LibraryColumn, AsyncPipe],
  templateUrl: './searchbar.html',
  styleUrl: './searchbar.css',
})
export class Searchbar {
  private store = inject(Store);

  searchForm: FormGroup = new FormGroup({
    query: new FormControl('', {nonNullable: true}),
    github: new FormControl(true, {nonNullable: true}),
    npm: new FormControl(true, {nonNullable: true})
  });

  onSearch() {
    const { query, github, npm} = this.searchForm.getRawValue();
    if(!query.trim() || (!github && !npm)){
      return;
    }

    if (github && npm) {
      this.store.dispatch(
        SearchActions.searchLibraries({ query })
      );
    }
    else if (npm) {
      this.store.dispatch(
        SearchActions.searchNpmPackages({ query })
      );
    }
    else if (github) {
      this.store.dispatch(
        SearchActions.searchGithubRepos({ query })
      );
    }
    
  }
  
  
  npmPackages$ = this.store.select(selectAllNpmPackages);
  githubRepos$ = this.store.select(selectAllGithubRepos);
  
}
