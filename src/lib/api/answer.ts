import api from "./api";
import { Answer } from "../../types/Answer";
import AnswerSerializer from "../serializers/AnswerSerializer";

const serializer = new AnswerSerializer();

// get answers list of a question
export async function getAnswers(questionId: number): Promise<Answer[]> {
    const response = await api.get(`NI-api/question/${questionId}/answers`);
    return serializer.deserializeList(response.data);
}

// create an answer
export async function createAnswer(answer: Answer): Promise<boolean> {
    const response = await api.post(`NI-api/question/${answer.questionId}/answers`, serializer.serialize(answer));
    return response.status === 201;
}

// update an answer
export async function updateAnswer(answer: Answer): Promise<boolean> {
    const response = await api.put(`NI-api/answer/${answer.id}/`, serializer.serialize(answer));
    return response.status === 200;
}

// delete an answer
export async function deleteAnswer(answerId: number): Promise<boolean> {
    const response = await api.delete(`NI-api/answer/${answerId}`);
    return response.status === 204;
}
