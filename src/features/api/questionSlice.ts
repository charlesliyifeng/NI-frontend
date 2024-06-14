/* eslint @typescript-eslint/no-explicit-any: 0 */
/* eslint @typescript-eslint/no-unused-vars: 0 */

import QuestionSerializer from "./serializers/QuestionSerializer";
import { apiSlice } from "./apiSlice";
import { Question } from "../../app/types/Question";

const questionSerializer = new QuestionSerializer();

const questionApi = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        getQuestions: build.query<Question[], void>({
            query: () => ({ url: `/NI-api/questions` }),
            transformResponse: (response: any[]) => questionSerializer.deserializeList(response),
            providesTags: (result = [], error, arg) => [
                "Question",
                ...(result.map(({ id }) => ({ type: "Question", id })) as { type: "Question"; id: number }[]),
            ],
        }),
        getQuestion: build.query<Question, number>({
            query: (id) => ({ url: `/NI-api/question/${id}/` }),
            transformResponse: (response) => questionSerializer.deserialize(response),
            providesTags: (result, error, arg) => [{ type: "Question", id: arg }],
        }),
        createQuestion: build.mutation<number, Question>({
            query: (question) => ({
                url: `/NI-api/questions`,
                method: "POST",
                data: questionSerializer.serialize(question),
            }),
            transformResponse: (response: any) => response.id,
            invalidatesTags: ["Question"],
        }),
        updateQuestion: build.mutation<void, Question>({
            query: (question) => ({
                url: `/NI-api/question/${question.id}/`,
                method: "PUT",
                data: questionSerializer.serialize(question),
            }),
            invalidatesTags: (result, error, arg) => [{ type: "Question", id: arg.id }],
        }),
        deleteQuestion: build.mutation<void, number>({
            query: (id) => ({ url: `/NI-api/question/${id}`, method: "DELETE" }),
            invalidatesTags: ["Question"],
        }),
        voteQuestion: build.mutation<void, { id: number; vote: number }>({
            query: ({ id, vote }) => ({
                url: `/NI-api/question/${id}/${vote > 0 ? "like" : "dislike"}`,
                method: "POST",
                data: { vote },
            }),
            invalidatesTags: (result, error, arg) => [{ type: "Question", id: arg.id }],
        }),
    }),
    overrideExisting: false,
});

export const {
    useGetQuestionsQuery,
    useGetQuestionQuery,
    useCreateQuestionMutation,
    useUpdateQuestionMutation,
    useDeleteQuestionMutation,
    useVoteQuestionMutation,
} = questionApi;
