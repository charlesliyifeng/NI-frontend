import questionsReducer from "../features/forum/questionsSlice";
import questionReducer from "../features/thread/questionSlice";
import answersReducer from "../features/thread/answersSlice";
import { configureStore } from "@reduxjs/toolkit";

const store = configureStore({
    reducer: {
        questions: questionsReducer,
        question: questionReducer,
        answers: answersReducer,
    },
});

export default store;

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
