import { Grid, Typography, Box, Paper, useTheme } from "@mui/material";
import React from "react";

import { PieChart } from "@mui/x-charts/PieChart";
import { useDrawingArea } from "@mui/x-charts/hooks";
import { styled } from "@mui/material/styles";
import { BarChart } from "@mui/x-charts/BarChart";
import Geography from "../geography/Geography";

export const dataset = [
  {
    london: 59,
    paris: 57,
    newYork: 86,
    seoul: 21,
    month: "Jan",
  },
  {
    london: 50,
    paris: 52,
    newYork: 78,
    seoul: 28,
    month: "Feb",
  },
  {
    london: 47,
    paris: 53,
    newYork: 106,
    seoul: 41,
    month: "Mar",
  },
  {
    london: 54,
    paris: 56,
    newYork: 92,
    seoul: 73,
    month: "Apr",
  },
];

export function valueFormatter(value) {
  return `${value}mm`;
}

const chartSetting = {
  yAxis: [
    {
      label: "Cost (EG)",
      width: 40,
    },
  ],
  series: [{ dataKey: "seoul", label: "monthly Expense", valueFormatter }],
  height: 250,
  margin: { left: 1 },
};

const StyledText = styled("text")(({ theme }) => ({
  fill: theme.palette.text.primary,
  textAnchor: "middle",
  dominantBaseline: "central",
  fontSize: 14,
}));
function PieCenterLabel({ children }) {
  const { width, height, left, top } = useDrawingArea();
  return (
    <StyledText x={left + width / 2} y={top + height / 2}>
      {children}
    </StyledText>
  );
}

const pieChartData = [
  { value: 5, label: "A" },
  { value: 1, label: "B" },
];

const Row3 = () => {
  const [tickPlacement, setTickPlacement] = React.useState("middle");
  const [tickLabelPlacement, setTickLabelPlacement] = React.useState("middle");

  const CategoryTypography = ({ categoryTitle }) => {
    return (
      <Typography
        color={theme.palette.secondary.main}
        fontWeight={"bold"}
        variant="h6"
        mb={2}>
        {categoryTitle}
      </Typography>
    );
  };

  const theme = useTheme();
  return (
    <Grid container spacing={2} sx={{ display: "flex", alignItems: "stretch" }}>
      <Grid
        item
        size={{ xs: 12, md: 4 }}
        sx={{ border: "1px solid red", borderRadius: 2, p: 2 }}>
        <CategoryTypography categoryTitle="Campaign" />
        <PieChart
          width={200}
          height={200}
          series={[
            {
              data: pieChartData,
              innerRadius: "50%",
              outerRadius: "60%",
            },
          ]}
          sx={{
            "& .MuiChartsLegend-root": {
              display: "none",
            },
          }}>
          {/* <PieCenterLabel>{"increase"}</PieCenterLabel> */}
        </PieChart>
        <Box textAlign={"center"}>
          <Typography
            color={theme.palette.main}
            fontWeight={"bold"}
            variant="body2">
            {"699,321"}
          </Typography>
          <Typography color={theme.palette.main} variant="body2">
            {"Total Revenue Generated"}
          </Typography>
        </Box>
      </Grid>
      {/* ====================================================*/}
      <Grid
        item
        size={{ xs: 12, md: 4 }}
        sx={{ border: "1px solid red", borderRadius: 2, p: 2 }}>
        <CategoryTypography categoryTitle="Sales Quantity" />
        <Box textAlign={"center"} width={"100%"}>
          <BarChart
            dataset={dataset}
            xAxis={[{ dataKey: "month", tickPlacement, tickLabelPlacement }]}
            {...chartSetting}
          />
        </Box>
      </Grid>
      {/* ====================================================*/}
      <Grid
        item
        size={{ xs: 12, md: 4 }}
        sx={{
          border: "1px solid red",
          borderRadius: 2,
          p: 2,
          display: "flex",
          flexDirection: "column",
        }}>
        <CategoryTypography categoryTitle="Geography Based Traffic" />

        <Box width="100%" flexGrow={1} minHeight={250}>
          <Geography />
        </Box>
      </Grid>
    </Grid>
  );
};

export default Row3;
