/* eslint @typescript-eslint/no-explicit-any: 0 */
/* eslint @typescript-eslint/no-unused-vars: 0 */

import { apiSlice } from "./apiSlice";
import { User } from "../../app/types/User";
import { Tokens } from "../../common/util/TokenManager";

export interface SigninData {
    email: string;
    password: string;
}

export interface SignupData {
    email: string;
    username: string;
    password: string;
}

const userApi = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        getCurrentUser: build.query<User, void>({
            query: () => ({ url: `/auth/users/me/` }),
        }),
        createUser: build.mutation<User, SignupData>({
            query: (data) => ({ url: `/auth/users/`, method: "POST", data }),
        }),
        deleteUser: build.mutation<void, void>({
            query: () => ({ url: `/auth/users/me/`, method: "DELETE" }),
        }),
        getTokens: build.query<Tokens, SigninData>({
            query: (data) => ({ url: `/auth/jwt/create/`, method: "POST", data }),
        }),
    }),
    overrideExisting: false,
});

export const { useGetCurrentUserQuery, useCreateUserMutation, useDeleteUserMutation, useGetTokensQuery } = userApi;
