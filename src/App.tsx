import { CssBaseline, Box } from "@mui/material";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Menubar from "./components/Menubar";
import Dashnav from "./components/Dashnav";
import Overview from "./components/Overview";
import Profile from "./pages/Profile"; 

function App() {
  return (
    <>
      <BrowserRouter>
        <CssBaseline />

        {/* Root layout */}
        <Box display="flex">
          {/* Sidebar */}
          <Menubar />

          {/* Main Content Area */}
          <Box flex={1} bgcolor={"#0c1017"} ml={"280px"}> {/* push content right of sidebar */}
            
            <Dashnav />

            <Routes>
              <Route path="/" element={<Overview />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>

          </Box>
        </Box>
      </BrowserRouter>
    </>
  );
};

export default App
