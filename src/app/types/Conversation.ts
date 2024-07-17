import { ChatMessage } from "./ChatMessage";

export type Conversation = {
    id: number;
    title: string;
    messages: ChatMessage[];
};

export function newConversation(title: string): Conversation {
    return {
        id: -1,
        title: title,
        messages: [],
    };
}
