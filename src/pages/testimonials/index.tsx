import React from "react";
import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  useTheme,
  Fade,
} from "@mui/material";
import TestimonialHeaderIcon from "../../assets/icons/TestimonialHeaderICon";

const testimonials = [
  {
    quote:
      "Anurag consistently delivers reliable frontend solutions with clean architecture and strong ownership. His work on real-time features significantly improved collaboration quality.",
    author: "Engineering Lead",
    role: "Bluebash Consulting",
  },
  {
    quote:
      "From API integration to performance optimization, he ships production-ready React + TypeScript features while keeping code quality high and user experience smooth.",
    author: "Team Mentor",
    role: "Escalon Business Services",
  },
  {
    quote:
      "He is dependable in high-pressure scenarios and balances speed with engineering discipline, especially when working on communication and payment-heavy workflows.",
    author: "Product Stakeholder",
    role: "Healthcare Platform Team",
  },
];

export const Testimonials: React.FC = () => {
  const theme = useTheme();

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        px: { xs: 2, sm: 4 },
        backgroundColor: theme.palette.background.default,
      }}
    >
      {/* Header */}
      <Box textAlign="center" mb={10}>
        <Typography
          variant="h3"
          fontWeight={700}
          gutterBottom
          sx={{
            animation: "fadeInUp 0.6s ease both",
            color: theme.palette.text.primary,
          }}
        >
          Recommendations
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          maxWidth="600px"
          mx="auto"
        >
          What colleagues and clients say
        </Typography>
      </Box>

      {/* Testimonials Grid */}
      <Grid
        container
        spacing={4}
        justifyContent="center"
        sx={{
          maxWidth: "1200px",
          mx: "auto",
        }}
      >
        {testimonials.map((testimonial, index) => (
          <Grid
            key={testimonial.author}
            size={{ xs: 12, sm: 6, md: 4 }}
            sx={{
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Fade in timeout={600 + index * 200}>
              <Card
                elevation={3}
                sx={{
                  py: 2,
                  px: 2,
                  borderRadius: 4,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transition: "all 0.4s ease",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: theme.shadows[6],
                  },
                }}
              >
                <CardContent sx={{ p: 0 }}>
                  <Box component="span" color={theme.palette.primary.main}>
                    <TestimonialHeaderIcon />
                  </Box>

                  <Typography
                    variant="body1"
                    color="text.primary"
                    sx={{
                      fontStyle: "italic",
                      my: 3,
                      lineHeight: 1.6,
                    }}
                  >
                    “{testimonial.quote}”
                  </Typography>
                  <Box>
                    <Typography
                      variant="subtitle1"
                      fontWeight={600}
                      color={theme.palette.primary.main}
                    >
                      {testimonial.author}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {testimonial.role}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Fade>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};
