import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import {provideStoreDevtools} from '@ngrx/store-devtools'
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { combineReducers, provideState, provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { LibrariesEffects } from './ngrx/library.effects';
import { npmPackageReducer } from './ngrx/npm-packages/npm-packages.reducer';
import { githubReducer } from './ngrx/github-repos/github-repos.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideStore(),
    provideState('npmPackages', npmPackageReducer),
    provideState('githubRepos', githubReducer),
    provideEffects([LibrariesEffects]),
    provideStoreDevtools({
      maxAge: 25,
      logOnly: false
    })
  ]
};
