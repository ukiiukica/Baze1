import { createFeatureSelector } from '@ngrx/store';
import { EntityState } from '@ngrx/entity';
import { GithubRepository } from '../../models/github-repo';
import { githubAdapter } from '../github-repos/github-repos.reducer';

export const selectGithubReposState =
  createFeatureSelector<EntityState<GithubRepository>>('githubRepos');

export const {
  selectAll: selectAllGithubRepos
} = githubAdapter.getSelectors(selectGithubReposState);