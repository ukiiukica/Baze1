import { createEntityAdapter, EntityState } from "@ngrx/entity";
import { NpmPackage } from "../../models/npm-package";
import { createReducer, on, State } from "@ngrx/store";
import { NpmPackagesApiActions } from "../library.actions";

//adapteri
export const npmAdapter = createEntityAdapter<NpmPackage>({
    selectId: item => item.id
});

//reducer
export const initialState: EntityState<NpmPackage> = npmAdapter.getInitialState();

export const npmPackageReducer = createReducer(
    initialState,

    on(NpmPackagesApiActions.searchSuccess, (state, {packages}) => 
        npmAdapter.setAll(packages,state)
    )
)