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
  py: { xs: 6, sm: 8, md: 10 },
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
          pt: { xs: 7, sm: 9, md: 12 },
          pb: { xs: 4, sm: 5, md: 7 },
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
              fontSize: { xs: "1.85rem", sm: "2.3rem", md: "3rem" },
              fontWeight: 700,
              mb: { xs: 2, sm: 3 },
              lineHeight: 1.25,
            }}
          >
            {project.title}
          </Typography>
          <Typography color="text.secondary" sx={{ fontSize: { xs: 15, sm: 17, md: 18 }, mb: { xs: 3, sm: 5 } }}>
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
              sx={{ width: "100%", aspectRatio: { xs: "4/3", sm: "16/9" }, objectFit: "cover" }}
            />
          </Box>
        </Container>
      </Box>

      {/* Description */}
      <Box sx={sectionSx}>
        <Container sx={{ ...containerSx, maxWidth: "800px" }}>
          <Typography variant="h4" fontWeight={700} mb={3} sx={{ fontSize: { xs: "1.45rem", sm: "1.9rem", md: "2.1rem" } }}>
            Description
          </Typography>
          <Stack spacing={2}>
            {project.description.map((paragraph) => (
              <Typography
                key={paragraph}
                color="text.secondary"
                sx={{ fontSize: { xs: 15.5, sm: 17, md: 18 }, lineHeight: 1.8 }}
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
          <Typography variant="h4" fontWeight={700} mb={{ xs: 3, sm: 5 }} sx={{ fontSize: { xs: "1.45rem", sm: "1.9rem", md: "2.1rem" } }}>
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
          <Typography variant="h4" fontWeight={700} mb={{ xs: 3, sm: 5 }} sx={{ fontSize: { xs: "1.45rem", sm: "1.9rem", md: "2.1rem" } }}>
            Features Worked On
          </Typography>
          <Stack component="ul" spacing={1.2} sx={{ pl: { xs: 2.2, sm: 2.5 }, m: 0 }}>
            {project.featuresWorkedOn.map((feature) => (
              <Typography component="li" key={feature} sx={{ fontSize: { xs: 15.5, sm: 16.5, md: 17 }, lineHeight: 1.7 }} color="text.secondary">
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
