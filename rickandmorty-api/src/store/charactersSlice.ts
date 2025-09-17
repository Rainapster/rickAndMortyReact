import { createSlice } from "@reduxjs/toolkit";
import {character} from "../models/characters.model"

interface initialStateProps{
    storeCharacter : character[]
}

const initialState: initialStateProps = {
  storeCharacter: [],
};

export const characterSlice = createSlice({
    name : "characters",
    initialState,
    reducers: {
        setCharacters: (state, { payload }: { payload: character[] }) => {
            state.storeCharacter = payload;
        },
        // addCharacter: (state, {payload}: {payload : })=>{

        // }
    }
})