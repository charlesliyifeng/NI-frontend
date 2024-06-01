import UserContext from "../contexts/UserContext";
//import { updateUser } from "../lib/api/user";
import React, { useContext, useState } from "react";
import {
    Box,
    Typography,
    Card,
    CardContent,
    Avatar,
    IconButton,
    TextField,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EditIcon from "@mui/icons-material/Edit";
import { useNavigate } from "react-router-dom";

const Profile: React.FC = () => {
    const { user, setUser } = useContext(UserContext);
    const [editField, setEditField] = useState("");
    const [editValue, setEditValue] = useState("");
    const [open, setOpen] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleClickOpen = (field: string, value: string) => {
        setEditField(field);
        setEditValue(value);
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleSave = async () => {
        const updatedUser = {
            ...user,
            [editField]: editValue,
        };

        try {
            //const response = await updateUser(updatedUser);
            //setUser(response);
            setUser(updatedUser);
            setOpen(false);
        } catch (error) {
            setError("Failed to update, please try again.");
        }
    };

    return (
        <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            height="100vh"
            padding={3}
            sx={{ bgcolor: "#E9FAFF" }}
        >
            <IconButton onClick={() => navigate("/")} sx={{ position: "absolute", top: 20, left: 20 }}>
                <ArrowBackIcon />
            </IconButton>
            <Card sx={{ width: 400, padding: 2, boxShadow: 3 }}>
                <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center">
                    <Avatar
                        sx={{ width: 80, height: 80, marginBottom: 2 }}
                        src="https://upload.wikimedia.org/wikipedia/en/thumb/3/33/Patrick_Star.svg/1200px-Patrick_Star.svg.png"
                        alt={user.username}
                    >
                        {user.username.charAt(0).toUpperCase()}
                    </Avatar>
                    <Typography variant="h5" gutterBottom align="center">
                        {user.username}
                    </Typography>
                    <Typography variant="body1" color="textSecondary" align="center">
                        {user.email}
                    </Typography>
                    {error && (
                        <Typography color="error" marginBottom={3}>
                            {error}
                        </Typography>
                    )}
                </Box>
                <CardContent>
                    <Typography variant="h6" gutterBottom align="center">
                        Profile Information
                    </Typography>
                    <Box display="flex" flexDirection="column" gap={2}>
                        {[
                            { label: "Description", value: user.description || "" },
                            { label: "Education", value: user.education || "" },
                            { label: "Gender", value: user.gender || "" },
                            { label: "Age", value: user.age === -1 ? "" : String(user.age) },
                            { label: "Hobby", value: user.hobby || "" },
                        ].map((field) => (
                            <Box key={field.label} display="flex" alignItems="center">
                                <Typography variant="subtitle1" color="textSecondary" flexGrow={1}>
                                    {field.label}
                                </Typography>
                                <Typography variant="body2" flexGrow={1} align="center">
                                    {field.value}
                                </Typography>
                                <IconButton
                                    onClick={() => handleClickOpen(field.label.toLowerCase(), field.value)}
                                    sx={{ padding: 0 }}
                                >
                                    <EditIcon fontSize="small" sx={{ opacity: 0.5 }} />
                                </IconButton>
                            </Box>
                        ))}
                    </Box>
                </CardContent>
            </Card>

            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>Edit {editField.charAt(0).toUpperCase() + editField.slice(1)}</DialogTitle>
                <DialogContent>
                    <DialogContentText>Please enter your new {editField}.</DialogContentText>
                    <TextField
                        autoFocus
                        margin="dense"
                        label={editField.charAt(0).toUpperCase() + editField.slice(1)}
                        type="text"
                        fullWidth
                        variant="standard"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button onClick={handleSave}>Save</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default Profile;
