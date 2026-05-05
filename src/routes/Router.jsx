import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import  ManageTeam  from "../pages/ManageTeam/ManageTeam";
import Contacts  from "../pages/Contacts/Contacts";
import Calendar  from "../pages/Calendar/Calendar";


const router = createBrowserRouter([
  { path: "/", element: <Contacts /> },
  { path: "/manageTeam", element: <ManageTeam /> },
  { path: "invoices", element: <Invoices /> },
  { path: "/contacts", element: <Contacts /> },
  { path: "/calendar", element: <Calendar /> },
]);

export default router;
