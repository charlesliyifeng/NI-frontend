import { Comment } from "./Comment";
import { User, newUser } from "./User";

export type Question = {
    id: number;
    title: string;
    body: string;
    author: User;
    createdAt: string;
    updatedAt: string;
    votes: number;
    userVote: number;
    answersCount: number;
    accepted: boolean;
    views: number;
    tags: Tag[];
    comments: Comment[];
};

export type Tag = {
    id: string;
    text: string;
};

export function newTag(text = ""): Tag {
    return {
        id: text,
        text: text,
    };
}

export function newQuestion(author = newUser(), title = "", body = "", tags: Tag[] = []): Question {
    const question: Question = {
        id: -1,
        title: title,
        body: body,
        author: author,
        createdAt: "2020-01-01",
        updatedAt: "2020-01-01",
        votes: 0,
        userVote: 0,
        answersCount: 0,
        accepted: false,
        views: 0,
        tags,
        comments: [],
    };

    return question;
}
