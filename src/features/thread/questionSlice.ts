import { Question } from "../../app/types/Question";
import { createSlice } from "@reduxjs/toolkit";

interface QuestionState {
    value: Question;
}

const initialState: QuestionState = {
    value: undefined as unknown as Question,
};

export const questionSlice = createSlice({
    name: "question",
    initialState,
    reducers: {
        set: (state, action) => {
            state.value = action.payload;
        },
    },
});

// Action creators are generated for each case reducer function
export const { set } = questionSlice.actions;

export default questionSlice.reducer;
