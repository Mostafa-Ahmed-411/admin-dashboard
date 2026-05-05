import { Box, Typography } from "@mui/material";
import { PieChart } from "@mui/x-charts/PieChart";
import { useDrawingArea } from "@mui/x-charts/hooks";
import { styled } from "@mui/material/styles";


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
function Raw1Card({ title, subtitle, increase , icon , pieChartData }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "stretch",
        justifyContent: "space-between",
        p: 1,
        gap: 2,
        borderRadius: 2,
        boxShadow: 3,
        bgcolor: "rgba(255, 255, 255, 0.13)",
        height: "100%",
      }}>
      {/* LEFT */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}>
          {icon}
        <Typography variant="body2">{title}</Typography>
        <Typography variant="body1">{subtitle}</Typography>
      </Box>

      {/* RIGHT */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
        }}>
        <PieChart
          width={80}
          height={80}
          series={[{ data: pieChartData, innerRadius: 25 }]}
          sx={{
            "& .MuiChartsLegend-root": {
              display: "none",
            },
          }}>
          <PieCenterLabel>{increase}</PieCenterLabel>
        </PieChart>

        <Typography variant="body2">{increase}</Typography>
      </Box>
    </Box>
  );
}

export default Raw1Card;