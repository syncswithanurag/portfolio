import { useParams, Link as RouterLink, useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
  Grid,
  Chip,
  CardMedia,
  useTheme,
} from "@mui/material";
import { ArrowBack } from "@mui/icons-material";
import { projects } from "../data";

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
  const project = id ? projects.find((item) => item.id === id) : null;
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

          {/* Project Image */}
          <Box
            sx={{
              borderRadius: 3,
              overflow: "hidden",
              boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
            }}
          >
            <CardMedia
              component="img"
              src={project.image}
              alt={project.title}
              sx={{ width: "100%", aspectRatio: "16/9", objectFit: "cover" }}
            />
          </Box>
        </Container>
      </Box>

      {/* Description */}
      <Box sx={sectionSx}>
        <Container sx={{ ...containerSx, maxWidth: "800px" }}>
          <Typography variant="h4" fontWeight={700} mb={3}>
            Description
          </Typography>
          <Stack spacing={2}>
            {project.description.map((paragraph) => (
              <Typography
                key={paragraph}
                color="text.secondary"
                sx={{ fontSize: 18, lineHeight: 1.8 }}
              >
                {paragraph}
              </Typography>
            ))}
          </Stack>
        </Container>
      </Box>

      {/* Technologies */}
      <Box sx={sectionSx}>
        <Container sx={{ ...containerSx, maxWidth: "800px" }}>
          <Typography variant="h4" fontWeight={700} mb={5}>
            Technologies Used
          </Typography>
          <Stack direction="row" flexWrap="wrap" gap={1.5} useFlexGap>
            {project.technologies.map((tech) => (
              <Chip
                key={tech}
                label={tech}
                variant="outlined"
                sx={{
                  borderColor: theme.palette.primary.main,
                  color: "primary.main",
                  fontWeight: 600,
                }}
              />
            ))}
          </Stack>
        </Container>
      </Box>

      {/* Features Worked On */}
      <Box sx={{ ...sectionSx, bgcolor: "action.hover" }}>
        <Container sx={{ ...containerSx, maxWidth: "800px" }}>
          <Typography variant="h4" fontWeight={700} mb={5}>
            Features Worked On
          </Typography>
          <Stack component="ul" spacing={1.5} sx={{ pl: 2.5, m: 0 }}>
            {project.featuresWorkedOn.map((feature) => (
              <Typography component="li" key={feature} fontSize={17} color="text.secondary">
                {feature}
              </Typography>
            ))}
          </Stack>
        </Container>
      </Box>
    </Box>
  );
};

export default ProjectDetail;
