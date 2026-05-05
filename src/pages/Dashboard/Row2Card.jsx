import React from "react";
import { Stack, Box, Typography  , useTheme } from "@mui/material";
import Button from "@mui/material/Button";

const Row2Card = ({ title, name, date, salary }) => {
  const theme = useTheme();
  return (
    <Stack
      direction={"row"}
      alignItems={"center"}
      width={"100%"}
      p={0}
      mb={3}
      bgcolor={theme.palette.background.paper}
      spacing={2}>
      <Box textAlign={"start"} p={0} flex={1} minWidth={0}>
        <Typography
          variant="body2"
          fontWeight={"bold"}
          sx={{ width: "max-content" }}>
          {title || "Online Cart"}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            // width: "max-content",
            whiteSpace: "nowrap",

            overflow: "hidden",
            textOverflow: "ellipsis",
            cursor: "pointer",
          }}>
          {name.split(" ").slice(0, 2).join(" ")}
        </Typography>
      </Box>
      <Typography
        variant="body2"
        flex={1}
        sx={{
          width: "max-content",
          textAlign: "center",
          borderRadius: 1,
          p: 0.5,
        }}>
        {date || "1-1-2023"}
      </Typography>
      <Button variant="contained" endIcon={"$"}>
        {salary || "5000"}
      </Button>
    </Stack>
  );
};

export default Row2Card;
