import api from "./api";
import { Answer } from "../../types/Answer";
import AnswerSerializer from "../serializers/AnswerSerializer";

const serializer = new AnswerSerializer();

// get answers list of a question
export async function getAnswers(questionId: number): Promise<Answer[]> {
    const response = await api.get(`NI-api/question/${questionId}/answers`);
    return serializer.deserializeList(response.data);
}
