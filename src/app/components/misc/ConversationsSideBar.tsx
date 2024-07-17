import { Conversation, newConversation } from "../../types/Conversation";
import { useCreateConversationMutation } from "../../../features/api/conversationSlice";

import React from "react";
import { useNavigate } from "react-router-dom";
import Drawer from "@mui/material/Drawer";
import Toolbar from "@mui/material/Toolbar";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import DashboardIcon from "@mui/icons-material/Dashboard";
import Home from "@mui/icons-material/Home";
import AddIcon from "@mui/icons-material/Add";

interface ConversationsSideBarProps {
    drawerWidth: number;
    conversations: Conversation[];
    selected: number;
    setSelected: (selected: number) => void;
}

const ConversationsSideBar: React.FC<ConversationsSideBarProps> = ({
    drawerWidth,
    conversations,
    selected,
    setSelected,
}) => {
    const navigate = useNavigate();
    const [createConversation, { isLoading }] = useCreateConversationMutation();

    function handleConversationClick(id: number) {
        setSelected(id);
    }

    async function handleNewConversation() {
        if (!isLoading) {
            try {
                const id = await createConversation(newConversation("New Chat")).unwrap();
                setSelected(id);
            } catch (error) {
                console.error(error);
            }
        }
    }

    return (
        <Drawer
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                "& .MuiDrawer-paper": {
                    width: drawerWidth,
                    boxSizing: "border-box",
                },
            }}
            variant="permanent"
            anchor="left"
        >
            <Toolbar />
            <Divider />
            <List>
                <ListItem disablePadding>
                    <ListItemButton onClick={() => navigate("/")}>
                        <ListItemIcon>
                            <Home />
                        </ListItemIcon>
                        <ListItemText primary="Home" />
                    </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                    <ListItemButton onClick={() => navigate("/forum")}>
                        <ListItemIcon>
                            <DashboardIcon />
                        </ListItemIcon>
                        <ListItemText primary="Forum" />
                    </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                    <ListItemButton onClick={handleNewConversation}>
                        <ListItemIcon>
                            <AddIcon />
                        </ListItemIcon>
                        <ListItemText primary="New Chat" />
                    </ListItemButton>
                </ListItem>
            </List>
            <Divider />
            <List>
                {conversations.map((conv) => (
                    <ListItem key={conv.id} disablePadding>
                        <ListItemButton
                            selected={selected === conv.id}
                            onClick={() => handleConversationClick(conv.id)}
                        >
                            <ListItemText primary={conv.title} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
        </Drawer>
    );
};

export default ConversationsSideBar;
