import { LineChart } from "@mui/x-charts/LineChart";
import PageHeader from "../../components/ui/pageHeader";
import { Box } from "@mui/material";

const xData = [1, 2, 3, 4, 5, 6];

function LineCharts({ isDashboard }) {
  return (
    <Box>
      <PageHeader title="Line Chart" subtitle="Line Chart" />
          <LineChart
      height={isDashboard ? 350 : 250}
      xAxis={[{ data: xData, label: "Time" }]}
      series={[
        {
          label: "Windows",
          data: [65, 70, 75, 72, 68, 74], // variation منطقي
        },
        {
          label: "Linux",
          data: [3, 4, 5, 4.5, 4, 3.8],
        },
        {
          label: "Android",
          data: [50, 55, 60, 65, 70, 75],
        },
        {
          label: "macOS",
          data: [16, 30, 17, 17.2, 16.8, 16],
        },
        {
          label: "iOS",
          data: [25, 26, 27, 28, 27.5, 44],
        },
      ]}
      slotProps={{
        legend: {
          direction: "row",
          position: { vertical: "bottom", horizontal: "middle" },
        },
      }}
    />
    </Box>
  );
}

export default LineCharts;
