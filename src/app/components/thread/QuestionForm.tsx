import { Question, Tag } from "../../types/Question";
import TagInput from "../Tag/TagsInput";
import React, { useState } from "react";
import { Box, Stack, TextField, Button } from "@mui/material";

interface QuestionFormProps {
    question: Question;
    onQuestionChange: (question: Question) => void;
    onSubmit: () => void;
    onCancel: () => void;
}

const QuestionForm: React.FC<QuestionFormProps> = ({ question, onQuestionChange, onSubmit, onCancel }) => {
    const [titleError, setTitleError] = useState<boolean>(false);
    const [bodyError, setBodyError] = useState<boolean>(false);

    function onTitleChange(title: string) {
        onQuestionChange({ ...question, title });
        setTitleError(false);
    }

    function onBodyChange(body: string) {
        onQuestionChange({ ...question, body });
        setBodyError(false);
    }

    function onTagsChange(tags: Tag[]) {
        onQuestionChange({ ...question, tags });
    }

    function handleFormSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (!question.title) {
            setTitleError(true);
        }
        if (!question.body) {
            setBodyError(true);
        }
        if (titleError || bodyError) {
            return;
        }
        onSubmit();
    }

    return (
        <Box
            component="form"
            noValidate
            autoComplete="off"
            onSubmit={handleFormSubmit}
            onReset={onCancel}
            sx={{ display: "grid" }}
        >
            <TextField
                id="question-title"
                name="question-title"
                label="Question Title"
                error={titleError}
                helperText={titleError ? "Title cannot be empty" : ""}
                value={question.title}
                onChange={(event) => onTitleChange(event.target.value)}
                fullWidth
                margin="normal"
                sx={{
                    ".MuiInputBase-input": { fontSize: "large" },
                }}
            />
            <TextField
                id="question-body"
                name="question-body"
                label="Question Body"
                multiline
                error={bodyError}
                helperText={bodyError ? "Body cannot be empty" : ""}
                value={question.body}
                onChange={(event) => onBodyChange(event.target.value)}
                fullWidth
                margin="normal"
                minRows={5}
                sx={{
                    ".MuiInputBase-input": { fontSize: "large" },
                }}
            />
            <TagInput tags={question.tags} onTagsChange={onTagsChange} />
            <Stack direction="row" spacing={2} mt={2}>
                <Button type="reset">Cancel</Button>
                <Button type="submit">Post</Button>
            </Stack>
        </Box>
    );
};

export default QuestionForm;
