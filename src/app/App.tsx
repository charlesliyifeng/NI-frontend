import UserContext from "./contexts/UserContext";
import { User, newUser } from "./types/User";
import Home from "./pages/Home";
import Forum from "./pages/Forum";
import Solution from "./pages/Solution";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Profile from "./pages/Profile";
import Thread from "./pages/Thread";
import AskQuestion from "./pages/AskQuestion";
import ForgetPassword from "./pages/ForgetPassword";
import Chat from "./pages/Chat";
import ForumPageLayout from "./templates/ForumPageLayout";
import { getCurrentUser } from "../features/api/userSlice";

import { blue, orange } from "@mui/material/colors";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { createBrowserRouter, RouterProvider, Route, createRoutesFromElements } from "react-router-dom";
import React, { useState, useEffect } from "react";

const theme = createTheme({
    palette: {
        primary: blue,
        secondary: orange,
    },
});

const App: React.FC = () => {
    const [user, setUser] = useState<User>(newUser());

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const user = await getCurrentUser();
                setUser(user);
                console.info("User signed in");
            } catch (err) {
                console.info("No user signed in");
            }
        };

        fetchUser();
    }, []);

    const router = createBrowserRouter(
        createRoutesFromElements(
            <Route path="/">
                <Route index element={<Home />} />
                <Route path="signin" element={<SignIn />} />
                <Route path="signup" element={<SignUp />} />
                <Route path="user/:id" element={<Profile />} />
                <Route path="/forget-password" element={<ForgetPassword />} />
                <Route path="forum" element={<ForumPageLayout />}>
                    <Route index element={<Forum />} />
                </Route>
                <Route path="solution" element={<Solution />} />
                <Route path="question" element={<ForumPageLayout />}>
                    <Route path="new" element={<AskQuestion />} />
                    <Route path=":id">
                        <Route index element={<Thread />} />
                    </Route>
                </Route>
                <Route path="chat" element={<Chat />} />
            </Route>,
        ),
    );

    return (
        <div className="App">
            <ThemeProvider theme={theme}>
                <UserContext.Provider value={{ user, setUser }}>
                    <RouterProvider router={router} />
                </UserContext.Provider>
            </ThemeProvider>
        </div>
    );
};

export default App;
