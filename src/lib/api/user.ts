import api from "./api";
import { User } from "../../types/User";
import { Tokens, TokenManager } from "../helpers/TokenManager";

interface SigninData {
    email: string;
    password: string;
}

interface SignupData {
    email: string;
    username: string;
    password: string;
}

/*
interface UpdateUserData {
    id: number;
    username?: string;
    email?: string;
    description?: string;
    education?: string;
    gender?: string;
    age?: number;
    hobby?: string;
}*/

// Get current user
export async function getCurrentUser(): Promise<User> {
    const response = await api.get("auth/users/me/");
    return response.data;
}

// Sign up a new user
export async function createUser(data: SignupData): Promise<User> {
    const response = await api.post("auth/users/", data);
    return response.data;
}

// Sign in a user
export async function signinUser(data: SigninData, remember = false): Promise<User> {
    const tokens = await getTokens(data);
    TokenManager.setToken(tokens, remember);
    return getCurrentUser();
}

/*
// Update user's information
export async function updateUser(data: UpdateUserData): Promise<User> {
    //assuming backend api end point available in such formats?
    const response = await api.put(`/users/${data.id}`, data);
    return response.data;
}

//check user email
export async function checkEmailExists(email: string): Promise<boolean> {
    try {
        //assuming backend endpoint availabe
        const response = await api.get(`auth/check-email/${email}`);
        return response.data.exists;
    } catch (error) {
        throw new Error("Failed to check this email.");
    }
}
*/

// Get new tokens
async function getTokens(data: SigninData): Promise<Tokens> {
    const response = await api.post("auth/jwt/create/", data);
    return response.data;
}

// Sign out current user
export function signoutUser() {
    TokenManager.clearToken();
}

// delete current user
export async function deleteUser(): Promise<void> {
    await api.delete("auth/users/me/");
    TokenManager.clearToken();
}
