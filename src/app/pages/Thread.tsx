import { Question } from "../types/Question";
import { Answer, newAnswer } from "../types/Answer";
import QuestionDetails from "../components/thread/QuestionDetails";
import YourAnswer from "../components/thread/YourAnswer";
import AnswersList from "../components/thread/AnswersList";
import { getIdParam } from "../../common/util/helper";
import { getQuestion } from "../lib/api/question";
import { createAnswer, getAnswers } from "../lib/api/answer";
import UserContext from "../contexts/UserContext";
import { useAppDispatch, useAppSelector } from "../hooks";
import { set as setAnswersAction } from "../../features/thread/answersSlice";
import { set as setQuestionAction } from "../../features/thread/questionSlice";

import React, { useEffect, useContext } from "react";
import { Box, Container, Grid, Toolbar } from "@mui/material";

const Thread: React.FC = () => {
    /*
        Structure: 
        - QuestionDetails
        - YourAnswer
        - AnswersList (including AI answer)
    */

    const id = getIdParam();
    const question = useAppSelector((state) => state.question.value);
    const answers = useAppSelector((state) => state.answers.value);
    const dispatch = useAppDispatch();
    const setQuestion = (question: Question) => dispatch(setQuestionAction(question));
    const setAnswers = (answers: Answer[]) => dispatch(setAnswersAction(answers));

    // get current user from context
    const { user } = useContext(UserContext);

    useEffect(() => {
        const fetchAnswers = async () => {
            try {
                const q = await getQuestion(id);
                setQuestion(q);
                const ans = await getAnswers(q.id);
                setAnswers(ans);
            } catch (error) {
                // Handle error
            }
        };

        fetchAnswers();
    }, []);

    function handleAnswerSubmit(body: string) {
        const ans = newAnswer(user, question!.id, body);

        // Submit answer through api
        createAnswer(ans).then((response) => {
            if (response) {
                // Update answers list
                getAnswers(question!.id).then((response) => {
                    setAnswers(response);
                });
            } else {
                // Handle error
            }
        });
    }

    // TODO: Add loading spinner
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
                        <QuestionDetails question={question} onQuestionChange={setQuestion} />
                    </Grid>

                    {/* Your answer */}
                    <Grid item xs={12}>
                        <YourAnswer onAnswerSubmit={handleAnswerSubmit} />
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
