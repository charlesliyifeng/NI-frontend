/* eslint @typescript-eslint/no-explicit-any: 0 */
/* eslint @typescript-eslint/no-unused-vars: 0 */

import api from "./api";
import QuestionSerializer from "./serializers/QuestionSerializer";
import AnswerSerializer from "./serializers/AnswerSerializer";
import { Question } from "../../app/types/Question";
import { Answer } from "../../app/types/Answer";
import { createApi } from "@reduxjs/toolkit/query/react";
import type { BaseQueryFn } from "@reduxjs/toolkit/query";
import type { AxiosRequestConfig, AxiosError } from "axios";

const BACKEND_URL = "https://natural-intelligence-natural-intelligence-f5f122e7.koyeb.app";
const questionSerializer = new QuestionSerializer();
const answerSerializer = new AnswerSerializer();

const axiosBaseQuery =
    (
        { baseUrl }: { baseUrl: string } = { baseUrl: "" },
    ): BaseQueryFn<
        {
            url: string;
            method?: AxiosRequestConfig["method"];
            data?: AxiosRequestConfig["data"];
            params?: AxiosRequestConfig["params"];
            headers?: AxiosRequestConfig["headers"];
        },
        unknown,
        unknown
    > =>
    async ({ url, method, data, params, headers }) => {
        try {
            const result = await api({
                url: baseUrl + url,
                method,
                data,
                params,
                headers,
            });
            return { data: result.data };
        } catch (axiosError) {
            const err = axiosError as AxiosError;
            return {
                error: {
                    status: err.response?.status,
                    data: err.response?.data || err.message,
                },
            };
        }
    };

export const apiSlice = createApi({
    reducerPath: "api",
    baseQuery: axiosBaseQuery({ baseUrl: BACKEND_URL }),
    tagTypes: ["Question", "Answer"],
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
        getAnswers: build.query<Answer[], number>({
            query: (questionId) => ({ url: `/NI-api/question/${questionId}/answers` }),
            transformResponse: (response: any[]) => answerSerializer.deserializeList(response),
            providesTags: (result = [], error, arg) => [
                "Answer",
                ...(result.map(({ id }) => ({ type: "Answer", id })) as { type: "Answer"; id: number }[]),
            ],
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
    }),
});

export const {
    useGetQuestionsQuery,
    useGetQuestionQuery,
    useCreateQuestionMutation,
    useUpdateQuestionMutation,
    useDeleteQuestionMutation,
    useGetAnswersQuery,
    useCreateAnswerMutation,
    useUpdateAnswerMutation,
    useDeleteAnswerMutation,
} = apiSlice;
