import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";
import ContactsOutlinedIcon from "@mui/icons-material/ContactsOutlined";
import ReceiptOutlinedIcon from "@mui/icons-material/ReceiptOutlined";

import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";

import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import PieChartOutlineOutlinedIcon from "@mui/icons-material/PieChartOutlineOutlined";
import ShowChartOutlinedIcon from "@mui/icons-material/ShowChartOutlined";
import MapIcon from "@mui/icons-material/Map";
const sidebarSections = [
  {
    title: "main",
    items: [
      { text: "dashboard", icon: HomeOutlinedIcon, path: "/" },
      { text: "manage team", icon: PeopleOutlinedIcon, path: "/manageTeam" },
      { text: "contacts", icon: ContactsOutlinedIcon, path: "/contacts" },
      { text: "invoices", icon: ReceiptOutlinedIcon, path: "/invoices" },
    ],
  },
  {
    title: "pages",
    items: [
      { text: "profile form", icon: PersonOutlinedIcon, path: "/profile" },
      { text: "calendar", icon: CalendarTodayOutlinedIcon, path: "/calendar" },
      { text: "faq", icon: HelpOutlineOutlinedIcon, path: "/faq" },
    ],
  },
  {
    title: "charts",
    items: [
      { text: "bar chart", icon: BarChartOutlinedIcon, path: "/bar" },
      { text: "pie chart", icon: PieChartOutlineOutlinedIcon, path: "/pie" },
      { text: "line chart", icon: ShowChartOutlinedIcon, path: "/line" },
      { text: "geography", icon: MapIcon, path: "/geography" },
    ],
  },
];
export default sidebarSections;
