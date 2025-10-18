import { useParams, Link as RouterLink } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
  Grid,
  useTheme,
} from "@mui/material";
import { ArrowBack, OpenInNew, GitHub } from "@mui/icons-material";

const projectsData = {
  "ecommerce-platform": {
    title: "E-Commerce Platform",
    client: "RetailTech Inc.",
    year: "2024",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    tags: ["React 18", "TypeScript", "Redux Toolkit", "Tailwind CSS"],
    overview:
      "A modern e-commerce platform built with React 18 and TypeScript, featuring real-time inventory management, secure payment integration, and a responsive design system.",
    challenge:
      "The client needed a high-performance e-commerce solution that could handle 10,000+ concurrent users while maintaining sub-2s page load times. The existing platform was monolithic and difficult to scale.",
    solution:
      "Implemented a micro-frontend architecture using React 18 with server-side rendering for critical pages. Utilized Redux Toolkit for state management and implemented code-splitting to reduce initial bundle size by 60%.",
    results: [
      "40% improvement in page load times",
      "99.9% uptime during peak shopping seasons",
      "35% increase in conversion rate",
      "Reduced infrastructure costs by 25%",
    ],
    features: [
      "Real-time inventory synchronization",
      "Advanced product filtering and search",
      "Secure payment gateway integration (Stripe)",
      "Responsive design for mobile and desktop",
      "Admin dashboard with analytics",
      "Multi-language support",
    ],
    technologies: [
      "React 18 with TypeScript",
      "Redux Toolkit for state management",
      "React Query for server state",
      "Tailwind CSS for styling",
      "Vite for build tooling",
      "Stripe API integration",
      "Jest & React Testing Library",
    ],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example",
  },
};

