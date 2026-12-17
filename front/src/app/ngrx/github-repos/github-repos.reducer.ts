import { createEntityAdapter, EntityState } from "@ngrx/entity";
import { GithubRepository } from "../../models/github-repo";
import { createReducer, on } from "@ngrx/store";
import { GithubReposApiActions } from "../library.actions";


export const githubAdapter = createEntityAdapter<GithubRepository>({
    selectId: item => item.id
})

export const initialState: EntityState<GithubRepository> =
  githubAdapter.getInitialState();

export const githubReducer = createReducer(
    initialState,

    on(GithubReposApiActions.searchSuccess, (state, {repos}) => 
        githubAdapter.setAll(repos, state)
    )
)