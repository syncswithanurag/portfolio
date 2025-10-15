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
      "I specialize in React 18+, Next.js 13/14, TypeScript, Redux/Zustand, React Query, Tailwind CSS, and shadcn/ui. I also have experience with Jest, React Testing Library, Git, and CI/CD pipelines.",
  },
  {
    question: "Can you work with our existing codebase?",
    answer:
      "Absolutely! I have extensive experience jumping into existing codebases, understanding architecture, and making improvements. I follow existing code patterns and style guides to maintain consistency.",
  },
  {
    question: "Do you work remotely or on-site?",
    answer:
      "I am open to both remote and hybrid arrangements. For remote work, I maintain regular communication through Slack, daily standups, and use tools like GitHub for code collaboration. On-site work depends on location.",
  },
  {
    question: "What is your typical availability?",
    answer:
      "I am available for full-time positions, contract work (part-time or full-time), and hourly consulting. For contracts, I prefer a minimum 3-month engagement to deliver meaningful value.",
  },
  {
    question: "Do you do backend development as well?",
    answer:
      "While my expertise is frontend, I have working knowledge of Node.js, Express, and REST/GraphQL APIs. I can handle full-stack tasks but prefer to focus on what I do best—frontend development.",
  },
  {
    question: "How do you ensure code quality?",
    answer:
      "I write unit tests with Jest and React Testing Library, use ESLint and Prettier for code consistency, follow SOLID principles, conduct peer code reviews, and maintain comprehensive documentation.",
  },
  {
    question: "What is your notice period?",
    answer:
      "For contract positions, I typically require 2-4 weeks notice. For full-time roles, this can be discussed during the interview process based on current commitments.",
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
