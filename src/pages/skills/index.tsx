import {
  Box,
  Typography,
  Card,
  CardContent,
  Stack,
  useTheme,
  Grid,
} from "@mui/material";
import { LayersOutlined, QrCode2, Smartphone, ZoomInMap } from "@mui/icons-material";

const services = [
  {
    icon: QrCode2,
    title: "React Development",
    description:
      "Building scalable, performant applications with React 18+, hooks, context, and modern patterns.",
  },
  {
    icon: LayersOutlined,
    title: "Next.js & SSR",
    description:
      "Server-side rendered applications with Next.js for optimal performance and SEO.",
  },
  {
    icon: Smartphone,
    title: "Responsive UI",
    description:
      "Pixel-perfect, mobile-first interfaces using Tailwind CSS, shadcn/ui, and CSS-in-JS.",
  },
  {
    icon: ZoomInMap,
    title: "Performance Optimization",
    description:
      "Code splitting, lazy loading, and performance tuning for lightning-fast user experiences.",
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
          Full-stack frontend development with modern JavaScript ecosystem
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
