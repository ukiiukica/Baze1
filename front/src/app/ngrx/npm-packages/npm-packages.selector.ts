import { createFeatureSelector } from '@ngrx/store';
import { EntityState } from '@ngrx/entity';
import { NpmPackage } from '../../models/npm-package';
import { npmAdapter } from '../npm-packages/npm-packages.reducer';

export const selectNpmPackagesState =
  createFeatureSelector<EntityState<NpmPackage>>('npmPackages');

export const {
  selectAll: selectAllNpmPackages
} = npmAdapter.getSelectors(selectNpmPackagesState);

