import * as React from "react";
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  TableSortLabel, TablePagination, Paper
} from "@mui/material";

// createData: helper to build row objects with consistent shape.
function createData(name, role, email) {
  return { name, role, email };
}

// rows: static demo dataset of users for the table.
const rows = [
  createData("Robert Downey Jr.", "Iron Man", "ironman@gmail.com"),
  createData("Chris Evans", "Captain America", "captainamerica@gmail.com"),
  createData("Chris Hemsworth", "Thor", "thor@gmail.com"),
  createData("Mark Ruffalo", "Hulk", "hulk@gmail.com"),
  createData("Scarlett Johansson", "Black Widow", "blackwidow@gmail.com"),
  createData("Jeremy Renner", "Hawkeye", "hawkeye@gmail.com"),

];

// UserTable component:
// - Demonstrates a sortable, paginated table using Material UI.
// - Supports sorting by columns (name, role, email) and client-side pagination.
export default function UserTable() {
  const [orderBy, setOrderBy] = React.useState("name");
  // order: sort direction, "asc" or "desc"
  const [order, setOrder] = React.useState("asc");
  // page: current pagination page index (zero-based)
  const [page, setPage] = React.useState(0);
  // rowsPerPage: how many rows to show per page
  const [rowsPerPage, setRowsPerPage] = React.useState(3);

  // handleSort: toggles sort direction for the clicked column and sets the active column.
  // If the same column is clicked while currently ascending, it will flip to descending, and vice versa.
  const handleSort = (property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  // sortedRows: copy and sort the rows array based on current order and orderBy.
  // localeCompare is used for string comparison to handle alphabetical ordering.
  const sortedRows = [...rows].sort((a, b) =>
    order === "asc"
      ? a[orderBy].localeCompare(b[orderBy])
      : b[orderBy].localeCompare(a[orderBy])
  );

  // Render table inside a Paper container with pagination controls.
  return (
    <Paper sx={{ width: "80%", m: 2, overflow: "hidden" }}>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              {/* Render sortable headers for each column */}
              {["name", "role", "email"].map((col) => (
                <TableCell key={col}>
                  <TableSortLabel
                    active={orderBy === col} // highlight the currently sorted column
                    direction={order} // show current sort direction
                    onClick={() => handleSort(col)} // toggle sort when clicked
                  >
                    {col.toUpperCase()}
                  </TableSortLabel>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {/* Slice the sorted rows for the current page and render visible rows */}
            {sortedRows
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row) => (
                // Use a stable key; here name is unique in demo data
                <TableRow key={row.name}>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.role}</TableCell>
                  <TableCell>{row.email}</TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* TablePagination: controls for changing page and rows per page */}
      <TablePagination
        rowsPerPageOptions={[3, 6]}
        component="div"
        count={rows.length} // total number of rows (for page calculations)
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={(e, newPage) => setPage(newPage)} // update current page
        onRowsPerPageChange={(e) => {
          // When rowsPerPage changes, reset to first page to avoid out-of-range pages.
          setRowsPerPage(parseInt(e.target.value, 10));
          setPage(0);
        }}
      />
    </Paper>
  );
}
