import React from "react";
import { Box, Typography, Divider } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import theme from "./theme";

import ProfileCard from "./components/ProfileCard";
import UserList from "./components/UserList";
import AvatarBadge from "./components/AvatarBadge";
import UserTable from "./components/UserTable";
import FAQ from "./components/Accordion";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100vw",
          overflow: "auto",
          background: theme.palette.background.paper,
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: 800,
            p: 4,
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Typography variant="h4" gutterBottom color="secondary.main">
            Data Display Dashboard
          </Typography>
          <Divider sx={{ my: 3, width: "100%" }} />

          <Typography variant="h6" gutterBottom color="primary">
            Card
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "center", width: "100%" }}>
            <ProfileCard />
          </Box>
          <Divider sx={{ my: 3, width: "100%" }} />

          <Typography variant="h6" gutterBottom color="primary">
            List with Avatar
            
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "center", width: "100%", backgroundColor: "theme.palette.background.default" }}>
            <UserList />
          </Box>
          <Divider sx={{ my: 3, width: "100%" }} />

          <Typography variant="h6" gutterBottom color="primary">
            Avatar Badge
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "center", width: "100%" }}>
            <AvatarBadge />
          </Box>
          <Divider sx={{ my: 3, width: "100%" }} />

          <Typography variant="h6" gutterBottom color="primary">
            Table
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "center", width: "100%" }}>
            <UserTable />
          </Box>
          <Divider sx={{ my: 3, width: "100%" }} />

          <Typography variant="h6" gutterBottom color="primary">
            Accordions
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "center", width: "100%" }}>
            <FAQ />
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
