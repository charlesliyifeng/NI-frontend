import React from "react";
import { Box, Typography } from "@mui/material";
import { useLocation } from "react-router-dom";

const Solution: React.FC = () => {
    const location = useLocation();
    const { enteredText } = location.state ? (location.state as { enteredText: string }) : { enteredText: "" };

    return (
        <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            height="100vh"
            padding={2}
        >
            <Typography variant="h4" marginBottom={3} sx={{ fontFamily: "Roboto, sans-serif", color: "black" }}>
                Solution Page
            </Typography>
            <Typography variant="h6" marginBottom={3} sx={{ fontFamily: "Roboto, sans-serif", color: "black" }}>
                You asked: {enteredText || "No question provided"}
            </Typography>
            <Typography variant="body1" sx={{ fontFamily: "Roboto, sans-serif", color: "gray" }}>
                你可以说中文吗？
            </Typography>
        </Box>
    );
};

export default Solution;
