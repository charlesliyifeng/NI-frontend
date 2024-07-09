import { Tag, newTag } from "../../types/Tag";
import React, { useState } from "react";
import { Box, Chip, TextField } from "@mui/material";

interface TagInputProps {
    tags: Tag[];
    onTagsChange: (tags: Tag[]) => void;
}

const TagInput: React.FC<TagInputProps> = ({ tags, onTagsChange }) => {
    const [inputValue, setInputValue] = useState("");

    const handleAddTag = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter" && inputValue.trim()) {
            onTagsChange([...tags, newTag(inputValue.trim())]);
            setInputValue("");
        }
    };

    const handleDeleteTag = (tagToDelete: Tag) => {
        onTagsChange(tags.filter((tag) => tag.id !== tagToDelete.id));
    };

    return (
        <Box>
            <TextField
                variant="filled"
                label="Tags"
                placeholder="Add tags"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleAddTag}
                fullWidth
                margin="normal"
            />
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 2 }}>
                {tags.map((tag) => (
                    <Chip key={tag.id} label={tag.text} onDelete={() => handleDeleteTag(tag)} variant="outlined" />
                ))}
            </Box>
        </Box>
    );
};

export default TagInput;
