/* eslint @typescript-eslint/no-explicit-any: 0 */
/* eslint @typescript-eslint/no-unused-vars: 0 */

import api from "./api";
import { apiSlice } from "./apiSlice";
import store from "../../app/store";
import { User } from "../../app/types/User";
import { Tokens, TokenManager } from "../../common/utils/TokenManager";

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
    }),
    overrideExisting: false,
});

export const { useGetCurrentUserQuery, useCreateUserMutation, useDeleteUserMutation } = userApi;

// signin / signout
export async function signinUser(data: SigninData, remember = false): Promise<User> {
    store.dispatch(apiSlice.util.resetApiState());
    const tokens = await getTokens(data);
    TokenManager.setToken(tokens, remember);
    return getCurrentUser();
}

export function signoutUser() {
    TokenManager.clearToken();
    store.dispatch(apiSlice.util.resetApiState());
}

async function getTokens(data: SigninData): Promise<Tokens> {
    const response = await api.post("/auth/jwt/create/", data);
    return response.data;
}

export async function getCurrentUser(): Promise<User> {
    const response = await api.get("/auth/users/me/");
    return response.data;
}
