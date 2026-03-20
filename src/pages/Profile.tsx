import { Container, CssBaseline, Slider, Stack, TextField, Box, List, ListItemButton, ListItemIcon, ListItemText, colors, IconButton, Typography, Avatar, Table } from "@mui/material";
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableRow from '@mui/material/TableRow';

interface ProfileProps {
    uname: string;
    name: string;
    email: string;
    role: string;
    plan: string;
    phone: number;
}

const profileData: ProfileProps[] = [
    {
        uname: "AV$hah",
        name: "Aaditya Vikram Shah",
        email: "aaditya@email.com",
        role: "User",
        plan: "Premium",
        phone: 9878765654,
    },
]

const Profile = () => {
    return (
        <Box
            height="100vh"
            width="100%"e
            bgcolor="#0c1017"
            display="flex"
            alignItems="flex-start"          // vertical center
        >
            <Container maxWidth="xl">
                <Box display="flex" gap={2} alignItems="center">

                    <Box
                        width="150px"
                        height="150px"
                        display="flex"
                        alignItems="flex-start"
                        justifyContent="center"
                    >
                        <Avatar
                            alt="Aaditya Vikram Shah"
                            src="/static/images/avatar/7.jpg"
                            sx={{ width: 120, height: 120 }} // equal width & height
                        />
                    </Box>

                    <Box width={'70%'} alignContent={'flex-start'} display={'flex'} gap={2} flexDirection={'column'}>
                        {profileData.map((item) => (

                            <TableContainer>
                                <Table sx={{ width: "100%", color: "white" }}>
                                    <TableBody>
                                        <TableRow>
                                            <TableCell sx={{ color: "white", fontWeight: "bold", fontFamily: "poppins" }}>Username:</TableCell>
                                            <TableCell sx={{ color: "white", fontFamily: "poppins" }}>{item.uname}</TableCell>
                                        </TableRow>

                                        <TableRow>
                                            <TableCell sx={{ color: "white", fontWeight: "bold", fontFamily: "poppins" }}>Name:</TableCell>
                                            <TableCell sx={{ color: "white", fontFamily: "poppins" }}>{item.name}</TableCell>
                                        </TableRow>

                                        <TableRow>
                                            <TableCell sx={{ color: "white", fontWeight: "bold", fontFamily: "poppins" }}>Email:</TableCell>
                                            <TableCell sx={{ color: "white", fontFamily: "poppins" }}>{item.email}</TableCell>
                                        </TableRow>

                                        <TableRow>
                                            <TableCell sx={{ color: "white", fontWeight: "bold", fontFamily: "poppins" }}>Role:</TableCell>
                                            <TableCell sx={{ color: "white", fontFamily: "poppins" }}>{item.role}</TableCell>
                                        </TableRow>

                                        <TableRow>
                                            <TableCell sx={{ color: "white", fontWeight: "bold", fontFamily: "poppins" }}>Plan:</TableCell>
                                            <TableCell sx={{ color: "white", fontFamily: "poppins" }}>{item.plan}</TableCell>
                                        </TableRow>

                                        <TableRow>
                                            <TableCell sx={{ color: "white", fontWeight: "bold", fontFamily: "poppins" }}>Phone:</TableCell>
                                            <TableCell sx={{ color: "white", fontFamily: "poppins" }}>{item.phone}</TableCell>
                                        </TableRow>

                                    </TableBody>
                                </Table>
                            </TableContainer>
                        ))};
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

export default Profile