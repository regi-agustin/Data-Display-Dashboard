import * as React from "react";
import { Badge, Avatar, Box } from "@mui/material";

export default function AvatarBadge() {

  const badges = [
  // Local demo data: an array of badge items.
  // Each item contains:
  //  - id: unique identifier used as React key
  //  - content: text to show inside the badge (can be emoji, text, or numbers)
  //  - img: avatar image URL
    { id: 1, content: "Jarvis!?", img: "https://www.shutterstock.com/image-vector/july-3-2023-vector-illustration-600nw-2326749515.jpg" },
    { id: 2, content: "Assemble", img: "https://www.speakeasy-news.com/wp-content/uploads/2025/02/SN_CaptainAmericaBNW_home.jpg" },
    { id: 3, content: "Avengers", img: "https://static.vecteezy.com/system/resources/previews/057/507/983/non_2x/chibi-thor-cute-superhero-illustration-art-free-vector.jpg" },
    { id: 4, content: "Smash!", img: "https://imgcdn.stablediffusionweb.com/2025/1/14/076344a9-cf03-4f32-8923-a76c93de8683.jpg" },
    { id: 5, content: "!!!", img: "https://static.vecteezy.com/system/resources/previews/057/507/969/non_2x/black-widow-character-art-free-vector.jpg" },
    { id: 6, content: "Wahh!", img: "https://m.media-amazon.com/images/I/61l0yTQmR9L._UF894,1000_QL80_.jpg" },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        gap: 3,
        flexWrap: "wrap",
        mt: 2,
      }}
    >
      {badges.map((b) => (
        // Use a stable key (id) for list rendering.
        <Badge
          key={b.id}
          badgeContent={
            <span
              style={{
                fontSize: "0.6rem",
                fontWeight: "bold",
                color: "white",
                padding: "2px 6px",
                borderRadius: "8px",
                backgroundColor: "#f50057", 
              }}
            >
              {b.content}
            </span>
          }
          overlap="circular"
          anchorOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
        >
          {/* Avatar displays the user's image. Alt text uses the id for accessibility. */}
          <Avatar
            src={b.img}
            alt={`User ${b.id}`}
            sx={{
              boxShadow: 2,
              width: 50, 
              height: 50,
              border: "1px solid white",
            }}
          />
        </Badge>
      ))}
    </Box>
  );
}
