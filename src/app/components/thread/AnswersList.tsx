import AnswerItem from "./AnswerItem";
import { Answer } from "../../types/Answer";

import Stack from "@mui/material/Stack";
import React from "react";

interface AnswersListProps {
    answers: Answer[];
    onAnswersChange: (answers: Answer[]) => void;
}

const AnswersList: React.FC<AnswersListProps> = ({ answers, onAnswersChange }) => {
    function handleAnswerUpdate(updatedAnswer: Answer) {
        const updatedAnswers = answers.map((answer) => (answer.id === updatedAnswer.id ? updatedAnswer : answer));
        onAnswersChange(updatedAnswers);
    }

    function handleAnswerDelete(deletedAnswer: Answer) {
        const updatedAnswers = answers.filter((answer) => answer.id !== deletedAnswer.id);
        onAnswersChange(updatedAnswers);
    }

    return (
        <Stack direction={"column"} spacing={3}>
            {answers.map((answer) => (
                <AnswerItem
                    answer={answer}
                    onAnswerChange={handleAnswerUpdate}
                    onAnswerDelete={handleAnswerDelete}
                    key={answer.id}
                />
            ))}
        </Stack>
    );
};

export default AnswersList;
