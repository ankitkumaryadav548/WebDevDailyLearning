import {configureStore, createSlice} from '@reduxjs/toolkit'
import ConterSlice from './ConterSlice'
const configureStore = createSlice ({
    name:"counter" , 
    initialState:{count:0},
    reducers:{
        increment:(state)=>{
            state.count++
        },
        decrement:(state)=>{
            state.count-- ; 
        }
    }
})

export const {increment , decrement} = CounterSlice.actions 
export const store = configureStore({
    reducers:{
        counter:CounterSlice.reducer

    },
})