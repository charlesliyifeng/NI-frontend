import { Question } from "../../types/Question";
import UserAvatar from "../generic/UserAvatar";
import IconText from "../generic/IconText";
import TagDisplay from "../generic/TagDisplay";
import UserName from "../generic/UserName";
import BasicMenu from "../generic/BasicMenu";
import { deleteQuestion } from "../../lib/api/question";
import UserContext from "../../contexts/UserContext";
import { Dictionary } from "../../lib/util/structs";

import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";
import ChatIcon from "@mui/icons-material/Chat";
import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";

interface QuestionDetailsProps {
    question: Question;
}

const QuestionDetails: React.FC<QuestionDetailsProps> = ({ question }) => {
    const navigate = useNavigate();
    const { user } = useContext(UserContext);
    const author = question.author;

    function handleEdit() {
        console.log("Edit");
    }

    function handleDelete() {
        deleteQuestion(question.id)
            .then((res) => {
                if (res) {
                    console.log("Deleted");
                    navigate("/forum");
                } else {
                    console.log("Failed to delete");
                }
            })
            .catch((error) => {
                console.log(error);
            });
    }

    const options: Dictionary<() => void> =
        user.id === author.id
            ? {
                  Save: () => console.log("Save"),
                  Edit: handleEdit,
                  Delete: handleDelete,
              }
            : { Save: () => console.log("Save") };

    return (
        <Card sx={{ display: "grid" }}>
            <CardHeader
                avatar={<UserAvatar user={author} size={20} />}
                action={<BasicMenu options={options} />}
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
