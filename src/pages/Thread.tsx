import { testQuestions, testAnswers } from "./testData";
import { Question } from "../types/Question";
import { Answer } from "../types/Answer";
import QuestionDetails from "../components/thread/QuestionDetails";
import YourAnswer from "../components/thread/YourAnswer";
import AnswersList from "../components/thread/AnswersList";
import { getIdParam } from "../lib/helpers/helper";
import { getQuestion } from "../lib/api/question";
import { getAnswers } from "../lib/api/answer";

import React, { useEffect, useState } from "react";
import { Box, Container, Grid, Toolbar } from "@mui/material";

const Thread: React.FC = () => {
    /*
        Structure: 
        - QuestionDetails
        - YourAnswer
        - AnswersList (including AI answer)
    */

    const id = getIdParam();
    const [question, setQuestion] = useState<Question>(testQuestions[0]);
    const [answers, setAnswers] = useState<Answer[]>(testAnswers);

    useEffect(() => {
        const fetchAnswers = async () => {
            try {
                const q = await getQuestion(id);
                setQuestion(q);
                const response = await getAnswers(q.id);
                setAnswers(response);
            } catch (error) {
                // Handle error
            }
        };

        fetchAnswers();
    }, []);

    if (question === undefined || answers === undefined) {
        return <div></div>;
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
                <Grid container spacing={3}>
                    {/* Question details */}
                    <Grid item xs={12}>
                        <QuestionDetails question={question} />
                    </Grid>

                    {/* Your answer */}
                    <Grid item xs={12}>
                        <YourAnswer />
                    </Grid>

                    {/* Answers List */}
                    <Grid item xs={12}>
                        <AnswersList answers={answers} />
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default Thread;
