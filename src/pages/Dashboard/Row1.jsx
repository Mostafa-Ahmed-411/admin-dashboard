import * as React from "react";
import { Box, Grid, Typography } from "@mui/material";
import { PieChart } from "@mui/x-charts/PieChart";
import { useDrawingArea } from "@mui/x-charts/hooks";
import { styled } from "@mui/material/styles";
import Raw1Card from "./Row1Card";
// icons
import EmailIcon from "@mui/icons-material/Email";
import PointOfSaleIcon from "@mui/icons-material/PointOfSale";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import TrafficIcon from "@mui/icons-material/Traffic";
import { chartsAxisHighlightClasses } from "@mui/x-charts";
export default function InfoBoxWithChart() {
  const cards = [
    {
      id: 1,
      icon: <EmailIcon />,
      title: "12,361",
      subtitle: "Emails Sent",
      increase: "+14%",
      pieChart: undefined,
    },
    {
      id: 2,
      icon: <PointOfSaleIcon />,
      title: "12,222",
      subtitle: "Sales Obtained",
      increase: "+12%",
      pieChart: undefined,
    },
    {
      id: 3,
      icon: <PersonAddIcon />,
      title: "32,123",
      subtitle: "New Clients",
      increase: "+12%",
      pieChart: undefined,
    },
    {
      id: 4,
      icon: <TrafficIcon />,
      title: "25,234",
      subtitle: "Traffic Received",
      increase: "+43%",
      pieChart: undefined,
    },
  ];
  const pieChartsData = [
    [
      { value: 5, label: "A" },
      { value: 1, label: "B" },
      { value: 2, label: "C" },
      { value: 20, label: "D" },
    ],
    [
      { value: 61, label: "A" },
      { value: 82, label: "B" },
      { value: 12, label: "C" },
      { value: 14, label: "D" },
    ],
    [
      { value: 3, label: "A" },
      { value: 5, label: "B" },
      { value: 12, label: "C" },
      { value: 7, label: "D" },
    ],
    [
      { value: 10, label: "A" },
      { value: 51, label: "B" },
      { value: 8, label: "C" },
      { value: 6, label: "D" },
    ],
  ];

  return (
    <Grid container spacing={2} sx={{ py: 1 }}>
      {cards.map((item, index) => (
        <Grid size={{ xs: 12, sm: 6, md: 3 }} key={item.id}>
          <Raw1Card
            icon={item.icon}
            title={item.title}
            subtitle={item.subtitle}
            increase={item.increase}
            pieChartData={pieChartsData[index]}
          />
        </Grid>
      ))}
    </Grid>
  );
}
