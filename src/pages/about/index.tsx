import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Paper,
  useTheme,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import aboutImage from "../../assets/images/about-img.jpeg";

export const About = () => {
  const theme = useTheme();

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: theme.palette.background.default,
      }}
    >
      <Container maxWidth="lg">
        <Grid
          container
          spacing={8}
          alignItems="center"
          justifyContent="center"
          sx={{ maxWidth: "1200px", mx: "auto" }}
        >
          {/* LEFT CONTENT */}
          <Grid
            size={{ xs: 12, md: 6 }}
            sx={{ animation: "fadeInUp 0.8s ease both" }}
          >
            <Typography
              variant="h3"
              fontWeight={700}
              gutterBottom
              sx={{
                mb: 4,
                lineHeight: 1.2,
              }}
            >
              Code is about solving problems,
              <Typography
                component="span"
                variant="h5"
                color="primary"
                sx={{ fontStyle: "italic", fontWeight: 400 }}
              >
                {" "}
                not just writing syntax
              </Typography>
            </Typography>

            <Box
              sx={{
                color: "text.secondary",
                fontSize: "1.05rem",
                lineHeight: 1.8,
              }}
            >
              <Typography fontSize={18} fontWeight={500} color="black" mb={1.5}>
                Developing solutions with engineering discipline....
              </Typography>
              <Typography paragraph>
                I am a React frontend developer with 4+ years of experience
                building production-ready applications for startups and
                enterprises. My expertise lies in creating scalable,
                maintainable codebases that deliver exceptional user
                experiences.
              </Typography>

              <Typography paragraph>
                I specialize in the React ecosystem—React 18+, Next.js,
                TypeScript, Redux, React Query—and have deep knowledge of modern
                CSS frameworks like Tailwind and component libraries like
                shadcn/ui. I write clean, tested code that other developers love
                to work with.
              </Typography>

              <Typography paragraph>
                What drives me is the intersection of performance and user
                experience. I am obsessed with Core Web Vitals, accessibility
                standards, and building applications that are fast, inclusive,
                and maintainable at scale.
              </Typography>
            </Box>

            <Box sx={{ pt: 4 }}>
              <Typography
                variant="h6"
                fontWeight={700}
                color="text.primary"
                gutterBottom
              >
                Core strengths
              </Typography>

              <List disablePadding>
                {[
                  "Building scalable React applications with TypeScript",
                  "Performance optimization and Core Web Vitals",
                  "Writing maintainable, well-documented code",
                ].map((strength, i) => (
                  <ListItem
                    key={i}
                    disableGutters
                    sx={{
                      alignItems: "center",
                      display: "flex",
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: 0,
                        mr: 1.5,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Box
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: "50%",
                          bgcolor: (theme) => theme.palette.primary.main,
                        }}
                      />
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Typography variant="body1" color="text.secondary">
                          {strength}
                        </Typography>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </Box>
          </Grid>

          {/* RIGHT IMAGE */}
          <Grid
            size={{ xs: 12, md: 6 }}
            sx={{
              position: "relative",
              animation: "scaleIn 1s ease both",
            }}
          >
            <Box
              sx={{
                position: "relative",
                borderRadius: 6,
                overflow: "hidden",
                aspectRatio: "4 / 5",
                boxShadow: theme.shadows[8],
              }}
            >
              <Box
                component="img"
                src={aboutImage}
                alt="About"
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </Box>

            <Paper
              elevation={4}
              sx={{
                position: "absolute",
                bottom: { xs: -20, md: -30 },
                right: { xs: -10, md: -20 },
                p: { xs: 3, md: 4 },
                borderRadius: 4,
                bgcolor: theme.palette.primary.main,
                color: theme.palette.primary.contrastText,
                maxWidth: 260,
                textAlign: "left",
              }}
            >
              <Typography variant="h3" fontWeight={700} mb={0.5}>
                4+
              </Typography>
              <Typography variant="body2" fontWeight={500}>
                Years building production React applications
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

// ✅ Add these keyframes globally once in your project (e.g., App.css or theme)
const animations = `
@keyframes fadeInUp {
  0% { opacity: 0; transform: translateY(20px); }
  100% { opacity: 1; transform: translateY(0); }
}
@keyframes scaleIn {
  0% { opacity: 0; transform: scale(0.95); }
  100% { opacity: 1; transform: scale(1); }
}
`;

if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.innerHTML = animations;
  document.head.appendChild(style);
}
