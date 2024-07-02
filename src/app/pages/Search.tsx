import SearchOverview from "../components/forum/SearchOverview";
import useQueryParams from "../../common/hooks/useQueryParams.hook";
import QuestionsList from "../components/forum/QuestionsList";
import { useGetQuestionsQuery } from "../../features/api/questionSlice";

import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import React from "react";

const Search: React.FC = () => {
    /*
        Structure: 
        - SearchOverview (sort, filter)
        - QuestionsList
        - Pagination
    */

    const { queryParams, setQueryParams } = useQueryParams();
    const { data: questions, isLoading, isSuccess, isFetching } = useGetQuestionsQuery(queryParams);

    if (isLoading || isFetching) {
        // TODO: Add loading spinner
        return <div>Loading...</div>;
    } else if (!isSuccess) {
        return <div>Error</div>;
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
                        <SearchOverview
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

export default Search;
