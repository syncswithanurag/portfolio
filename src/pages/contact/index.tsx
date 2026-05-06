import React, { useState } from "react";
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
import { GitHub, Mail, LinkedIn, Phone } from "@mui/icons-material";

export const Contact = () => {
  const theme = useTheme();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    const subject = trimmedName
      ? `Portfolio contact from ${trimmedName}`
      : "Portfolio contact form submission";

    const body = [
      trimmedName ? `Name: ${trimmedName}` : "",
      trimmedEmail ? `Email: ${trimmedEmail}` : "",
      "",
      "Message:",
      trimmedMessage || "(No message provided)",
    ]
      .filter(Boolean)
      .join("\n");

    const mailtoUrl = `mailto:anurag.syncs@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
  };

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
            Open to frontend and product engineering opportunities. If you are
            hiring or collaborating on a product, I would love to connect.
          </Typography>
        </Box>

        <Grid container spacing={6}>
          {/* Contact Form */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Stack component="form" spacing={3} onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label="Your Name"
                placeholder="John Doe"
                variant="outlined"
                size="medium"
                value={name}
                onChange={(event) => setName(event.target.value)}
                sx={{ bgcolor: "white" }}
              />
              <TextField
                fullWidth
                label="Email Address"
                placeholder="john@example.com"
                variant="outlined"
                type="email"
                size="medium"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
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
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                sx={{ bgcolor: "white" }}
              />
              <Button
                variant="contained"
                size="large"
                type="submit"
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
                    href="tel:+919592999947"
                    sx={{
                      textDecoration: "none",
                      color: "text.secondary",
                      "&:hover": { color: "primary.main" },
                    }}
                  >
                    <Avatar sx={{ bgcolor: "primary.light" }}>
                      <Phone color="primary" />
                    </Avatar>
                    <Box>
                      <Typography variant="body2" color="black">
                        Phone
                      </Typography>
                      <Typography variant="body1">+91 95929 99947</Typography>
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
                      <Typography variant="body1">
                        linkedin.com/in/anuragvashist
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack
                    direction="row"
                    spacing={2}
                    alignItems="center"
                    component="a"
                    href="https://github.com/syncswithanurag"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      textDecoration: "none",
                      color: "text.secondary",
                      "&:hover": { color: "primary.main" },
                    }}
                  >
                    <Avatar sx={{ bgcolor: "primary.light" }}>
                      <GitHub color="primary" />
                    </Avatar>
                    <Box>
                      <Typography variant="body2" color="black">
                        GitHub
                      </Typography>
                      <Typography variant="body1">
                        github.com/syncswithanurag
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
                  I typically respond within 24 hours. Feel free to share role
                  details, project context, or timelines in your message for a
                  faster conversation.
                </Typography>
              </Paper>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
