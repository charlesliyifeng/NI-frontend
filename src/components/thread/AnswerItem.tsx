import AnswerForm from "./AnswerForm";
import { Answer } from "../../types/Answer";
import UserAvatar from "../generic/UserAvatar";
import UserName from "../generic/UserName";
import BasicMenu from "../generic/BasicMenu";
import { deleteAnswer, updateAnswer } from "../../lib/api/answer";
import { Dictionary } from "../../lib/util/structs";
import UserContext from "../../contexts/UserContext";

import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import React, { useContext, useState } from "react";

interface AnswerItemProps {
    answer: Answer;
    onAnswerChange: (answer: Answer) => void;
    onAnswerDelete: (answer: Answer) => void;
}

const AnswerItem: React.FC<AnswerItemProps> = ({ answer, onAnswerChange, onAnswerDelete }) => {
    const { user } = useContext(UserContext);
    const [editMode, setEditMode] = useState<boolean>(false);
    const [localAnswer, setlocalAnswer] = useState<Answer>(answer);
    const author = answer.author;

    function handleDelete() {
        deleteAnswer(answer.id)
            .then((res) => {
                if (res) {
                    console.log("Deleted");
                    onAnswerDelete(answer);
                } else {
                    console.log("Failed to delete");
                }
            })
            .catch((error) => {
                console.log(error);
            });
    }

    function handleEdit() {
        setEditMode(true);
    }

    function handleEditCancel() {
        setlocalAnswer(answer);
        setEditMode(false);
    }

    function handleEditSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        console.log("Submiting edited answer");
        updateAnswer(localAnswer)
            .then((res) => {
                if (res) {
                    console.log("Updated");
                    onAnswerChange(localAnswer);
                    setEditMode(false);
                } else {
                    console.log("Failed to update");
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

    const answerContent = (
        <Typography variant="body1" sx={{ fontSize: 18 }}>
            {answer.body}
        </Typography>
    );

    return (
        <Card sx={{ display: "grid" }}>
            <CardHeader
                avatar={<UserAvatar user={author} size={20} />}
                action={<BasicMenu options={options} disabled={editMode} />}
                title={<UserName user={author} />}
                subheader={answer.createdAt}
                sx={{ textAlign: "left", paddingBottom: 0 }}
            />
            <CardContent sx={{ textAlign: "left", paddingLeft: 2, paddingBottom: 0 }}>
                {editMode ? (
                    <AnswerForm
                        answer={localAnswer}
                        onAnswerChange={setlocalAnswer}
                        onSubmit={handleEditSubmit}
                        onCancel={handleEditCancel}
                    />
                ) : (
                    answerContent
                )}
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
