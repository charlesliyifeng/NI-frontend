import { Question } from "../../types/Question";
import UserAvatar from "../generic/UserAvatar";
import IconText from "../generic/IconText";
import UserName from "../generic/UserName";
import BasicMenu from "../generic/BasicMenu";
import { formatViews } from "../../../common/utils/helper";
import { Card, CardHeader, CardContent, CardActions, CardActionArea, Typography, Stack, Chip } from "@mui/material";
import React from "react";
import RecommendIcon from "@mui/icons-material/Recommend";
import ChatIcon from "@mui/icons-material/Chat";
import BarChartIcon from "@mui/icons-material/BarChart";
import { Link } from "react-router-dom";

interface QuestionItemProps {
    question: Question;
}

const QuestionItem: React.FC<QuestionItemProps> = ({ question }) => {
    const author = question.author;

    const options = {
        Save: () => console.log("Save"),
    };

    return (
        <Card sx={{ display: "grid" }}>
            <CardActionArea component={Link} to={`/question/${question.id}`}>
                <CardHeader
                    avatar={<UserAvatar user={author} size={20} />}
                    action={<BasicMenu options={options} />}
                    title={<UserName user={author} />}
                    subheader={question.createdAt}
                    sx={{ textAlign: "left", paddingBottom: 0 }}
                />
                <CardContent sx={{ textAlign: "left", paddingLeft: 2, paddingBottom: 0 }}>
                    <Typography variant="h6" color={"black"} sx={{ fontWeight: "bold", fontSize: 16 }}>
                        {question.title}
                    </Typography>
                    <Typography variant="body2">{question.body}</Typography>
                </CardContent>
                <CardActions sx={{ display: "grid", p: 1 }}>
                    <Stack direction={"row"} spacing={1}>
                        {question.tags.map((tag) => (
                            <Chip key={tag.id} label={tag.text} variant="outlined" />
                        ))}
                    </Stack>
                    <Stack direction={"row"} spacing={3} color={"dimgray"} p={1}>
                        <IconText icon={<RecommendIcon />} text={question.votes.toString()} />
                        <IconText
                            icon={<ChatIcon color={question.accepted ? "success" : "inherit"} />}
                            text={question.answersCount.toString()}
                        />
                        <IconText icon={<BarChartIcon />} text={formatViews(question.views)} />
                    </Stack>
                </CardActions>
            </CardActionArea>
        </Card>
    );
};

export default QuestionItem;
