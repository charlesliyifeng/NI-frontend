import { Tag } from "../../types/Tag";
import React from "react";
import { Box, Chip } from "@mui/material";

interface TagDisplayProps {
    tags: Tag[];
}

const TagDisplay: React.FC<TagDisplayProps> = ({ tags }) => {
    return (
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
            {tags.map((tag) => (
                <Chip key={tag.id} label={tag.text} sx={{ margin: "2px" }} />
            ))}
        </Box>
    );
};

export default TagDisplay;
