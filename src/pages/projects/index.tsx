import React from "react";
import {
  Box,
  Typography,
  Grid,
  Chip,
  Button,
  Stack,
  CardMedia,
  useTheme,
} from "@mui/material";
import { Link } from "react-router-dom";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

const projects = [
  {
    id: "ecommerce-platform",
    title: "E-Commerce Platform",
    client: "TechMart Solutions",
    year: "2024",
    challenge:
      "Build a scalable e-commerce platform handling 10K+ products with real-time inventory and payment processing.",
    solution:
      "Developed with React 18, TypeScript, Redux Toolkit for state management, and integrated Stripe. Implemented virtualization for product lists and optimistic UI updates.",
    results:
      "40% faster page loads, 99.9% uptime, processed $2M+ in first quarter",
    image: null,
    tags: ["React", "TypeScript", "Redux"],
  },
  {
    id: "saas-dashboard",
    title: "SaaS Dashboard Application",
    client: "DataFlow Analytics",
    year: "2024",
    challenge:
      "Create an enterprise dashboard with real-time data visualization, complex filtering, and role-based access control.",
    solution:
      "Built with Next.js 14, React Query for data fetching, Recharts for visualizations, and shadcn/ui components. Implemented SSR for initial load performance.",
    results:
      "50% reduction in load time, supports 5K+ concurrent users, 95% user satisfaction",
    image: null,
    tags: ["Next.js", "React Query", "Charts"],
  },
  {
    id: "healthcare-portal",
    title: "Healthcare Portal",
    client: "MediCare Connect",
    year: "2023",
    challenge:
      "Develop HIPAA-compliant patient portal with appointment scheduling, medical records, and telemedicine features.",
    solution:
      "Created secure React application with Auth0 integration, encrypted data storage, accessibility compliance (WCAG 2.1 AA), and responsive design for all devices.",
    results:
      "10K+ active users, 4.8/5 app store rating, 30% reduction in support calls",
    image: null,
    tags: ["React", "Security", "Accessibility"],
  },
];

export const Projects = () => {
  const theme = useTheme();

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: "background.default",
      }}
    >
      {/* Header */}
      <Box textAlign="center" mb={10} sx={{ animation: "slideUp 0.6s ease" }}>
        <Typography variant="h3" fontWeight={700} mb={2}>
          Featured Projects
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ maxWidth: 600, mx: "auto", lineHeight: 1.6 }}
        >
          Real-world applications built with the modern React ecosystem
        </Typography>
      </Box>

      {/* Projects List */}
      <Stack spacing={16} sx={{ maxWidth: 1200, mx: "auto" }}>
        {projects.map((project, index) => (
          <Grid
            key={project.id}
            container
            spacing={6}
            alignItems="center"
            direction={index % 2 === 1 ? "row-reverse" : "row"}
          >
            {/* Image Section */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: 6,
                  aspectRatio: "1 / 1",
                  "& img": {
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.7s ease",
                  },
                  "&:hover img": {
                    transform: "scale(1.05)",
                  },
                }}
              >
                <CardMedia
                  component="img"
                  src={project.image ?? "https://picsum.photos/200/300"}
                  alt={project.title}
                />
              </Box>
            </Grid>

            {/* Content Section */}
            <Grid size={{ xs: 12, md: 6 }}>
              {/* Tags */}
              <Stack direction="row" spacing={1} mb={2} flexWrap="wrap">
                {project.tags.map((tag) => (
                  <Chip
                    key={tag}
                    label={tag}
                    variant="outlined"
                    sx={{
                      borderColor: theme.palette.primary.main,
                      bgColor: theme.palette.primary.light,
                      color: theme.palette.primary.main,
                      fontWeight: 500,
                      borderRadius: "999px",
                    }}
                  />
                ))}
              </Stack>

              {/* Title & Info */}
              <Typography variant="h4" fontWeight={700} mb={0.5}>
                {project.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={4}>
                {project.client} · {project.year}
              </Typography>

              {/* Challenge / Solution / Results */}
              <Stack spacing={3} mb={5}>
                <Box>
                  <Typography variant="subtitle1" fontWeight={700} mb={1}>
                    Challenge
                  </Typography>
                  <Typography color="text.secondary">
                    {project.challenge}
                  </Typography>
                </Box>

                <Box>
                  <Typography variant="subtitle1" fontWeight={700} mb={1}>
                    Solution
                  </Typography>
                  <Typography color="text.secondary">
                    {project.solution}
                  </Typography>
                </Box>

                <Box>
                  <Typography variant="subtitle1" fontWeight={700} mb={1}>
                    Results
                  </Typography>
                  <Typography color="primary" fontWeight={600}>
                    {project.results}
                  </Typography>
                </Box>
              </Stack>

              {/* Button */}
              <Button
                component={Link}
                to={`/projects/${project.id}`}
                variant="outlined"
                sx={{
                  borderRadius: "999px",
                  textTransform: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1,
                  fontWeight: 600,
                  // "&:hover svg": {
                  //   transform: "translate(4px, -4px)",
                  // },
                }}
              >
                View Case Study
                <OpenInNewIcon />
              </Button>
            </Grid>
          </Grid>
        ))}
      </Stack>

      {/* Animations */}
      <style>
        {`
          @keyframes slideUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </Box>
  );
};
