import { Answer } from "../../types/Answer";
import UserAvatar from "../generic/UserAvatar";
import UserName from "../generic/UserName";

import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import IconButton from "@mui/material/IconButton";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import React from "react";

interface AnswerItemProps {
    answer: Answer;
}

const AnswerItem: React.FC<AnswerItemProps> = ({ answer }) => {
    const author = answer.author;

    return (
        <Card sx={{ display: "grid" }}>
            <CardHeader
                avatar={<UserAvatar user={author} size={20} />}
                action={
                    <IconButton aria-label="settings">
                        <MoreVertIcon />
                    </IconButton>
                }
                title={<UserName user={author} />}
                subheader={answer.createdAt}
                sx={{ textAlign: "left", paddingBottom: 0 }}
            />
            <CardContent sx={{ textAlign: "left", paddingLeft: 2, paddingBottom: 0 }}>
                <Typography variant="body1" sx={{ fontSize: 18 }}>
                    {answer.body}
                </Typography>
            </CardContent>
            <CardActions sx={{ display: "grid", p: 1 }}>
                {/* votes */}
                <Stack direction={"row"} spacing={3} color={"dimgray"} p={1}>
                    <Typography variant="body2">{answer.votes.toString()} votes</Typography>
                    <Typography variant="body2">{answer.accepted ? "Accepted" : ""}</Typography>
                </Stack>
            </CardActions>
        </Card>
    );
};

export default AnswerItem;
