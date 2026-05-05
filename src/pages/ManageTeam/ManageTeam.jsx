import React from "react";
// choose one
import { DataGrid } from "@mui/x-data-grid";
import { AlignHorizontalCenter, Margin } from "@mui/icons-material";
import { Box, Typography } from "@mui/material";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import SecurityIcon from "@mui/icons-material/Security";
import PersonIcon from "@mui/icons-material/Person";
import { clamp } from "@mui/x-data-grid/internals";
import PageHeader from "../../components/ui/pageHeader";

const ManageTeam = () => {
  const rows = [
    {
      id: 1,
      Name: "John Snow",
      Email: "john@example.com",
      Age: 28,
      Phone: "01012345678",
      Access: "admin",
    },
    {
      id: 2,
      Name: "Arya Stark",
      Email: "arya@example.com",
      Age: 22,
      Phone: "01123456789",
      Access: "user",
    },
    {
      id: 3,
      Name: "Tyrion Lannister",
      Email: "tyrion@example.com",
      Age: 35,
      Phone: "01234567890",
      Access: "manager",
    },
    {
      id: 4,
      Name: "Daenerys Targaryen",
      Email: "dany@example.com",
      Age: 30,
      Phone: "01098765432",
      Access: "admin",
    },
    {
      id: 5,
      Name: "Bran Stark",
      Email: "bran@example.com",
      Age: 18,
      Phone: "01187654321",
      Access: "user",
    },
    {
      id: 6,
      Name: "Cersei Lannister",
      Email: "cersei@example.com",
      Age: 40,
      Phone: "01276543210",
      Access: "manager",
    },
    {
      id: 7,
      Name: "Jaime Lannister",
      Email: "jaime@example.com",
      Age: 38,
      Phone: "01056473829",
      Access: "user",
    },
    {
      id: 8,
      Name: "Sansa Stark",
      Email: "sansa@example.com",
      Age: 25,
      Phone: "01119283746",
      Access: "admin",
    },
    {
      id: 9,
      Name: "Khal Drogo",
      Email: "drogo@example.com",
      Age: 33,
      Phone: "01291827364",
      Access: "manager",
    },
    {
      id: 10,
      Name: "Jorah Mormont",
      Email: "jorah@example.com",
      Age: 45,
      Phone: "01011223344",
      Access: "user",
    },
    {
      id: 11,
      Name: "Samwell Tarly",
      Email: "sam@example.com",
      Age: 29,
      Phone: "01122334455",
      Access: "user",
    },
    {
      id: 12,
      Name: "Petyr Baelish",
      Email: "baelish@example.com",
      Age: 42,
      Phone: "01233445566",
      Access: "admin",
    },
  ];
  const columns = [
    {
      field: "id",
      headerName: "ID",
      flex: 0.5,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "Name",
      headerName: "Name",
      flex: 1,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "Email",
      headerName: "Email",
      flex: 1,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "Age",
      headerName: "Age",
      flex: 0.5,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "Phone",
      headerName: "Phone",
      flex: 1,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "Access",
      headerName: "Access",
      flex: 0.5,
      align: "center",
      headerAlign: "center",
      renderCell: ({ value }) => {
        return (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "5px",
              p: "0.5rem",
              my: 1,
              backgroundColor: "red",
              borderRadius: "4px",

              backgroundColor:
                value === "admin"
                  ? "red"
                  : value === "manager"
                    ? "green"
                    : "blue",
            }}>
            {value === "admin" && <AdminPanelSettingsIcon fontSize="small" />}
            {value === "manager" && <SecurityIcon fontSize="small" />}
            {value === "user" && <PersonIcon fontSize="small" />}
            <Typography sx={{ fontSize: "14px" }}>{value}</Typography>
          </Box>
        );
      },
    },
  ];
  return (
    <Box sx={{ height: 500, width: "100%" }}>
      <PageHeader title="Manage Team" caption="Manage your team members and their permissions" />
      <DataGrid rows={rows} columns={columns} />
    </Box>
  );
};

export default ManageTeam;
