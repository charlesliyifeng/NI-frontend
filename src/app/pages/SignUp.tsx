import { useCreateUserMutation } from "../../features/api/userSlice";
import UserContext from "../contexts/UserContext";

import React, { useState, useContext } from "react";
import { Box, Button, Stack, TextField, Typography, IconButton } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import HomeIcon from "@mui/icons-material/Home";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate, Navigate } from "react-router-dom";

const SignUp: React.FC = () => {
    const navigate = useNavigate();
    const { user } = useContext(UserContext);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [username, setUsername] = useState("");
    const [error, setError] = useState("");
    const [createUser, { isLoading: loadingCreateUser }] = useCreateUserMutation();

    const validatePassword = (password: string) => {
        const lengthValid = password.length >= 8;
        const hasLetters = /[a-zA-Z]/.test(password);
        const hasNumbers = /[0-9]/.test(password);
        return lengthValid && hasLetters && hasNumbers;
    };

    const handleSignUp = async () => {
        if (!validatePassword(password)) {
            setError("Password must be at least 8 characters long and include both letters and numbers.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        if (!loadingCreateUser) {
            try {
                await createUser({ email, password, username }).unwrap();
                navigate("/SignIn");
            } catch (error) {
                setError("Failed to create user.");
            }
        }
    };

    if (user.id !== -1) {
        return <Navigate to="/" />;
    }

    return (
        <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            height="100vh"
            sx={{ bgcolor: "#E8FDEA" }}
        >
            <IconButton onClick={() => navigate("/SignIn")} sx={{ position: "absolute", top: 20, left: 20 }}>
                <ArrowBackIcon />
            </IconButton>
            <Typography
                variant="h3"
                color=""
                marginBottom={2}
                sx={{
                    textShadow: `
                1px 1px 1px rgba(0, 0, 0, 0.1),
                2px 2px 2px rgba(0, 0, 0, 0.2),
                3px 3px 3px rgba(0, 0, 0, 0.3)`,
                }}
            >
                <b>Sign Up</b>
            </Typography>
            {error && (
                <Typography color="error" marginBottom={3}>
                    {error}
                </Typography>
            )}
            <Stack
                sx={{
                    width: "30ch",
                }}
            >
                <TextField
                    required
                    label="Username"
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
                <TextField
                    required
                    label="Email"
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <TextField
                    required
                    label="Password"
                    variant="outlined"
                    type="password"
                    fullWidth
                    margin="normal"
                    value={password}
                    onChange={(e) => {
                        setPassword(e.target.value);
                    }}
                />
                <TextField
                    required
                    label="Confirm Password"
                    variant="outlined"
                    type="password"
                    fullWidth
                    margin="normal"
                    value={confirmPassword}
                    onChange={(e) => {
                        setConfirmPassword(e.target.value);
                    }}
                />
            </Stack>
            <Button
                variant="contained"
                color="primary"
                endIcon={<SendIcon />}
                onClick={handleSignUp}
                sx={{ marginTop: 2 }}
                disabled={!email || !username || !password || !confirmPassword}
            >
                Sign Up
            </Button>
            <Button
                variant="text"
                color="secondary"
                endIcon={<HomeIcon />}
                onClick={() => navigate("/")}
                size="large"
                sx={{ marginTop: 20 }}
            >
                Home
            </Button>
        </Box>
    );
};

export default SignUp;
