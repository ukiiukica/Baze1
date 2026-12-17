import {createActionGroup, props} from '@ngrx/store'
import { NpmPackage } from '../models/npm-package';
import { GithubRepository } from '../models/github-repo';

export const SearchActions = createActionGroup({
  source: 'Search',
  events: {
    'Search Libraries': props<{ query: string }>(),
    'Search Npm Packages': props<{ query: string }>(),
    'Search Github Repos': props<{ query: string }>(),
  }
});

export const NpmPackagesApiActions = createActionGroup({
  source: 'Npm Packages API',
  events: {
    'Search Success': props<{ packages: NpmPackage[] }>(),
    'Search Failure': props<{ error: string }>(),
  }
});

export const GithubReposApiActions = createActionGroup({
  source: 'Github Repos API',
  events: {
    'Search Success': props<{ repos: GithubRepository[] }>(),
    'Search Failure': props<{ error: string }>(),
  }
});