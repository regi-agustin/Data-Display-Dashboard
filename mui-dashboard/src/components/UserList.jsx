import * as React from "react";
import {
  List,
  ListItem,
  ListItemAvatar,
  Avatar,
  ListItemText,
  Divider,
  Box,
} from "@mui/material";

export default function UserList() {
  const users = [
    // Static list of users for demo purposes.
    // In a real app this would typically come from props or fetched data.
    { name: "Robert Downey Jr.", role: "Iron Man", img:"https://media.themoviedb.org/t/p/w235_and_h235_face/5qHNjhtjMD4YWH3UP0rm4tKwxCL.jpg"},
    { name: "Chris Evans", role: "Captain America", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdRWkPm8n52LlE8T8qLO6AlhWuRidquhMieQ&s" },
    { name: "Chris Hemsworth", role: "Thor", img:"https://www.brainandlife.org/contentassets/287e2a692b9d4b818ce5df31a9858f6f/19ffu1/" },
    { name: "Mark Ruffalo", role: "Hulk", img:"https://m.media-amazon.com/images/M/MV5BM2JiYzA0ZGItNmFhYy00MjIyLWEwN2QtMzRmNDUyNjNiZjBiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
    { name: "Scarlett Johansson", role: "Black Widow", img:"https://media.allure.com/photos/685302b2b37874fbbbb39bcd/1:1/w_2539,h_2539,c_limit/scarlett%20johansson%20makeup.jpg" },
    { name: "Jeremy Renner", role: "Hawkeye", img:"https://m.media-amazon.com/images/M/MV5BOTk2NDc2ODgzMF5BMl5BanBnXkFtZTcwMTMzOTQ4Nw@@._V1_FMjpg_UX1000_.jpg" },
  ];

  // Split users into two equal-ish columns for side-by-side display.
  // Using slice here keeps the logic simple and deterministic.
  const firstColumn = users.slice(0, 3);
  const secondColumn = users.slice(3, 6);

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        gap: 8,
        flexWrap: "wrap",
      }}
    >
      {/* Left Column */}
      <List sx={{ width: 250, color: "secondary.main" }}>
        {firstColumn.map((u, i) => (
          <React.Fragment key={u.name + i}>
            <ListItem>
              <ListItemAvatar>
                <Avatar src={u.img} alt={u.name}>{u.name[0]}</Avatar>
              </ListItemAvatar>
              <ListItemText primary={u.name} secondary={u.role} />
            </ListItem>
          </React.Fragment>
        ))}
      </List>

      {/* Right Column */}
      <List sx={{ width: 250, color: "secondary.main" }}>
        {secondColumn.map((u, i) => (
          <React.Fragment key={u.name + i}>
            <ListItem>
              <ListItemAvatar>
                <Avatar src={u.img} alt={u.name}>{u.name[0]}</Avatar>
              </ListItemAvatar>
              <ListItemText primary={u.name} secondary={u.role} />
            </ListItem>
          </React.Fragment>
        ))}
      </List>
    </Box>
  );
}
