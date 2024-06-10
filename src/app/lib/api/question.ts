import api from "./api";
import { Question } from "../../types/Question";
import QuestionSerializer from "../serializers/QuestionSerializer";

const serializer = new QuestionSerializer();

// get questions list
export async function getQuestions(): Promise<Question[]> {
    const response = await api.get("NI-api/questions");
    return serializer.deserializeList(response.data);
}

// get question by id
export async function getQuestion(id: number): Promise<Question> {
    const response = await api.get(`NI-api/question/${id}/`);
    return serializer.deserialize(response.data);
}

// create a question
export async function createQuestion(question: Question): Promise<number> {
    const response = await api.post("NI-api/questions", serializer.serialize(question));

    // return the id of the created question
    return response.data.id;
}

// update a question
export async function updateQuestion(question: Question): Promise<boolean> {
    const response = await api.put(`NI-api/question/${question.id}/`, serializer.serialize(question));
    return response.status === 200;
}

// delete a question
export async function deleteQuestion(questionId: number): Promise<boolean> {
    const response = await api.delete(`NI-api/question/${questionId}`);
    return response.status === 204;
}
