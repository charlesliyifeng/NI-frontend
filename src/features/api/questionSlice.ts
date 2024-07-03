/* eslint @typescript-eslint/no-explicit-any: 0 */
/* eslint @typescript-eslint/no-unused-vars: 0 */

import QuestionSerializer from "./serializers/QuestionSerializer";
import { apiSlice } from "./apiSlice";
import { Question } from "../../app/types/Question";

const questionSerializer = new QuestionSerializer();

interface QuestionsQueryParams {
    q?: string;
    sort?: string;
    filter?: string;
}

const questionApi = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        getQuestions: build.query<Question[], QuestionsQueryParams>({
            query: (arg) => {
                const params = {
                    search: arg.q,
                    sort: arg.sort,
                    filter: arg.filter,
                };
                return { url: `/NI-api/questions`, params: params };
            },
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
        voteQuestion: build.mutation<void, { question: Question; vote: number }>({
            query: ({ question, vote }) => ({
                url: `/NI-api/question/${question.id}/${vote > 0 ? "like" : "dislike"}`,
                method: "POST",
            }),
            async onQueryStarted({ question, vote }, { dispatch, queryFulfilled }) {
                const patchResult = dispatch(
                    questionApi.util.updateQueryData("getQuestion", question.id, (q) => {
                        q.votes -= q.userVote;
                        if (vote === q.userVote) {
                            q.userVote = 0;
                        } else {
                            q.votes += vote;
                            q.userVote = vote;
                        }
                    }),
                );
                try {
                    await queryFulfilled;
                } catch {
                    patchResult.undo();
                }
            },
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
