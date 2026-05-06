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
  Divider,
} from "@mui/material";
import { Link } from "react-router-dom";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import LaunchIcon from '@mui/icons-material/Launch';
import { projects } from "./data";

export const Projects = ({ isHome }: { isHome?: boolean }) => {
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
          Production work delivered in communication and healthcare domains
        </Typography>
      </Box>

      {/* Projects List */}
      <Stack spacing={16} sx={{ maxWidth: 1200, mx: "auto" }}>
        {projects.map((project, index) => (
          <Grid
            key={project.id}
            container
            spacing={6}
            alignItems={isHome ? "stretch" : "center"}
            direction={index % 2 === 1 ? "row-reverse" : "row"}
          >
            {/* Image Section */}
            <Grid size={{ xs: 12, md: 6 }} sx={{ display: "flex" }}>
              <Box
                sx={{
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: 6,
                  width: "100%",
                  flex: 1,
                  aspectRatio: { xs: "1 / 1", md: isHome ? "auto" : "1 / 1" },
                  minHeight: { md: isHome ? "100%" : "auto" },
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
              {/* Title & Info */}
              <Typography variant="h4" fontWeight={700} mb={0.5}>
                {project.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={4}>
                {project.client} · {project.year}
              </Typography>

              {/* Description / Technologies / Features */}
              <Stack spacing={3} mb={5}>
                <Box>
                  <Typography variant="subtitle1" fontWeight={700} mb={1}>
                    Description
                  </Typography>
                  <Stack spacing={1.5}>
                    {(isHome
                      ? project.description.slice(0, 1)
                      : project.description
                    ).map((paragraph) => (
                      <Typography key={paragraph} color="text.secondary">
                        {paragraph}
                      </Typography>
                    ))}
                  </Stack>
                </Box>

                <Box>
                  <Typography variant="subtitle1" fontWeight={700} mb={1}>
                    Technologies Used
                  </Typography>
                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                    {project.technologies.map((technology) => (
                      <Chip
                        key={technology}
                        label={technology}
                        variant="outlined"
                        sx={{
                          borderColor: theme.palette.primary.main,
                          color: theme.palette.primary.main,
                          fontWeight: 500,
                          borderRadius: "999px",
                        }}
                      />
                    ))}
                  </Stack>
                </Box>

                <Box>
                  <Typography variant="subtitle1" fontWeight={700} mb={1}>
                    Features Worked On
                  </Typography>
                  <Stack component="ul" spacing={1} sx={{ pl: 2.5, m: 0 }}>
                    {(isHome
                      ? project.featuresWorkedOn.slice(0, 3)
                      : project.featuresWorkedOn
                    ).map((feature) => (
                      <Typography component="li" key={feature} color="text.secondary">
                        {feature}
                      </Typography>
                    ))}
                  </Stack>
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
                }}
              >
                {isHome ? "Know More" : "View Case Study"}
                <OpenInNewIcon />
              </Button>
            </Grid>
          </Grid>
        ))}
      </Stack>
      {isHome && (
        <Box mx='8%' mt={8} >
          <Divider />
          <Typography component={Link} to="/projects" sx={{ color: "primary.main", textDecoration: "none", "&:hover": { color: "primary.main" }, textAlign: "end", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 0.5, fontSize: { xs: "1rem", md: "1.08rem" }, lineHeight: 1.85 }}>More projects <LaunchIcon /></Typography>
        </Box>
      )}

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
