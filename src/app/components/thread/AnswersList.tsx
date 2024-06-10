import AnswerItem from "./AnswerItem";
import { Answer } from "../../types/Answer";

import Stack from "@mui/material/Stack";
import React from "react";

interface AnswersListProps {
    answers: Answer[];
}

const AnswersList: React.FC<AnswersListProps> = ({ answers }) => {
    return (
        <Stack direction={"column"} spacing={3}>
            {answers.map((answer) => (
                <AnswerItem answer={answer} key={answer.id} />
            ))}
        </Stack>
    );
};

export default AnswersList;
