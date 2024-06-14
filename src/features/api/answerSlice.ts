/* eslint @typescript-eslint/no-explicit-any: 0 */
/* eslint @typescript-eslint/no-unused-vars: 0 */

import AnswerSerializer from "./serializers/AnswerSerializer";
import { apiSlice } from "./apiSlice";
import { Answer } from "../../app/types/Answer";

const answerSerializer = new AnswerSerializer();

const answerApi = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        getAnswers: build.query<Answer[], number>({
            query: (questionId) => ({ url: `/NI-api/question/${questionId}/answers` }),
            transformResponse: (response: any[]) => answerSerializer.deserializeList(response),
            providesTags: (result = [], error, arg) => [
                "Answer",
                ...(result.map(({ id }) => ({ type: "Answer", id })) as { type: "Answer"; id: number }[]),
            ],
        }),
        getAnswer: build.query<Answer, number>({
            query: (id) => ({ url: `/NI-api/answer/${id}/` }),
            transformResponse: (response) => answerSerializer.deserialize(response),
            providesTags: (result, error, arg) => [{ type: "Answer", id: arg }],
        }),
        createAnswer: build.mutation<number, Answer>({
            query: (answer) => ({
                url: `/NI-api/question/${answer.questionId}/answers`,
                method: "POST",
                data: answerSerializer.serialize(answer),
            }),
            transformResponse: (response: any) => response.id,
            invalidatesTags: ["Answer"],
        }),
        updateAnswer: build.mutation<void, Answer>({
            query: (answer) => ({
                url: `/NI-api/answer/${answer.id}/`,
                method: "PUT",
                data: answerSerializer.serialize(answer),
            }),
            invalidatesTags: (result, error, arg) => [{ type: "Answer", id: arg.id }],
        }),
        deleteAnswer: build.mutation<void, number>({
            query: (id) => ({ url: `/NI-api/answer/${id}`, method: "DELETE" }),
            invalidatesTags: ["Answer"],
        }),
        voteAnswer: build.mutation<void, { id: number; vote: number }>({
            query: ({ id, vote }) => ({
                url: `/NI-api/answer/${id}/${vote > 0 ? "like" : "dislike"}`,
                method: "POST",
                data: { vote },
            }),
            invalidatesTags: (result, error, arg) => [{ type: "Answer", id: arg.id }],
        }),
    }),
    overrideExisting: false,
});

export const {
    useGetAnswersQuery,
    useGetAnswerQuery,
    useCreateAnswerMutation,
    useUpdateAnswerMutation,
    useDeleteAnswerMutation,
    useVoteAnswerMutation,
} = answerApi;
