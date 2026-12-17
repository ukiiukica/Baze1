import { createReducer } from "@ngrx/store";
import { GithubRepository } from "../models/github-repo";
import { NpmPackage } from "../models/npm-package";
import {createEntityAdapter, EntityState}from '@ngrx/entity';

//state
export interface LibrariesState{
    npmPackages: EntityState<NpmPackage>;
    githubRepos: EntityState<GithubRepository>;
}
