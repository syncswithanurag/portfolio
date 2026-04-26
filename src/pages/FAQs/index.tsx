import React from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const faqs = [
  {
    question: "What technologies are you most experienced with?",
    answer:
      "I primarily work with React, TypeScript, JavaScript (ES6+), Redux, Zustand, React Query, HTML5, and CSS3. I also use tooling such as Webpack, Babel, ESLint, Jest, and Storybook.",
  },
  {
    question: "Can you work with our existing codebase?",
    answer:
      "Absolutely! I have extensive experience jumping into existing codebases, understanding architecture, and making improvements. I follow existing code patterns and style guides to maintain consistency.",
  },
  {
    question: "Do you work remotely or on-site?",
    answer:
      "I am open to remote and hybrid opportunities. I am currently based in Sonipat, Haryana and have worked with distributed teams using GitHub, agile workflows, and async collaboration practices.",
  },
  {
    question: "What is your typical availability?",
    answer:
      "I am available for full-time positions, contract work (part-time or full-time), and hourly consulting. For contracts, I prefer a minimum 3-month engagement to deliver meaningful value.",
  },
  {
    question: "Do you do backend development as well?",
    answer:
      "My core strength is frontend engineering, but I regularly work with backend teams and APIs including REST and GraphQL. I am comfortable owning integration-heavy frontend features end-to-end.",
  },
  {
    question: "How do you ensure code quality?",
    answer:
      "I use ESLint, Jest, code reviews, and component-based architecture practices. I also focus on accessibility standards, performance profiling, and stable rollout of production features.",
  },
  {
    question: "What is your notice period?",
    answer:
      "I am open to discussing timelines based on role type and project requirements. For best coordination, I prefer defining onboarding timelines during final interview stages.",
  },
  {
    question: "Are you open to relocation?",
    answer:
      "I am open to discussing relocation for the right opportunity, particularly for roles with leading tech companies. This would depend on the location, role, and relocation support provided.",
  },
];

export const FAQ = () => {
  return (
    <Box component="section" sx={{ py: 10, bgcolor: "background.default" }}>
      <Box sx={{ textAlign: "center", mb: 8 }}>
        <Typography variant="h3" component="h2" gutterBottom>
          Frequently Asked Questions
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          maxWidth={600}
          mx="auto"
        >
          Common questions from recruiters and hiring managers
        </Typography>
      </Box>

      <Box maxWidth={800} mx="auto">
        {faqs.map((faq, index) => (
          <Accordion
            key={index}
            sx={{
              borderRadius: 3,
              mb: 2,
              border: 1,
              borderColor: "divider",
              "&:before": { display: "none" },
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls={`panel-${index}-content`}
              id={`panel-${index}-header`}
              sx={{ py: 2 }}
            >
              <Typography fontWeight="bold">{faq.question}</Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ py: 2 }}>
              <Typography color="text.secondary" lineHeight={1.7}>
                {faq.answer}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </Box>
  );
};
