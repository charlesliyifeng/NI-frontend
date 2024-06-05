import { Question } from "../../types/Question";
import UserAvatar from "../generic/UserAvatar";
import IconText from "../generic/IconText";
import TagDisplay from "../generic/TagDisplay";
import UserName from "../generic/UserName";

import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import IconButton from "@mui/material/IconButton";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";
import ChatIcon from "@mui/icons-material/Chat";
import React from "react";

interface QuestionDetailsProps {
    question: Question;
}

const QuestionDetails: React.FC<QuestionDetailsProps> = ({ question }) => {
    const author = question.author;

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
                subheader={question.createdAt}
                sx={{ textAlign: "left", paddingBottom: 0 }}
            />
            <CardContent sx={{ textAlign: "left", paddingLeft: 2, paddingBottom: 0 }}>
                <Typography variant="h4" color={"black"} padding={1}>
                    {question.title}
                </Typography>
                {/* Tags */}
                <TagDisplay tags={question.tags} />
                <Divider />
                <Typography variant="body1" sx={{ fontSize: 18 }} padding={2}>
                    {question.body}
                </Typography>
            </CardContent>
            <CardActions sx={{ display: "grid", p: 1 }}>
                {/* votes, answers */}
                <Stack direction={"row"} spacing={3} color={"dimgray"} p={1}>
                    <IconText
                        icon={<ChatIcon color={question.accepted ? "success" : "inherit"} />}
                        text={question.answersCount.toString()}
                    />
                </Stack>
            </CardActions>
        </Card>
    );
};

export default QuestionDetails;
