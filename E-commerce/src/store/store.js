import { configureStore } from "@reduxjs/toolkit";
import { dummyDataApi } from "../apis/dummyDataApi";

export const store = configureStore({
    reducer:{
        [dummyDataApi.reducerPath] : dummyDataApi.reducer
    },
    middleware:(getDefaultMiddleware)=>
        getDefaultMiddleware().concat(dummyDataApi.middleware)
})