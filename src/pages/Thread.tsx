import { testQuestions, testAnswers } from "./testData";
import QuestionDetails from "../components/thread/QuestionDetails";
import YourAnswer from "../components/thread/YourAnswer";
import AnswersList from "../components/thread/AnswersList";

import React from "react";
import { Box, Container, Grid, Toolbar } from "@mui/material";

const Thread: React.FC = () => {
    /*
        Structure: 
        - QuestionDetails
        - YourAnswer
        - AnswersList (including AI answer)
    */

    const question = testQuestions[0];
    const answers = testAnswers;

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
