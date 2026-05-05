import * as React from "react";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import Typography from "@mui/material/Typography";
/* --- */
import TopBar from "./components/topBar/TopBar";
import SideBar from "./components/sideBar/SideBar";
/* --- */
import { Routes, Route } from "react-router-dom";

/* import pages */
import Dashboard from "./pages/Dashboard/Dashboard";
import ManageTeam from "./pages/ManageTeam/ManageTeam";
import Contacts from "./pages/Contacts/Contacts";
import Invoices from "./pages/Invoices/Invoices";
import ProfileForm from "./pages/ProfileForm/ProfileForm";
import Calendar from "./pages/Calendar/Calendar";
import FAQ from "./pages/FAQ/FAQ";
import BarChart from "./pages/BarChart/BarCharts";
import BarCharts from "./pages/BarChart/BarCharts";
import PieCharts from "./pages/PieChart/PieCharts";
import LineCharts from "./pages/LineChart/LineCharts";
import Geography from "./pages/Geography/Geography";

/* -------------------------------------------------------------------------- */
const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
}));

function App() {
  /* -------------------------------------------------------------------------- */
  const [open, setOpen] = React.useState(false);

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />

      <TopBar open={open} handleDrawerOpen={handleDrawerOpen} />
      <SideBar open={open} handleDrawerClose={handleDrawerClose} />

      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <DrawerHeader />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="manageTeam" element={<ManageTeam />} />
          <Route path="contacts" element={<Contacts />} />
          <Route path="invoices" element={<Invoices />} />
          <Route path="profile" element={<ProfileForm />} />
          <Route path="calendar" element={<Calendar />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="bar" element={<BarCharts />} />
          <Route path="pie" element={<PieCharts />} />
          <Route path="line" element={<LineCharts />} />
          <Route path="geography" element={<Geography />} />
        </Routes>
      </Box>
    </Box>
  );
}

export default App;
