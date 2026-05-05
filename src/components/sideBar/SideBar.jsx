import React from "react";
import { styled } from "@mui/material/styles";
import MuiDrawer from "@mui/material/Drawer";
import Divider from "@mui/material/Divider";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import Stack from "@mui/material/Stack";
import SideBarTabs from "./SideBarTabs";
import { Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";

const SideBar = ({ open, handleDrawerClose }) => {
  const theme = useTheme();
  console.log(theme.palette.primary.main); // #90caf9  //#1976d2
  const drawerWidth = 240;
  const openedMixin = (theme) => ({
    width: drawerWidth,
    transition: theme.transitions.create("width", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
    overflowX: "hidden",
  });

  const closedMixin = (theme) => ({
    transition: theme.transitions.create("width", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    overflowX: "hidden",
    width: `calc(${theme.spacing(7)} + 1px)`,
    [theme.breakpoints.up("sm")]: {
      width: `calc(${theme.spacing(8)} + 1px)`,
    },
  });

  const DrawerHeader = styled("div")(({ theme }) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    padding: theme.spacing(0, 1),
    // necessary for content to be below app bar
    ...theme.mixins.toolbar,
  }));

  const Drawer = styled(MuiDrawer, {
    shouldForwardProp: (prop) => prop !== "open",
  })(({ theme, open }) => ({
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: "nowrap",
    boxSizing: "border-box",

    transition: theme.transitions.create("width", {
      duration: 500,
    }),

    ...(open && {
      ...openedMixin(theme),
      "& .MuiDrawer-paper": {
        ...openedMixin(theme),
        transition: theme.transitions.create("width", {
          duration: 500,
        }),
      },
    }),

    ...(!open && {
      ...closedMixin(theme),
      "& .MuiDrawer-paper": {
        ...closedMixin(theme),
        transition: theme.transitions.create("width", {
          duration: 500,
        }),
      },
    }),
  }));

  return (
    <Drawer variant="permanent" open={open}
    sx={{
      // scroll bar style
      "& .MuiDrawer-paper": {
        "&::-webkit-scrollbar": {
          width: "8px",
        },        
        "&::-webkit-scrollbar-track": {
          background: "transparent",
        },
        "&::-webkit-scrollbar-thumb": {
          background: "gray",
          borderRadius: "6px",
        },
        "&::-webkit-scrollbar-thumb:hover": {
          background: "rgba(128, 128, 128, 0.838)",
        },
      },
    }}
    >
      <DrawerHeader>
        <IconButton onClick={handleDrawerClose}>
          {theme?.direction === "rtl" ? (
            <ChevronRightIcon />
          ) : (
            <ChevronLeftIcon />
          )}
        </IconButton>
      </DrawerHeader>
      <Divider />

      <Stack
        direction="column"
        alignItems="center"
        justifyContent="center"
        sx={{ width: "100%", py: 2 }}>
        <Avatar
          sx={{
            width: open ? 88 : 44,
            height: open ? 88 : 44,
            border: "2px solid gray",
            transition: "width 0.5s, height 0.5s",
          }}
          src="./me.jpg"
        />

        <Typography
          sx={{
            display: open ? "block" : "none",
            fontSize: "1.4rem",
          }}>
          Mostafa Ahmed
        </Typography>
        <Typography
          sx={{
            display: open ? "block" : "none",
            fontSize: "1.2rem",
            color: theme.palette.info.main,
            textTransform: "capitalize",
          }}>
          admin
        </Typography>
      </Stack>

      <Divider />
      <SideBarTabs />
    </Drawer>
  );
};

export default SideBar;
