/* eslint @typescript-eslint/no-explicit-any: 0 */

import Serializer from "./Serializer";
import { ChatMessage } from "../../../app/types/ChatMessage";

class ChatMessageSerializer extends Serializer<ChatMessage> {
    public serialize(message: Partial<ChatMessage>) {
        return {
            user_response: message.userResponse,
            ai_response: message.aiResponse,
        };
    }

    public deserialize(data: any): ChatMessage {
        return {
            id: data.id,
            conversationID: data.conversation,
            userResponse: data.user_response,
            aiResponse: data.ai_response,
            createdAt: new Date(data.timestamp).toLocaleString(),
        };
    }
}

export default ChatMessageSerializer;
