import { Answer } from "../../app/types/Answer";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AnswersState {
    value: Answer[];
}

const initialState: AnswersState = {
    value: undefined as unknown as Answer[],
};

export const answersSlice = createSlice({
    name: "answers",
    initialState,
    reducers: {
        set: (state, action: PayloadAction<Answer[]>) => {
            state.value = action.payload;
        },
        add: (state, action: PayloadAction<Answer>) => {
            state.value.push(action.payload);
        },
        update: (state, action: PayloadAction<Answer>) => {
            const index = state.value.findIndex((answer) => answer.id === action.payload.id);
            state.value[index] = action.payload;
        },
        remove: (state, action: PayloadAction<number>) => {
            state.value = state.value.filter((answer) => answer.id !== action.payload);
        },
    },
});

// Action creators are generated for each case reducer function
export const { set, add, update, remove } = answersSlice.actions;

export default answersSlice.reducer;
