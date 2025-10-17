import * as React from "react";
import { Accordion, AccordionSummary, AccordionDetails, Typography } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

// FAQ component: renders a simple list of expandable items using Material UI's Accordion.
// Each item shows a question in the summary and the answer in the details.
export default function FAQ() {
  const faqs = [
    // faqs: local array of question/answer objects.
    { q: "Which component you found easiest and hardest to use?", a: "The easiest component to use was the Profile Card component because it was simple to customize with images, text, and buttons using Material-UI’s built-in features. The Table component was the hardest since it required additional setup for pagination, sorting, and organizing columns properly. It took more effort to make it functional and visually balanced compared to other components." },
    { q: "How these components can improve user experience in a real-world app?", a: "These components can improve user experience by making the interface more organized, interactive, and visually appealing. For instance, cards can display key information like user profiles or products in a clean, readable way, while tables allow users to browse and manage large sets of data efficiently. Together, they help create a smoother, more professional, and user-friendly experience that enhances both usability and engagement." },
  ];

  return (
    <div style={{ margin: "16px", width: "80%" }}>
      {faqs.map((f, i) => (
        <Accordion key={i}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>

          {/* Summary: displays the question */}
            <Typography variant="subtitle1">{f.q}</Typography>
          </AccordionSummary>
          
          {/* Details: displayed when the accordion panel is expanded */}
          <AccordionDetails>
            <Typography>{f.a}</Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
}
