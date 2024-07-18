import { useAppDispatch, useAppSelector } from "../hooks";
import { connectSocket, disconnectSocket, sendMessage } from "../../features/chatbot/socketMiddleware";
import { useGetConversationsQuery } from "../../features/api/conversationSlice";
import ConversationsSideBar from "../components/solution/ConversationsSideBar";
import ConversationMain from "../components/solution/ConversationMain";

import React, { useState, useEffect } from "react";
import { Box } from "@mui/material";

const Solution: React.FC = () => {
    const dispatch = useAppDispatch();
    const { messages, isLoading } = useAppSelector((state) => state.messages);

    const { data: conversations, isSuccess } = useGetConversationsQuery();
    const [selected, setSelected] = useState<number>(-1);

    // Effect hook to setup and cleanup the WebSocket connection
    useEffect(() => {
        // Setup WebSocket on component mount
        dispatch(connectSocket());
        return () => {
            // Cleanup WebSocket on component unmount
            dispatch(disconnectSocket());
        };
    }, []);

    function sendQuestion(question: string) {
        dispatch(sendMessage(question, "You"));
    }

    if (!isSuccess) {
        return <div></div>;
    }

    return (
        <Box display={"flex"}>
            <ConversationsSideBar
                drawerWidth={200}
                conversations={conversations}
                selected={selected}
                setSelected={setSelected}
            />
            <ConversationMain messages={messages} isLoading={isLoading} sendQuestion={sendQuestion} />
        </Box>
    );
};

export default Solution;
