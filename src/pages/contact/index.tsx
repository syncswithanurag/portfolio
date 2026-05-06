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
      sx={{ py: { xs: 6, sm: 8, md: 10 }, px: { xs: 2, sm: 3, md: 0 }, bgcolor: theme.palette.action.hover }}
    >
      <Container maxWidth="lg">
        {/* Heading */}
        <Box textAlign="center" mb={{ xs: 5, sm: 8 }}>
          <Typography variant="h3" gutterBottom sx={{ fontSize: { xs: "1.8rem", sm: "2.2rem", md: "3rem" } }}>
            Let us connect
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ maxWidth: 650, mx: "auto", fontSize: { xs: "1rem", sm: "1.1rem" }, lineHeight: 1.7 }}
          >
            Open to frontend and product engineering opportunities. If you are
            hiring or collaborating on a product, I would love to connect.
          </Typography>
        </Box>

        <Grid container spacing={{ xs: 4, sm: 5, md: 6 }}>
          {/* Contact Form */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Stack component="form" spacing={{ xs: 2.2, sm: 3 }} onSubmit={handleSubmit}>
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
                sx={{ borderRadius: "50px", py: { xs: 1.1, sm: 1.3 }, fontSize: { xs: "0.95rem", sm: "1rem" } }}
              >
                Send message
              </Button>
            </Stack>
          </Grid>

          {/* Contact Info */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Stack spacing={{ xs: 3, sm: 4 }}>
              {/* Contact Cards */}
              <Paper
                elevation={2}
                sx={{ p: { xs: 2.2, sm: 4 }, borderRadius: { xs: 3, sm: 4 }, bgcolor: "background.default" }}
              >
                <Typography variant="h5" mb={3} sx={{ fontSize: { xs: "1.25rem", sm: "1.45rem" } }}>
                  Get in touch
                </Typography>

                <Stack spacing={2}>
                  <Stack
                    direction="row"
                    spacing={2}
                    alignItems="flex-start"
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
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="body2" color="black">
                        Email
                      </Typography>
                      <Typography variant="body1" sx={{ wordBreak: "break-word" }}>
                        anurag.syncs@gmail.com
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack
                    direction="row"
                    spacing={2}
                    alignItems="flex-start"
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
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="body2" color="black">
                        Phone
                      </Typography>
                      <Typography variant="body1">+91 95929 99947</Typography>
                    </Box>
                  </Stack>

                  <Stack
                    direction="row"
                    spacing={2}
                    alignItems="flex-start"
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
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="body2" color="black">
                        LinkedIn
                      </Typography>
                      <Typography variant="body1" sx={{ wordBreak: "break-word" }}>
                        linkedin.com/in/anuragvashist
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack
                    direction="row"
                    spacing={2}
                    alignItems="flex-start"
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
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="body2" color="black">
                        GitHub
                      </Typography>
                      <Typography variant="body1" sx={{ wordBreak: "break-word" }}>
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
                  p: { xs: 2.2, sm: 4 },
                  borderRadius: { xs: 3, sm: 4 },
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
