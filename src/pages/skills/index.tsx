import {
  Box,
  Typography,
  Card,
  CardContent,
  Stack,
  useTheme,
  Grid,
} from "@mui/material";
import { LayersOutlined, QrCode2, Security, ZoomInMap } from "@mui/icons-material";

const services = [
  {
    icon: QrCode2,
    title: "React + TypeScript Development",
    description:
      "Building scalable and maintainable applications with React, TypeScript, Redux, Zustand, and React Query.",
  },
  {
    icon: LayersOutlined,
    title: "Tooling & Frontend Architecture",
    description:
      "Hands-on with Webpack, Babel, ESLint, Jest, Storybook, Microfrontend patterns, and Module Federation.",
  },
  {
    icon: Security,
    title: "API Integration & Security",
    description:
      "Working with REST and GraphQL APIs while applying XSS/CSRF prevention and production monitoring with Sentry.",
  },
  {
    icon: ZoomInMap,
    title: "Performance & Accessibility",
    description:
      "Performance profiling, browser debugging, lazy loading, and WCAG-focused implementations for inclusive UX.",
  },
];

export const Skills = () => {
  const theme = useTheme();

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: "background.default",
      }}
    >
      <Box sx={{ textAlign: "center", mb: 10 }}>
        <Typography
          variant="h3"
          component="h2"
          sx={{
            mb: 2,
            fontWeight: 700,
            animation: "slideUp 0.6s ease",
          }}
        >
          Technical Expertise
        </Typography>

        <Typography
          variant="h6"
          color="text.secondary"
          sx={{
            maxWidth: 600,
            mx: "auto",
            lineHeight: 1.6,
          }}
        >
          Core frontend capabilities built across real production products
        </Typography>
      </Box>

      <Grid
        container
        spacing={4}
        justifyContent="center"
        sx={{ maxWidth: 1000, mx: "auto" }}
      >
        {services.map((service, index) => (
          <Grid
            size={{ xs: 12, md: 6 }}
            key={service.title}
            sx={{
              animation: `fadeInUp 0.5s ease ${index * 0.1}s both`,
            }}
          >
            <Card
              variant="outlined"
              sx={{
                borderRadius: 4,
                borderColor: "divider",
                backgroundColor: "background.paper",
                transition: "all 0.4s ease",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: theme.shadows[6],
                },
              }}
            >
              <CardContent>
                <Stack direction="column" spacing={2} alignItems="flex-start">
                  <Box
                    sx={{
                      width: 56,
                      height: 56,
                      borderRadius: 3,
                      backgroundColor: `${theme.palette.primary.main}1A`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "transform 0.3s ease",
                      "&:hover": { transform: "scale(1.1)" },
                    }}
                  >
                    <service.icon />
                  </Box>

                  <Typography variant="h5" fontWeight={700}>
                    {service.title}
                  </Typography>

                  <Typography variant="body1" color="text.secondary">
                    {service.description}
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Animations */}
      <style>
        {`
          @keyframes slideUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }

          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </Box>
  );
};
