import React from "react";
import {
  Box,
  Button,
  Container,
  Grid,
  Paper,
  TextField,
  Typography,
  Stack,
  Avatar,
  useTheme,
} from "@mui/material";
import { Mail, LinkedIn, Twitter } from "@mui/icons-material";

export const Contact = () => {
  const theme = useTheme()
  return (
    <Box
      component="section"
      sx={{ py: 10, bgcolor: theme.palette.action.hover }}
    >
      <Container maxWidth="lg">
        {/* Heading */}
        <Box textAlign="center" mb={8}>
          <Typography variant="h3" gutterBottom>
            Let us connect
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ maxWidth: 600, mx: "auto" }}
          >
            Open to exciting opportunities. Whether you are hiring or want to
            discuss a project, I would love to hear from you.
          </Typography>
        </Box>

        <Grid container spacing={6}>
          {/* Contact Form */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Stack spacing={3}>
              <TextField
                fullWidth
                label="Your Name"
                placeholder="John Doe"
                variant="outlined"
                size="medium"
                sx={{ bgcolor: "white" }}
              />
              <TextField
                fullWidth
                label="Email Address"
                placeholder="john@example.com"
                variant="outlined"
                type="email"
                size="medium"
                sx={{ bgcolor: "white" }}
              />
              <TextField
                fullWidth
                label="Your Message"
                placeholder="Tell me about the opportunity or project..."
                multiline
                rows={6}
                variant="outlined"
                size="medium"
                sx={{ bgcolor: "white" }}
              />
              <Button
                variant="contained"
                size="large"
                sx={{ borderRadius: "50px" }}
              >
                Send message
              </Button>
            </Stack>
          </Grid>

          {/* Contact Info */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Stack spacing={4}>
              {/* Contact Cards */}
              <Paper
                elevation={2}
                sx={{ p: 4, borderRadius: 4, bgcolor: "background.default" }}
              >
                <Typography variant="h5" mb={3}>
                  Get in touch
                </Typography>

                <Stack spacing={2}>
                  <Stack
                    direction="row"
                    spacing={2}
                    alignItems="center"
                    component="a"
                    href="mailto:anurag.syncs@gmail.com"
                    sx={{
                      textDecoration: "none",
                      color: "text.secondary",
                      "&:hover": { color: "primary.main" },
                    }}
                  >
                    <Avatar sx={{ color: "primary", bgcolor: "primary.light" }}>
                      <Mail color="primary" />
                    </Avatar>
                    <Box>
                      <Typography variant="body2" color="black">
                        Email
                      </Typography>
                      <Typography variant="body1">
                        anurag.syncs@gmail.com
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack
                    direction="row"
                    spacing={2}
                    alignItems="center"
                    component="a"
                    href="https://www.linkedin.com/in/anuragvashist/"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      textDecoration: "none",
                      color: "text.secondary",
                      "&:hover": { color: "primary.main" },
                    }}
                  >
                    <Avatar sx={{ bgcolor: "primary.light" }}>
                      <LinkedIn color="primary" />
                    </Avatar>
                    <Box>
                      <Typography variant="body2" color="black">
                        LinkedIn
                      </Typography>
                      <Typography variant="body1">Connect with me</Typography>
                    </Box>
                  </Stack>

                  <Stack
                    direction="row"
                    spacing={2}
                    alignItems="center"
                    component="a"
                    href="https://x.com/syncswithanurag"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      textDecoration: "none",
                      color: "text.secondary",
                      "&:hover": { color: "primary.main" },
                    }}
                  >
                    <Avatar sx={{ bgcolor: "primary.light" }}>
                      <Twitter color="primary" />
                    </Avatar>
                    <Box>
                      <Typography variant="body2" color="black">
                        Twitter
                      </Typography>
                      <Typography variant="body1">
                        Follow for updates
                      </Typography>
                    </Box>
                  </Stack>
                </Stack>
              </Paper>

              {/* Quick Response */}
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: 4,
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                }}
              >
                <Typography variant="h6" mb={2}>
                  Quick response time
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  I typically respond to inquiries within 24 hours. For job
                  opportunities, I can share my resume and schedule interviews
                  promptly.
                </Typography>
              </Paper>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
