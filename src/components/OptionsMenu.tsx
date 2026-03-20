import * as React from "react";
import {
    Menu,
    MenuItem,
    Divider,
    ListItemText,
    ListItemIcon,
    IconButton,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { Link } from "react-router-dom";

const StyledMenuItem = styled(MenuItem)({
    margin: "2px 0",
    color: "white", // Sets text color for all items
    transition: "background-color 0.2s ease",
    "&:hover": {
        backgroundColor: "#181e29 !important",
    },
    "& .MuiListItemIcon-root": {
        color: "inherit",
    },
});

export default function OptionsMenu() {
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    return (
        <>
            <IconButton
                onClick={handleClick}
                sx={{
                    color: "white",
                    border: "1px solid grey",
                    transition: "all 0.2s ease",
                    "&:hover": {
                        border: "1px solid white",
                    },
                }}
            >
                <MoreVertIcon />
            </IconButton>

            <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                onClick={handleClose}
                transformOrigin={{ horizontal: "right", vertical: "top" }}
                anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
                slotProps={{
                    paper: {
                        sx: {
                            bgcolor: "#0c1017",
                            color: "white",
                            border: "1px solid rgba(255, 255, 255, 0.12)", // Optional subtle border
                            backgroundImage: "none", // Removes the default MUI "elevation" overlay
                            "& .MuiDivider-root": {
                                borderColor: "rgba(255, 255, 255, 0.12)", // Makes dividers visible
                            },
                        },
                    },
                }}
            >
                <Link to="/profile" style={{ textDecoration: "none", color: "inherit" }}>
                    <StyledMenuItem>
                        <ListItemText>Profile</ListItemText>
                    </StyledMenuItem>
                </Link>

                <StyledMenuItem>
                    <ListItemText>My account</ListItemText>
                </StyledMenuItem>

                <Divider />

                <StyledMenuItem>
                    <ListItemText>Add another account</ListItemText>
                </StyledMenuItem>

                <StyledMenuItem>
                    <ListItemText>Settings</ListItemText>
                </StyledMenuItem>

                <Divider />

                <StyledMenuItem
                    sx={{
                        "& .MuiListItemIcon-root": {
                            ml: "auto",
                            minWidth: 0,
                            color: "white",
                        },
                    }}
                >
                    <ListItemText>Logout</ListItemText>
                    <ListItemIcon>
                        <LogoutRoundedIcon fontSize="small" />
                    </ListItemIcon>
                </StyledMenuItem>
            </Menu>
        </>
    );
}