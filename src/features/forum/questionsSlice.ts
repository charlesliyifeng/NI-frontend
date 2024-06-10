import { Question } from "../../app/types/Question";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface QuestionsState {
    value: Question[];
}

const initialState: QuestionsState = {
    value: undefined as unknown as Question[],
};

export const questionsSlice = createSlice({
    name: "questions",
    initialState,
    reducers: {
        set: (state, action: PayloadAction<Question[]>) => {
            state.value = action.payload;
        },
        add: (state, action: PayloadAction<Question>) => {
            state.value.push(action.payload);
        },
        update: (state, action: PayloadAction<Question>) => {
            const index = state.value.findIndex((question) => question.id === action.payload.id);
            state.value[index] = action.payload;
        },
        remove: (state, action: PayloadAction<number>) => {
            state.value = state.value.filter((question) => question.id !== action.payload);
        },
    },
});

// Action creators are generated for each case reducer function
export const { set, add, update, remove } = questionsSlice.actions;

export default questionsSlice.reducer;
