const columns = [
  { field: "id", headerName: "id", flex: 1 },
  { field: "registrarId", headerName: "Registrar ID", flex: 1 },
  { field: "name", headerName: "Name", flex: 1 },
  { field: "age", headerName: "Age", type: "number", flex: 1 },
  { field: "address", headerName: "Address", flex: 1 },
  { field: "city", headerName: "City", flex: 1 },
  { field: "zip", headerName: "Zip Code", flex: 1 },
].map((column) => {
  column.align = "center";
  column.headerAlign = "center";
  return column;
});
const rows = [
  {
    id: 1,
    registrarId: 111,
    name: "Mostafa ahmed mohamed",
    age: 22,
    address: "Street 1",
    city: "Cairo",
    zip: "12345",
  },
  {
    id: 2,
    registrarId: 222,
    name: "Ali",
    age: 25,
    address: "Street 2",
    city: "Alex",
    zip: "54321",
  },
];

export { columns, rows };
