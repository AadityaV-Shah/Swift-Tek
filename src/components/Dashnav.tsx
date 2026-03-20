import { Button, Container, CssBaseline, Slider, Stack, TextField, Box, List, ListItemButton, ListItemIcon, ListItemText, colors, IconButton } from "@mui/material";
import Search from './Search';
import { DatePicker } from 'antd';
import 'antd/dist/reset.css';
import CircleNotificationsIcon from '@mui/icons-material/CircleNotifications';

const Dashnav = () => {
    return (
        <Box
            height="110px"
            width="100%"
            bgcolor="#0c1017"
            display="flex"
            alignItems="center"          // vertical center
        >
            <Container maxWidth="xl">
                <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Box color="white" fontFamily={"Poppins"} display={"flex"} gap={1}>
                        <Box color="grey">Dashboard</Box>
                        <Box>&gt; Home</Box>
                    </Box>
                    <Box display={"flex"} alignItems="center" gap={2}>
                        <Search />
                        <DatePicker />
                        <IconButton>
                            <CircleNotificationsIcon sx={{ color: 'white', fontSize: "40px" }} />
                        </IconButton>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

export default Dashnav