const sectionSx = {
  py: { xs: 8, md: 12 },
};
const containerSx = {
  maxWidth: "1200px",
  mx: "auto",
  px: { xs: 2, sm: 3, md: 4 },
};

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const project = id ? projectsData[id as keyof typeof projectsData] : null;
  const theme = useTheme();

  if (!project) {
    return (
      <Box
        minHeight="100vh"
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <Box textAlign="center">
          <Typography variant="h4" fontWeight={700} mb={3}>
            Project not found
          </Typography>
          <Button variant="contained" component={RouterLink} to="/projects">
            Back to Projects
          </Button>
        </Box>
      </Box>
    );
  }

  return (
    <Box minHeight="100vh">
      {/* Hero Section */}
      <Box
        sx={{
          pt: { xs: 12, md: 16 },
          pb: { xs: 8, md: 10 },
          bgcolor: "action.hover",
        }}
      >
        <Container sx={containerSx}>
          <Button
            component={RouterLink}
            to="/projects"
            startIcon={<ArrowBack />}
            sx={{
              mb: 3,
              color: "text.secondary",
              textTransform: "none",
              fontSize: 14,
              "&:hover": { color: "primary.main" },
            }}
          >
            Back to Projects
          </Button>

          {/* Tags */}
          <Stack direction="row" flexWrap="wrap" spacing={1} mb={3}>
            {project.tags.map((tag) => (
              <Box
                key={tag}
                sx={{
                  px: 1.5,
                  py: 0.5,
                  bgcolor: "primary.main",
                  color: "primary.main",
                  borderRadius: "9999px",
                  fontSize: 13,
                  fontWeight: 500,
                }}
              >
                {tag}
              </Box>
            ))}
          </Stack>

          <Typography
            sx={{
              fontSize: { xs: "2rem", md: "3rem" },
              fontWeight: 700,
              mb: 1,
            }}
          >
            {project.title}
          </Typography>
          <Typography color="text.secondary" sx={{ fontSize: 18, mb: 5 }}>
            {project.client} • {project.year}
          </Typography>

          {/* Video */}
          <Box
            sx={{
              borderRadius: 3,
              overflow: "hidden",
              bgcolor: "black",
              boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
            }}
          >
            <video
              style={{ width: "100%", aspectRatio: "16/9" }}
              controls
              autoPlay
              muted
              loop
            >
              <source src={project.videoUrl} type="video/mp4" />
            </video>
          </Box>

          {/* Actions */}
          <Stack direction="row" spacing={2} flexWrap="wrap" mt={5}>
            <Button
              size="large"
              variant="contained"
              startIcon={<OpenInNew />}
              href={project.liveUrl}
              target="_blank"
              sx={{
                borderRadius: "9999px",
                px: 3,
              }}
            >
              View Live Site
            </Button>
            <Button
              size="large"
              variant="outlined"
              startIcon={<GitHub />}
              href={project.githubUrl}
              target="_blank"
              sx={{
                borderRadius: "9999px",
                px: 3,
              }}
            >
              View on GitHub
            </Button>
          </Stack>
        </Container>
      </Box>

      {/* Overview */}
      <Box sx={sectionSx}>
        <Container sx={{ ...containerSx, maxWidth: "800px" }}>
          <Typography variant="h4" fontWeight={700} mb={3}>
            Overview
          </Typography>
          <Typography
            color="text.secondary"
            sx={{ fontSize: 18, lineHeight: 1.8 }}
          >
            {project.overview}
          </Typography>
        </Container>
      </Box>

      {/* Challenge & Solution */}
      <Box sx={{ ...sectionSx, bgcolor: "action.hover" }}>
        <Container sx={{ ...containerSx, maxWidth: "800px" }}>
          <Grid container spacing={8}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="h5" fontWeight={700} mb={2}>
                The Challenge
              </Typography>
              <Typography color="text.secondary" lineHeight={1.8}>
                {project.challenge}
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="h5" fontWeight={700} mb={2}>
                The Solution
              </Typography>
              <Typography color="text.secondary" lineHeight={1.8}>
                {project.solution}
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Results */}
      <Box sx={sectionSx}>
        <Container sx={{ ...containerSx, maxWidth: "800px" }}>
          <Typography variant="h4" fontWeight={700} mb={5}>
            Results & Impact
          </Typography>
          <Grid container spacing={4}>
            {project.results.map((result, index) => (
              <Grid size={{ xs: 12, md: 6 }} key={index}>
                <Box
                  sx={{
                    p: 3,
                    borderRadius: 3,
                    bgcolor: "action.hover",
                    border: `1px solid ${theme.palette.divider}`,
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "2rem",
                      fontWeight: 700,
                      color: "primary.main",
                      mb: 1,
                    }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </Typography>
                  <Typography fontSize={17}>{result}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Features */}
      <Box sx={{ ...sectionSx, bgcolor: "action.hover" }}>
        <Container sx={{ ...containerSx, maxWidth: "800px" }}>
          <Typography variant="h4" fontWeight={700} mb={5}>
            Key Features
          </Typography>
          <Grid container spacing={2}>
            {project.features.map((feature, i) => (
              <Grid size={{ xs: 12, md: 6 }} key={i}>
                <Stack direction="row" spacing={2} alignItems="flex-start">
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      bgcolor: "primary.main",
                      mt: 1.2,
                    }}
                  />
                  <Typography fontSize={17}>{feature}</Typography>
                </Stack>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Technologies */}
      <Box sx={sectionSx}>
        <Container sx={{ ...containerSx, maxWidth: "800px" }}>
          <Typography variant="h4" fontWeight={700} mb={5}>
            Technologies Used
          </Typography>
          <Stack direction="row" flexWrap="wrap" gap={1.5}>
            {project.technologies.map((tech) => (
              <Box
                key={tech}
                sx={{
                  px: 2,
                  py: 1,
                  borderRadius: "9999px",
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                  fontWeight: 600,
                  fontSize: 14,
                }}
              >
                {tech}
              </Box>
            ))}
          </Stack>
        </Container>
      </Box>

      {/* CTA */}
      <Box sx={{ ...sectionSx, bgcolor: "action.hover", textAlign: "center" }}>
        <Container sx={{ ...containerSx, maxWidth: "800px" }}>
          <Typography variant="h4" fontWeight={700} mb={2}>
            Interested in working together?
          </Typography>
          <Typography color="text.secondary" sx={{ fontSize: 18, mb: 5 }}>
            Let's discuss how I can help bring your project to life.
          </Typography>
          <Button
            variant="contained"
            size="large"
            component={RouterLink}
            to="/contact"
            sx={{
              borderRadius: "9999px",
              px: 4,
            }}
          >
            Get in Touch
          </Button>
        </Container>
      </Box>
    </Box>
  );
};

export default ProjectDetail;
