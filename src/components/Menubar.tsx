import { Button, Container, CssBaseline, Slider, Stack, TextField, Box, List, ListItemButton, ListItemIcon, ListItemText, colors, Typography, Avatar, } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

import HouseIcon from '@mui/icons-material/House';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import ContentPasteIcon from '@mui/icons-material/ContentPaste';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import SettingsIcon from '@mui/icons-material/Settings';
import InfoIcon from '@mui/icons-material/Info';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import OptionsMenu from "./OptionsMenu";

const Menubar = () => {

    const menuItems = [
        { name: "Home", icon: HouseIcon, path: "/" },
        { name: "Analytics", icon: AnalyticsIcon, path: "/analytics" },
        { name: "Clients", icon: PeopleAltIcon, path: "/clients" },
        { name: "Tasks", icon: ContentPasteIcon, path: "/tasks" },
        { name: "About", icon: RocketLaunchIcon, path: "/about" },
    ];

    const menuItems1 = [
        { name: "Settings", icon: SettingsIcon },
        { name: "About", icon: InfoIcon },
    ];

    return (
        <Box
            position={"fixed"}
            height={"100vh"}
            width={"280px"}
            bgcolor={"#0c1017"} // Full viewport height
        // CamelCase for React props
        >

            <Container maxWidth="xl" >
                <Stack alignItems={"left"} justifyContent={"space-between"} gap={3}>
                    <Box width="100%" display={"flex"} justifyContent={"center"} alignItems={"center"} py={2}>
                        <Box display="flex"
                            justifyContent="center"
                            alignItems="center" height="auto" width="70px">
                            <Box
                                component={"img"}
                                src="https://s3-alpha.figma.com/hub/file/1913095808/a7bdc469-cd70-4ea1-bb57-b59204ad8182-cover.png"
                                alt="Example"
                                sx={{ width: "100%", height: "100%", objectFit: "contain" }}
                            />
                        </Box>
                        <Box ml={1} fontSize={"30px"} color={"white"} fontFamily={"Poppins"}>Swift Tek</Box>
                    </Box>

                    <Stack gap={2}>
                        <List>
                            {menuItems.map((item, index) => (
                                <ListItemButton
                                    key={index}
                                    component={RouterLink}
                                    to={item.path}
                                    sx={{
                                        "&:hover": {
                                            backgroundColor: "#767575", // hover background
                                            color: "rgb(0, 0, 0)",               // text color on hover
                                        },
                                    }}
                                >
                                    <ListItemIcon>{<item.icon sx={{ color: "white" }} />}</ListItemIcon>
                                    <ListItemText primary={item.name} primaryTypographyProps={{
                                        sx: {
                                            color: "white",
                                            fontFamily: "Poppins"
                                        }
                                    }} />
                                </ListItemButton>
                            ))}
                        </List>
                    </Stack>

                    <Stack gap={2}>
                        <List>
                            {menuItems1.map((item, index) => (
                                <ListItemButton key={index}
                                    sx={{
                                        "&:hover": {
                                            backgroundColor: "#767575", // hover background
                                            color: "rgb(0, 0, 0)",               // text color on hover
                                        },
                                    }}
                                >
                                    <ListItemIcon>{<item.icon sx={{ color: "white" }} />}</ListItemIcon>
                                    <ListItemText primary={item.name} primaryTypographyProps={{
                                        sx: {
                                            color: "white",
                                            fontFamily: "Poppins"
                                        }
                                    }} />
                                </ListItemButton>
                            ))}
                        </List>
                    </Stack>

                    <Stack
                        direction="row"
                        width={"100%"}
                        sx={{
                            mt: 14,
                            px: 1,
                            pt: 2,
                            gap: 1,
                            alignItems: 'center',
                            borderTop: '1px solid grey',
                        }}
                    >
                        <Avatar
                            sizes="small"
                            alt="Aaditya Vikram Shah"
                            src="/static/images/avatar/7.jpg"
                            sx={{ width: 36, height: 36 }}
                        />
                        <Box sx={{ mr: 'auto' }}>
                            <Typography variant="body2" sx={{ fontWeight: 500, lineHeight: '16px', color: "white" }}>
                                Aaditya V. Shah
                            </Typography>
                            <Typography variant="caption" sx={{ color: "white" }}>
                                aaditya@email.com
                            </Typography>
                        </Box>
                        <OptionsMenu />
                    </Stack>

                </Stack>
            </Container>
        </Box >
    );
};

export default Menubar