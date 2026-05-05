import React from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import MenuItem from "@mui/material/MenuItem";
import Button from "@mui/material/Button";
import { useForm } from "react-hook-form";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import PageHeader from "../../components/ui/pageHeader";

const Data = [
  {
    value: "Admin",
    label: "Admin",
  },
  {
    value: "Manager",
    label: "Manager",
  },
  {
    value: "User",
    label: "User",
  },
];
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^\+?[0-9]{10,15}$/;

const ProfileForm = () => {
  const [open, setOpen] = React.useState(false);
  const handleClick = () => {
    setOpen(true);
  };

  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }

    setOpen(false);
  };

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("data", data);
    handleClick();
  };

  return (
    <Box
      onSubmit={handleSubmit(onSubmit)}
      component="form"
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 4,
      }}
      noValidate
      autoComplete="off">
      <PageHeader title="Profile Form" caption="Manage your profile information" />
      <Stack
        direction="row"
        spacing={2}
        sx={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)" }}>
        <TextField
          {...register("firstName", { required: true, minLength: 5 })}
          error={Boolean(errors.firstName)}
          helperText={
            errors.firstName ? "Please enter your first name" : undefined
          }
          id="filled-basic"
          label="First Name"
          variant="filled"
        />
        <TextField
          {...register("lastName", { required: true })}
          error={Boolean(errors.lastName)}
          helperText={
            errors.lastName ? "Please enter your last name" : undefined
          }
          id="filled-basic"
          label="Last Name"
          variant="filled"
        />
      </Stack>
      <TextField
        {...register("email", { required: true, pattern: emailRegex })}
        error={Boolean(errors.email)}
        // helperText={errors.email ? "Please enter a valid email" : undefined}
        helperText={errors.email ? "Please enter a valid email" : undefined}
        id="filled-basic"
        label="Email"
        variant="filled"
      />
      <TextField
        {...register("phone", { required: true, pattern: phoneRegex })}
        error={Boolean(errors.phone)}
        helperText={
          errors.phone ? "Please enter a valid phone number" : undefined
        }
        id="filled-basic"
        label="Contact Number"
        variant="filled"
      />
      <TextField
        {...register("address1", { required: true })}
        error={Boolean(errors.address1)}
        helperText={errors.address1 ? "Please enter your address" : undefined}
        id="filled-basic"
        label="Address 1"
        variant="filled"
      />
      <TextField
        {...register("address2", { required: true })}
        error={Boolean(errors.address2)}
        helperText={errors.address2 ? "Please enter your address" : undefined}
        id="filled-basic"
        label="Address 2"
        variant="filled"
      />

      <TextField
        id="filled-select-currency"
        select
        label="Role"
        defaultValue="User"
        variant="filled">
        {Data.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>
      <Box sx={{ textAlign: "right" }}>
        <Button
          type="submit"
          variant="contained"
          // type="submit"
          sx={{
            textTransform: "capitalize",
            fontSize: "14px",
            variant: "contained",
          }}>
          create new user
        </Button>
      </Box>

      <Snackbar anchorOrigin={{ vertical: "top", horizontal: "right" }}
      open={open} autoHideDuration={3000}>
        <Alert
          onClose={handleClose}
          severity="success"
          variant="filled"
          sx={{ width: "100%" }}>
          This is a success Alert inside a Snackbar!
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ProfileForm;
