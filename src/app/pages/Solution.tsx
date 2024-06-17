import React, { useState, useEffect, useRef } from "react";
import { Box, Typography, Paper, Divider, TextField, IconButton, Button } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import SendIcon from "@mui/icons-material/Send";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

const Solution: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { enteredText } = location.state as { enteredText: string };

    const [conversation, setConversation] = useState([
        {
            question: enteredText,
            answer: "I like your question but I'm not answering you. To find out why, ask me again below.",
        },
    ]);
    const [currentQuestion, setCurrentQuestion] = useState("");
    const lastElementRef = useRef<HTMLDivElement | null>(null);

    const handleSendQuestion = () => {
        if (currentQuestion.trim() === "") return;

        //call api to generate solutions
        const newAnswer = "Good question, but I'm not smart enough to answer you yet";

        setConversation([...conversation, { question: currentQuestion, answer: newAnswer }]);
        setCurrentQuestion("");
    };

    const handleAskInForum = () => {
        navigate("/question/new", { state: { enteredText: conversation[0].question } });
    };

    useEffect(() => {
        if (lastElementRef.current) {
            lastElementRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [conversation]);

    return (
        <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            minHeight="100vh"
            padding={1}
            sx={{ bgcolor: "#83AF9B" }}
        >
            <IconButton onClick={() => navigate(-1)} sx={{ position: "absolute", top: 20, left: 20 }}>
                <ArrowBackIcon />
            </IconButton>
            <Paper
                elevation={10}
                sx={{
                    padding: 4,
                    maxWidth: "900px",
                    width: "100%",
                    borderRadius: 4,
                    marginBottom: 4,
                    overflowY: "auto",
                    maxHeight: "75vh",
                    boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
                    background: "#ffffff",
                }}
            >
                <Typography
                    variant="h5"
                    marginBottom={2}
                    align="center"
                    sx={{
                        textShadow: `
                        1px 1px 1px rgba(0, 0, 0, 0.1),
                        2px 2px 2px rgba(0, 0, 0, 0.2),
                        3px 3px 3px rgba(0, 0, 0, 0.1)`,
                        color: "green",
                        fontStyle: "italic",
                        fontFamily: "Georgia",
                    }}
                >
                    Solutions generated from Natural Intelligence
                </Typography>
                <Divider sx={{ marginBottom: 2 }} />
                {conversation.map((conv, index) => (
                    <Box
                        key={index}
                        sx={{ marginBottom: 2 }}
                        ref={index === conversation.length - 1 ? lastElementRef : null}
                    >
                        <Typography
                            variant="h6"
                            sx={{ fontFamily: "Roboto, sans-serif", color: "#00796b", fontWeight: "bold" }}
                        >
                            {index === 0 ? "You asked:" : `Add-on question ${index}`}
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{ fontFamily: "Roboto, sans-serif", color: "#222", marginBottom: 1 }}
                        >
                            {conv.question}
                        </Typography>
                        <Divider sx={{ marginBottom: 1 }} />
                        <Typography
                            variant="h6"
                            sx={{ fontFamily: "Roboto, sans-serif", color: "#00796b", fontWeight: "bold" }}
                        >
                            Answer:
                        </Typography>
                        <Typography variant="body1" sx={{ fontFamily: "Roboto, sans-serif", color: "#666" }}>
                            {conv.answer}
                        </Typography>
                        {index < conversation.length - 1 && <Divider sx={{ marginY: 5 }} />}
                    </Box>
                ))}
                <Button
                    variant="contained"
                    color="secondary"
                    onClick={handleAskInForum}
                    sx={{ marginTop: 2, alignSelf: "center" }}
                >
                    Ask in Forum
                </Button>
            </Paper>
            <Paper
                elevation={10}
                sx={{
                    display: "flex",
                    alignItems: "center",
                    padding: 2,
                    maxWidth: "800px",
                    width: "100%",
                    borderRadius: 4,
                    position: "fixed",
                    bottom: 20,
                    bgcolor: "#ffffff",
                    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                }}
            >
                <TextField
                    fullWidth
                    variant="outlined"
                    placeholder="Ask another question..."
                    value={currentQuestion}
                    onChange={(e) => setCurrentQuestion(e.target.value)}
                    onKeyPress={(e) => {
                        if (e.key === "Enter" && currentQuestion.trim() !== "") {
                            handleSendQuestion();
                        }
                    }}
                    sx={{ marginRight: 2 }}
                />
                <IconButton color="primary" onClick={handleSendQuestion} disabled={currentQuestion.trim() === ""}>
                    <SendIcon />
                </IconButton>
            </Paper>
        </Box>
    );
};

export default Solution;
