import React, { useState } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
} from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import RemoveRoundedIcon from "@mui/icons-material/RemoveRounded";

const faqs = [
  {
    question: "What kind of projects do you usually work on?",
    answer:
      "I primarily build modern web applications and frontend platforms using React and TypeScript. Most of my work focuses on scalable UI systems, performance, accessibility, and product experiences used by real customers.",
  },
  {
    question: "Are you available for freelance or contract projects?",
    answer:
      "Yes, I am open to freelance, contract, and full-time opportunities. I usually align on scope, timeline, and communication rhythm early so deliveries stay predictable and transparent.",
  },
  {
    question: "Can you work with an existing codebase?",
    answer:
      "Absolutely. I am comfortable onboarding into mature codebases, understanding existing architecture, and shipping improvements without disrupting current product workflows.",
  },
  {
    question: "How do you handle deadlines and project communication?",
    answer:
      "I break work into milestones, share regular updates, and raise risks early. This approach keeps stakeholders informed and helps ensure delivery timelines are realistic and consistent.",
  },
  {
    question: "Do you focus only on frontend, or full-stack as well?",
    answer:
      "My core strength is frontend engineering, but I collaborate closely with backend teams and APIs every day. I can own end-to-end frontend delivery, including integration, testing, and production readiness.",
  },
  {
    question: "How can I contact you for opportunities or collaborations?",
    answer:
      "You can reach out through the contact section on this portfolio. Share a short project or role brief, and I will get back with availability, fit, and next steps.",
  },
];

export const FAQ = () => {
  const [expandedPanel, setExpandedPanel] = useState<string>("panel-1");

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 11 },
        px: { xs: 2, md: 3 },
        bgcolor: "action.hover",
      }}
    >
      <Box
        sx={{
          maxWidth: 980,
          mx: "auto",
          bgcolor: "#fff",
          borderRadius: { xs: 4, md: "28px" },
          px: { xs: 3, sm: 5, md: 8 },
          py: { xs: 4, sm: 5, md: 6 },
          boxShadow: "0 18px 42px rgba(15, 23, 42, 0.05)",
        }}
      >
        <Typography
          component="h2"
          sx={{
            fontSize: { xs: "2rem", md: "2.25rem" },
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            fontWeight: 700,
            color: "#111827",
            textAlign: "center",
            mb: 1.75,
          }}
        >
          Frequently Asked Questions
        </Typography>
        <Typography
          sx={{
            color: "#374151",
            fontSize: { xs: "1rem", md: "1.08rem" },
            lineHeight: 1.7,
            maxWidth: 760,
            textAlign: "center",
            mx: "auto",
            mb: { xs: 3, md: 4 },
          }}
        >
          A quick overview of common questions about my work style, project
          experience, and collaboration preferences.
        </Typography>

        {faqs.map((faq, index) => (
          <Accordion
            key={index}
            disableGutters
            square
            elevation={0}
            expanded={expandedPanel === `panel-${index}`}
            onChange={(_, isExpanded) =>
              setExpandedPanel(isExpanded ? `panel-${index}` : "")
            }
            sx={{
              bgcolor: "transparent",
              borderBottom: "1px solid #e7e7ee",
              "&:before": { display: "none" },
              "&.Mui-expanded": { my: 0 },
            }}
          >
            <AccordionSummary
              expandIcon={
                <Box
                  sx={{
                    width: 30,
                    height: 30,
                    borderRadius: "50%",
                    bgcolor: "#0f173a",
                    color: "#fff",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  {expandedPanel === `panel-${index}` ? (
                    <RemoveRoundedIcon sx={{ fontSize: 18 }} />
                  ) : (
                    <AddRoundedIcon sx={{ fontSize: 18 }} />
                  )}
                </Box>
              }
              aria-controls={`panel-${index}-content`}
              id={`panel-${index}-header`}
              sx={{
                minHeight: { xs: 70, md: 78 },
                px: 0,
                py: 0.75,
                "& .MuiAccordionSummary-content": {
                  my: 0,
                },
                "&.Mui-expanded": {
                  minHeight: { xs: 70, md: 78 },
                },
                "& .MuiAccordionSummary-expandIconWrapper": {
                  mr: 2.25,
                },
              }}
            >
              <Typography
                sx={{
                  fontSize: { xs: "1.05rem", md: "1.1rem" },
                  fontWeight: 600,
                  color: "#111827",
                  lineHeight: 1.35,
                }}
              >
                {faq.question}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ px: 0, pb: 4, pt: 0 }}>
              <Typography
                sx={{
                  color: "#4b5563",
                  lineHeight: 1.7,
                  fontSize: "1rem",
                  maxWidth: 720,
                }}
              >
                {faq.answer}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </Box>
  );
};
