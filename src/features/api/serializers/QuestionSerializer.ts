/* eslint @typescript-eslint/no-explicit-any: 0 */

import Serializer from "./Serializer";
import { Question } from "../../../app/types/Question";
import { newUser } from "../../../app/types/User";

class QuestionSerializer extends Serializer<Question> {
    public serialize(question: Question) {
        return {
            title: question.title,
            body: question.body,
        };
    }

    public deserialize(data: any): Question {
        return {
            id: data.id,
            title: data.title,
            body: data.body,
            author: newUser(data.user.id, data.user.username),
            createdAt: new Date(data.timestamp).toLocaleString(),
            updatedAt: new Date(data.updated).toLocaleString(),
            votes: data.votes,
            userVote: data.current_user_vote,
            answersCount: data.answers_count,
            accepted: data.accepted_answer,
            views: data.views,
            tags: [],
            comments: [],
        };
    }
}

export default QuestionSerializer;
