import { Box, Toolbar, Typography } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { columns, rows} from "../../staticData/InvoicesData";
import PageHeader from "../../components/ui/pageHeader";


const Contacts = () => {

  return (
    <Box sx={{ height: 500, width: "100%"}}>
      <PageHeader title="Contacts" caption="Manage your contacts and their information" />
      <DataGrid
        rows={rows}
        columns={columns}
        slots={{ toolbar: GridToolbar }}
        showToolbar
      />
    </Box>
  );
};

export default Contacts;
