import { useParams, Link as RouterLink, useNavigate } from "react-router-dom";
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
  "kickcall-ai": {
    title: "Kickcall AI",
    client: "Bluebash Consulting Pvt Ltd",
    year: "Dec 2024 - Present",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    tags: ["Vite", "React", "TypeScript", "LiveKit"],
    overview:
      "An AI-driven voice communication and workflow platform focused on real-time collaboration and reliable communication experiences.",
    challenge:
      "Build real-time calling workflows and scalable interfaces for large datasets while maintaining responsiveness and UX quality.",
    solution:
      "Implemented dynamic workflow interfaces, integrated LiveKit-based audio/video communication, and improved reliability with structured forms and monitoring.",
    results: [
      "Improved in-app call reliability and reduced latency",
      "Faster interactions on large workflow datasets",
      "More resilient forms with robust validation flows",
      "Smoother UI states and responsive layouts",
    ],
    features: [
      "Real-time audio/video collaboration using LiveKit",
      "Dynamic data-grid workflows with customizable actions",
      "Advanced forms with React Hook Form and Zod",
      "Monitoring integration with Sentry",
      "Responsive interfaces with Material UI",
      "Confidence checks with Jest",
    ],
    technologies: [
      "React + TypeScript",
      "Vite",
      "React Query",
      "React Flow",
      "LiveKit",
      "Material UI",
      "React Hook Form",
      "Zod",
      "Sentry",
      "Jest",
    ],
    liveUrl: "https://www.linkedin.com/in/anuragvashist/",
    githubUrl: "https://github.com/syncswithanurag",
  },
  itrust: {
    title: "iTRUST",
    client: "Bluebash Consulting Pvt Ltd",
    year: "Jul 2023 - Nov 2024",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    tags: ["React", "WebRTC", "Twilio", "Stripe", "PayArc"],
    overview:
      "A real-time healthcare communication and payment platform with calling, messaging, and secure transactions.",
    challenge:
      "Deliver reliable communication workflows and secure payment modules in an integration-heavy clinical environment.",
    solution:
      "Built calling and messaging with Twilio and Bandwidth, integrated Stripe and PayArc payments, and optimized API flows and frontend rendering behavior.",
    results: [
      "Improved call stability in real-time modules",
      "Reduced latency in communication flows",
      "Enabled secure and seamless payment experiences",
      "Enhanced overall UI responsiveness",
    ],
    features: [
      "Real-time calling and messaging workflows",
      "Secure multi-gateway payment integrations",
      "REST API-driven clinical operations",
      "Lazy loading and reduced unnecessary re-renders",
      "Cross-browser compatible experiences",
      "Accessibility-focused delivery patterns",
    ],
    technologies: [
      "React",
      "Redux",
      "WebRTC",
      "Twilio",
      "Bandwidth",
      "Stripe",
      "PayArc",
      "REST APIs",
    ],
    liveUrl: "https://www.linkedin.com/in/anuragvashist/",
    githubUrl: "https://github.com/syncswithanurag",
  },
};

const sectionSx = {
  py: 10,
};
const containerSx = {
  maxWidth: "1200px",
  mx: "auto",
  px: { xs: 2, sm: 3, md: 4 },
};

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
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
          <Button variant="contained" onClick={() => navigate(-1)}>
            Back to Projects
          </Button>
        </Box>
      </Box>
    );
  }

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          pt: { xs: 8, md: 12 },
          pb: { xs: 4, md: 7 },
          bgcolor: "action.hover",
        }}
      >
        <Container sx={containerSx}>
          <Button
            onClick={() => navigate(-1)}
            variant="outlined"
            startIcon={<ArrowBack />}
            sx={{
              mb: 3,
              color: theme.palette.primary.main,
              textTransform: "none",
              fontSize: 14,
            }}
          >
            Back to Projects
          </Button>

          <Typography
            sx={{
              fontSize: { xs: "2rem", md: "3rem" },
              fontWeight: 700,
              mb: 3,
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
                  bgcolor: theme.palette.primary.light,
                  border: `1px solid ${theme.palette.primary.main}`,
                  color: "primary.main",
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
      <Box sx={{ ...sectionSx }}>
        <Container sx={{ ...containerSx, maxWidth: "800px" }}>
          <Typography variant="h4" fontWeight={700} mb={5}>
            Key Features
          </Typography>
          <Grid container spacing={2}>
            {project.features.map((feature, i) => (
              <Grid size={{ xs: 12, md: 6 }} key={i}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      bgcolor: "primary.main",
                      flexShrink: 0,
                    }}
                  />
                  <Typography fontSize={17}>{feature}</Typography>
                </Stack>
              </Grid>
            ))}
          </Grid>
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
