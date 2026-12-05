import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
    name : "search",
    initialState : {
        query : '',
        activeTab : 'photos',
        results : [],
        loading : false,
        error : null
    },
    reducers : {
        setQuery(state,action){
            state.query = action.payload
        },
        setactiveTab(state,action){
            state.activeTab = action.payload
        },
        setresults(state,action){
            state.results = action.payload
            state.loading = false
        },
        setloading(state,action){
            state.loading = action.payload
            state.error = null
        },
        seterror(state,action){
            state.error = action.payload
            state.loading =false
        },
        clearResults(state){
            state.results = []
        }
    }
})

export const {setQuery,setactiveTab,setresults,setloading,seterror} = searchSlice.actions

export default searchSlice.reducer