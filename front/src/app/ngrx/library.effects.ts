
import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { switchMap, map, catchError, from, of } from 'rxjs';

import { SearchActions, NpmPackagesApiActions, GithubReposApiActions } from './library.actions';
import { LibraryService } from '../services/library-service';
import { isGithubRepository, isNpmPackage } from '../models/library-guards';

@Injectable()
export class LibrariesEffects {
  private actions$ = inject(Actions);
  private libraryService = inject(LibraryService);

  // Pretraga oba izvora
  searchLibraries$ = createEffect(() =>
    this.actions$.pipe(
      ofType(SearchActions.searchLibraries),
      switchMap(() =>
        this.libraryService.getAll().pipe(
          switchMap(libraries => {
            const packages = libraries.filter(isNpmPackage);

            const repos = libraries.filter(isGithubRepository);

            return from([
              NpmPackagesApiActions.searchSuccess({ packages }),
              GithubReposApiActions.searchSuccess({ repos })
            ]);
          }),
          catchError(error =>
            from([
              NpmPackagesApiActions.searchFailure({
                error: error.message
              }),
              GithubReposApiActions.searchFailure({
                error: error.message
              })
            ])
          )
        )
      )
    )
  );

  // Pretraga samo npm paketa
  searchNpmPackages$ = createEffect(() =>
    this.actions$.pipe(
      ofType(SearchActions.searchNpmPackages),
      switchMap(() =>
        this.libraryService.getAll().pipe(
          map(libraries =>
            NpmPackagesApiActions.searchSuccess({
              packages: libraries.filter(isNpmPackage)
            })
          ),
          catchError(error =>
            of(NpmPackagesApiActions.searchFailure({
              error: error.message
            }))
          )
        )
      )
    )
  );

  // Pretraga samo GitHub repozitorijuma
  searchGithubRepos$ = createEffect(() =>
    this.actions$.pipe(
      ofType(SearchActions.searchGithubRepos),
      switchMap(() =>
        this.libraryService.getAll().pipe(
          map(libraries =>
            GithubReposApiActions.searchSuccess({
              repos: libraries.filter(isGithubRepository)
            })
          ),
          catchError(error =>
            of(GithubReposApiActions.searchFailure({
              error: error.message
            }))
          )
        )
      )
    )
  );
}
