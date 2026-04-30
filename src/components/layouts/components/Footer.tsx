import React from "react";
import {
  Box,
  Container,
  Stack,
  Typography,
  Link,
  Divider,
  Grid,
} from "@mui/material";
import { EmailOutlined, GitHub, LinkedIn } from "@mui/icons-material";
import logo from "../../../../public/my-logo.png";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        py: 10,
        borderTop: "1px solid",
        borderColor: "divider",
        bgcolor: "background.default",
      }}
    >
      <Container maxWidth="lg">
        {/* Top Grid */}
        <Grid container spacing={10} sx={{ mb: 8 }}>
          {/* Brand */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Stack direction="row" alignItems="center">
              <img src={logo} width={45} height={45} alt="logo" />
              <Typography
                color="black"
                mb={0.8}
                variant="h6"
                sx={{
                  fontWeight: "bold",
                  textDecoration: "none",
                }}
              >
                portfolio.anurags
              </Typography>
            </Stack>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ lineHeight: 1.7 }}
            >
              Frontend-focused software developer building scalable, accessible,
              and high-performance applications with React and TypeScript.
            </Typography>
          </Grid>

          {/* Quick Links */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant="subtitle1" fontWeight={700} mb={2}>
              Quick Links
            </Typography>
            <Stack spacing={1}>
              {[
                { label: "About", href: "/about" },
                { label: "Skills", href: "/skills" },
                { label: "Projects", href: "/projects" },
                { label: "Github", href: "/github" },
              ].map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  underline="none"
                  color="text.secondary"
                  sx={{
                    fontSize: "0.9rem",
                    transition: "color 0.3s",
                    "&:hover": { color: "primary.main" },
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* Social + Availability */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant="subtitle1" fontWeight={700} mb={2}>
              Connect
            </Typography>

            <Stack direction="row" spacing={2} mb={3}>
              {[
                {
                  icon: <LinkedIn />,
                  href: "https://www.linkedin.com/in/anuragvashist/",
                  label: "LinkedIn",
                },
                {
                  icon: <GitHub />,
                  href: "https://github.com/syncswithanurag",
                  label: "GitHub",
                },
                {
                  icon: <EmailOutlined />,
                  href: "mailto:anurag.syncs@gmail.com",
                  label: "GitHub",
                },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 2,
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "transform 0.3s, background 0.3s",
                    "&:hover": {
                      transform: "scale(1.1)",
                      bgcolor: "primary.dark",
                    },
                  }}
                >
                  {item.icon}
                </Link>
              ))}
            </Stack>

            {/* Availability Badge */}
            <Stack
              direction="row"
              alignItems="center"
              spacing={1}
              sx={{
                display: "inline-flex",
                px: 2,
                py: 1,
                borderRadius: "9999px",
                bgcolor: "primary.main",
                color: "primary.contrastText",
                fontSize: "0.875rem",
                fontWeight: 500,
              }}
            >
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  bgcolor: "white",
                  animation: "pulse 1.5s infinite",
                  "@keyframes pulse": {
                    "0%, 100%": { opacity: 0.6 },
                    "50%": { opacity: 1 },
                  },
                }}
              />
              <Typography>Currently available</Typography>
            </Stack>
          </Grid>
        </Grid>

        {/* Divider */}
        <Divider sx={{ borderColor: "divider", mb: 4 }} />

        {/* Bottom Bar */}
        <Stack
          direction={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          alignItems="center"
          spacing={2}
          sx={{
            color: "text.secondary",
            fontSize: "0.9rem",
          }}
        >
          <Typography variant="body2" color="text.secondary">
            © {currentYear} Anurag Vashist. All rights reserved.
          </Typography>

          <Stack direction="row" spacing={4}>
            <Link
              href="mailto:anurag.syncs@gmail.com"
              underline="none"
              color="text.secondary"
              sx={{
                transition: "color 0.3s",
                "&:hover": { color: "primary.main" },
              }}
            >
              anurag.syncs@gmail.com
            </Link>
            <Link
              href="tel:+919592999947"
              underline="none"
              color="text.secondary"
              sx={{
                transition: "color 0.3s",
                "&:hover": { color: "primary.main" },
              }}
            >
              +91 95929 99947
            </Link>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
};
