/* eslint @typescript-eslint/no-explicit-any: 0 */

import Serializer from "./Serializer";
import ChatMessageSerializer from "./ChatMessageSerializer";
import { Conversation } from "../../../app/types/Conversation";

const chatMessageSerializer = new ChatMessageSerializer();

class ConversationSerializer extends Serializer<Conversation> {
    public serialize(conversation: Partial<Conversation>) {
        return {
            title: conversation.title,
        };
    }

    public deserialize(data: any): Conversation {
        return {
            id: data.id,
            title: data.title,
            messages: data.messages.map(chatMessageSerializer.deserialize),
        };
    }
}

export default ConversationSerializer;
