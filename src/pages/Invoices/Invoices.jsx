import { Box, Toolbar, Typography } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { columns, rows } from "../../staticData/InvoicesData";
import PageHeader from "../../components/ui/pageHeader";

const Invoices = () => {
  return (
    <Box sx={{ height: 500, width: "100%" }}>
      <PageHeader title="Invoices" caption="Manage your invoices and their information" />
      <DataGrid
        checkboxSelection
        rows={rows}
        columns={columns}
        slots={{ toolbar: GridToolbar }}
        showToolbar
      />
    </Box>
  );
};

export default Invoices;
