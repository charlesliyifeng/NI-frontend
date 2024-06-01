// NOTE: This file is for testing purposes only. It contains a list of test questions that can be used to test the frontend.

import { Question, newQuestion } from "../types/Question";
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
