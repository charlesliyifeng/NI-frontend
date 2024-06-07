import { Question } from "../../types/Question";

import React from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

interface QuestionFormProps {
    question: Question;
    onQuestionChange: (question: Question) => void;
    onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
    onCancel: () => void;
}

const QuestionForm: React.FC<QuestionFormProps> = ({ question, onQuestionChange, onSubmit, onCancel }) => {
    const error = question.title === "" || question.body === "";

    function onTitleChange(title: string) {
        onQuestionChange({ ...question, title });
    }

    function onBodyChange(body: string) {
        onQuestionChange({ ...question, body });
    }

    return (
        <Box
            component="form"
            noValidate
            autoComplete="off"
            onSubmit={onSubmit}
            onReset={onCancel}
            sx={{ display: "grid" }}
        >
            <TextField
                id="question-title"
                name="question-title"
                label="Question Title"
                error={error}
                helperText={error ? "Title cannot be empty" : ""}
                value={question.title}
                onChange={(event) => onTitleChange(event.target.value)}
                fullWidth
                margin="normal"
                sx={{
                    ".MuiInputBase-input": { fontSize: "large" },
                }}
            />
            {/* TODO: edit Tags */}
            <TextField
                id="question-body"
                name="question-body"
                label="Question Body"
                multiline
                error={error}
                helperText={error ? "Body cannot be empty" : ""}
                value={question.body}
                onChange={(event) => onBodyChange(event.target.value)}
                fullWidth
                margin="normal"
                sx={{
                    ".MuiInputBase-input": { fontSize: "large" },
                }}
            />
            <Stack direction="row" spacing={2}>
                <Button type="reset">Cancel</Button>
                <Button type="submit">Post</Button>
            </Stack>
        </Box>
    );
};

export default QuestionForm;
