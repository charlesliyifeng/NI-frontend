/* eslint @typescript-eslint/no-explicit-any: 0 */
/* eslint @typescript-eslint/no-unused-vars: 0 */

import ConversationSerializer from "./serializers/ConversationSerializer";
import { apiSlice } from "./apiSlice";
import { Conversation } from "../../app/types/Conversation";

const conversationSerializer = new ConversationSerializer();

const conversationApi = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        getConversations: build.query<Conversation[], void>({
            query: () => ({ url: `/NI-api/conversations` }),
            transformResponse: (response: any) => response.map(conversationSerializer.deserialize),
            providesTags: ["Conversation"],
        }),
        getConversation: build.query<Conversation, number>({
            query: (id) => ({ url: `/NI-api/conversation/${id}/` }),
            transformResponse: (response) => conversationSerializer.deserialize(response),
            providesTags: (result, error, arg) => [{ type: "Conversation", id: arg }],
        }),
        createConversation: build.mutation<number, Conversation>({
            query: (conversation) => ({
                url: `/NI-api/conversations`,
                method: "POST",
                data: conversationSerializer.serialize(conversation),
            }),
            transformResponse: (response: any) => response.id,
            invalidatesTags: ["Conversation"],
        }),
        updateConversation: build.mutation<void, Conversation>({
            query: (conversation) => ({
                url: `/NI-api/conversation/${conversation.id}/`,
                method: "PATCH",
                data: conversationSerializer.serialize(conversation),
            }),
            invalidatesTags: ["Conversation"],
            async onQueryStarted(arg, { dispatch, queryFulfilled }) {
                const patchResult = dispatch(
                    conversationApi.util.updateQueryData("getConversations", undefined, (draft) => {
                        const index = draft.findIndex((c) => c.id === arg.id);
                        if (index !== -1) {
                            draft[index] = { ...draft[index], ...arg };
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
        deleteConversation: build.mutation<void, number>({
            query: (id) => ({ url: `/NI-api/conversation/${id}/`, method: "DELETE" }),
            invalidatesTags: ["Conversation"],
        }),
    }),
    overrideExisting: false,
});

export const {
    useGetConversationsQuery,
    useGetConversationQuery,
    useCreateConversationMutation,
    useUpdateConversationMutation,
    useDeleteConversationMutation,
} = conversationApi;
