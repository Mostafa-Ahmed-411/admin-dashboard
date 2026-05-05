import * as React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Slider from "@mui/material/Slider";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import { PieChart } from "@mui/x-charts/PieChart";
import { mobileAndDesktopOS, valueFormatter } from "./webUsageStats";
import PageHeader from "../../components/ui/pageHeader";
function PieCharts() {
  const [radius, setRadius] = React.useState(50);
  const [itemNb, setItemNb] = React.useState(5);
  const [skipAnimation, setSkipAnimation] = React.useState(false);

  return (
    <Box sx={{ width: "100%" }}>
      <PageHeader
        title="Pie Chart"
        caption="Visualize your data in a pie chart"
      />
      <PieChart
        height={300}
        width={300}
        series={[
          {
            data: mobileAndDesktopOS.slice(0, itemNb),
            innerRadius: radius,
            arcLabel: (params) => params.label ?? "",
            arcLabelMinAngle: 20,
            valueFormatter,
          },
        ]}
        skipAnimation={skipAnimation}
        slotProps={{
          legend: {
            direction: "row", // العناصر جنب بعض
            position: {
              vertical: "bottom", // تحت الشارت
              horizontal: "middle", // في النص
            },
            padding: 20,
          },
        }}
      />
    </Box>
  );
}

export default PieCharts;
