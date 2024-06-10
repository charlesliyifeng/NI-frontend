import { Question } from "../types/Question";
import ForumOverview from "../components/forum/ForumOverview";
import useQueryParams from "../../common/hooks/useQueryParams.hook";
import QuestionsList from "../components/forum/QuestionsList";
import { getQuestions } from "../lib/api/question";
import { useAppDispatch, useAppSelector } from "../hooks";
import { set as setQuestionAction } from "../../features/forum/questionsSlice";

import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import React, { useEffect } from "react";

const Forum: React.FC = () => {
    /*
        Structure: 
        - ForumOverview (sort, filter)
        - QuestionsList
        - Pagination
    */

    const { queryParams, setQueryParams } = useQueryParams();
    const questions = useAppSelector((state) => state.questions.value);
    const dispatch = useAppDispatch();
    const setQuestions = (questions: Question[]) => dispatch(setQuestionAction(questions));

    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                const data = await getQuestions();
                setQuestions(data);
            } catch (error) {
                // Handle error
            }
        };

        fetchQuestions();
    }, []);

    // TODO: Add loading spinner
    if (questions === undefined) {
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
                    {/* Forum Overview */}
                    <Grid item xs={12}>
                        <ForumOverview
                            queryParams={queryParams}
                            setQueryParams={setQueryParams}
                            questionsCount={questions.length}
                        />
                    </Grid>

                    {/* Questions List */}
                    <Grid item xs={12}>
                        <QuestionsList questions={questions} />
                    </Grid>

                    {/* Pagination */}
                    <Grid item xs={12}>
                        {/* Pagination */}
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default Forum;
