// NOTE: This file is for testing purposes only. It contains a list of test questions and answers that can be used to test the frontend.

import { Question, newQuestion } from "../types/Question";
import { Answer, newAnswer } from "../types/Answer";
import { newUser } from "../types/User";
import { newTag } from "../types/Tag";

export const testQuestions: Question[] = [
    newQuestion(
        newUser(1, "Bob"),
        "How do I use React?",
        "I'm new to React and I'm not sure how to use it. Can someone help me?",
        [newTag("react"), newTag("javascript"), newTag("frontend")],
    ),
    newQuestion(
        newUser(2, "Alice"),
        "How do I use TypeScript?",
        "I'm new to TypeScript and I'm not sure how to use it. Can someone help me?",
        [newTag("typescript"), newTag("javascript"), newTag("frontend")],
    ),
    newQuestion(
        newUser(3, "Charlie"),
        "How do I use Next.js?",
        "I'm new to Next.js and I'm not sure how to use it. Can someone help me?",
        [newTag("next.js")],
    ),
    newQuestion(
        newUser(4, "David"),
        "How do I use Node.js?",
        "I'm new to Node.js and I'm not sure how to use it. Can someone help me?",
        [newTag("node.js"), newTag("javascript"), newTag("backend")],
    ),
];

export const testAnswers: Answer[] = [
    newAnswer(
        newUser(1, "Bob"),
        1,
        "You can use React by following the official documentation. It's very helpful and easy to understand.",
    ),
    newAnswer(
        newUser(2, "Alice"),
        1,
        "I recommend using Create React App to get started with React. It sets up your development environment for you.",
    ),
    newAnswer(
        newUser(3, "Charlie"),
        2,
        "TypeScript is a superset of JavaScript that adds static typing to the language. It helps catch errors early in development.",
    ),
    newAnswer(
        newUser(4, "David"),
        2,
        "You can use TypeScript with React by installing the typescript package and configuring your tsconfig.json file.",
    ),
    newAnswer(
        newUser(5, "Eve"),
        3,
        "Next.js is a framework built on top of React that adds features like server-side rendering and static site generation.",
    ),
];
