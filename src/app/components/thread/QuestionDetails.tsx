import QuestionForm from "./QuestionForm";
import { Question } from "../../types/Question";
import UserAvatar from "../generic/UserAvatar";
import IconText from "../generic/IconText";
import TagDisplay from "../generic/TagDisplay";
import UserName from "../generic/UserName";
import BasicMenu from "../generic/BasicMenu";
import { deleteQuestion, updateQuestion } from "../../lib/api/question";
import UserContext from "../../contexts/UserContext";
import { Dictionary } from "../../../common/util/structs";
import { useAppDispatch } from "../../hooks";
import { remove } from "../../../features/forum/questionsSlice";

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
    onQuestionChange: (question: Question) => void;
}

const QuestionDetails: React.FC<QuestionDetailsProps> = ({ question, onQuestionChange }) => {
    const navigate = useNavigate();
    const { user } = useContext(UserContext);
    const [editMode, setEditMode] = React.useState<boolean>(false);
    const [localQuestion, setLocalQuestion] = React.useState<Question>(question);
    const author = question.author;
    const dispatch = useAppDispatch();

    function handleDelete() {
        deleteQuestion(question.id)
            .then((res) => {
                if (res) {
                    console.log("Deleted");
                    dispatch(remove(question.id));
                    navigate("/forum");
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
        setLocalQuestion(question);
        setEditMode(false);
    }

    function handleEditSubmit() {
        console.log("Submiting edited question");
        updateQuestion(localQuestion)
            .then((res) => {
                if (res) {
                    console.log("Updated");
                    onQuestionChange(localQuestion);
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

    const questionContent = (
        <>
            <Typography variant="h4" color={"black"} padding={1}>
                {question.title}
            </Typography>
            {/* Tags */}
            <TagDisplay tags={question.tags} />
            <Divider />
            <Typography variant="body1" sx={{ fontSize: 18 }} padding={2}>
                {question.body}
            </Typography>
        </>
    );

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
                {editMode ? (
                    <QuestionForm
                        question={localQuestion}
                        onQuestionChange={setLocalQuestion}
                        onSubmit={handleEditSubmit}
                        onCancel={handleEditCancel}
                    />
                ) : (
                    questionContent
                )}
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
