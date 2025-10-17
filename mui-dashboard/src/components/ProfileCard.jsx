import * as React from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  CardActions,
  Button,
  Box,
} from "@mui/material";
// ProfileCard component:
// - Demonstrates a typical user/profile card layout using Material UI Card primitives.
// - Shows an image at the top, title and description content, and action buttons.
export default function ProfileCard() {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "10vh", 
      }}
    >
      <Card
        sx={{
          maxWidth: 360,
          borderRadius: 4,
          boxShadow: 4,
          overflow: "hidden",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
          "&:hover": {
            transform: "translateY(-6px)",
            boxShadow: 8,
          },
          m: 2,
        }}
      >
        <CardMedia
        component="img"
        image="https://static0.srcdn.com/wordpress/wp-content/uploads/2023/03/the-original-avengers-in-2012-mcu.jpg"
        alt="Profile"
        sx={{
          width: "100%",
          height: "auto",
          objectFit: "contain",
        }}
      />
        <CardContent>
          <Typography variant="h5" fontWeight="bold" color="secondary" gutterBottom>
            Original Avengers
          </Typography>
          <Typography variant="body1" color="text.secondary">
            The original six Avengers from the Marvel Cinematic Universe (MCU) are Iron Man, Captain America, Thor, Hulk, Black Widow, and Hawkeye.
          </Typography>
        </CardContent>

        <CardActions sx={{ justifyContent: "space-between", px: 2, pb: 2 }}>
          <Button variant="contained" color="primary">
            Follow
          </Button>
          <Button variant="contained" color="secondary">
            Message
          </Button>
        </CardActions>
      </Card>

      
    
    </Box>
  );
}
