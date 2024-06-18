import { Question, newQuestion } from "../types/Question";
import QuestionForm from "../components/thread/QuestionForm";
import UserContext from "../contexts/UserContext";
import { useCreateQuestionMutation } from "../../features/api/questionSlice";

import React, { useState, useContext, useEffect } from "react";
import { Box, Container, Toolbar, Card, CardContent, Typography } from "@mui/material";
import { useNavigate, Navigate, useLocation } from "react-router-dom";

const AskQuestion: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user } = useContext(UserContext);
    const [question, setQuestion] = useState<Question>(newQuestion(user));
    const [createQuestion, { isLoading: loadingCreateQuestion }] = useCreateQuestionMutation();
    const { enteredText } = location.state as { enteredText: string };

    useEffect(() => {
        setQuestion((prevQuestion) => ({
            ...prevQuestion,
            body: enteredText,
        }));
    }, [enteredText]);

    async function handleQuestionSubmit() {
        // Submit question through api
        if (!loadingCreateQuestion) {
            try {
                const id = await createQuestion(question).unwrap();
                navigate(`/question/${id}`);
            } catch (error) {
                console.log(error);
            }
        }
    }

    function handleQuestionCancel() {
        navigate("/forum");
    }

    if (user.id === -1) {
        return <Navigate to="/signin" />;
    }

    return (
        <Box
            component="main"
            sx={{
                backgroundColor: (theme) =>
                    theme.palette.mode === "light" ? theme.palette.grey[100] : theme.palette.grey[900],
                flexGrow: 1,
                height: "100vh",
                overflow: "auto",
            }}
        >
            <Toolbar />
            <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
                <Card sx={{ display: "grid" }}>
                    <CardContent>
                        <Typography variant="h4" m={2}>
                            Ask a question
                        </Typography>
                        <Box m={2}>
                            <QuestionForm
                                question={question}
                                onQuestionChange={setQuestion}
                                onSubmit={handleQuestionSubmit}
                                onCancel={handleQuestionCancel}
                            />
                        </Box>
                    </CardContent>
                </Card>
            </Container>
        </Box>
    );
};

export default AskQuestion;
