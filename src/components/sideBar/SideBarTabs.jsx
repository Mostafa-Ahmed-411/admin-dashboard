import React from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Divider from "@mui/material/Divider";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";

import { grey } from "@mui/material/colors";

/* import static data */
import sidebarSections from "../../staticData/SidebarData.jsx";

const SideBarTabs = () => {
  const location = useLocation();
  return (
    <List>
      {sidebarSections.map((section, i) => (
        <div key={section.title}>
          {section.items.map((item) => (
            <ListItem
              key={item.text}
              disablePadding
              component={Link}
              to={item.path}
              sx={{
                display: "block",
                textTransform: "capitalize",
                color:
                  location.pathname === item.path
                    ? "primary.main"
                    : "text.primary",
                backgroundColor:
                  location.pathname === item.path
                    ? localStorage.getItem("theme") === "dark"
                      ? grey[700]
                      : grey[400]
                    : null,
              }}>
              <ListItemButton
                sx={{
                  minHeight: 48,
                  px: 2.5,
                  justifyContent: "initial",
                }}>
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    justifyContent: "center",
                    mr: 3,
                  }}>
                  {item.icon && <item.icon />}
                </ListItemIcon>

                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          ))}

          {i !== sidebarSections.length - 1 && <Divider />}
        </div>
      ))}
    </List>
  );
};

export default SideBarTabs;
