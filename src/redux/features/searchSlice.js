import { createSlice } from "@reduxjs/toolkit";
import { Result } from "postcss";
import { act } from "react";

const searchSlice = createSlice({
    name: "search",
    initialState: {
        query : '' , 
        activeTab : 'photos' , 
        results : [] , 
        loading : false , 
        error : false , 
    },
    reducers: {
        setSearch: (state, action) => {
            state.value = action.payload;
        },
    },
}); 