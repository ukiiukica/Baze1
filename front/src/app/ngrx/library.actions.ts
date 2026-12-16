import {createAction, createActionGroup, props} from '@ngrx/store'
import { Library } from '../models/library'

export const SearchActions = createActionGroup({
    source: "Search",
    events: {
        'Search Libraries': props<{query: string}>(),
    }
})

export const LibrariesApiActions = createActionGroup({
    source: 'Libraries API',
    events:{
        'Search Success': props<{libraries: Library[]}>(),
        'Search Failure': props<{error: string}>()
    }
})