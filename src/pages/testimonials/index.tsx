import React from "react";
import {
  Avatar,
  Box,
  Typography,
  useTheme,
} from "@mui/material";
import TwitterIcon from "@mui/icons-material/Twitter";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import { alpha } from "@mui/material/styles";

const testimonials = [
  {
    title: "Fast and polished frontend delivery",
    quote:
      "Anurag ships polished frontend experiences quickly with strong attention to performance and UX consistency.",
    author: "Rohit Mehta",
    role: "Engineering Manager",
    platform: "twitter",
  },
  {
    title: "Clean architecture & maintainability",
    quote:
      "From component design to API integration, his code is always structured, scalable, and easy to maintain.",
    author: "Kavya Sharma",
    role: "Product Designer",
    platform: "instagram",
  },
  {
    title: "Ownership and consistency",
    quote:
      "A dependable engineer who takes ownership end-to-end and consistently delivers quality releases.",
    author: "Neeraj Bansal",
    role: "Product Lead",
    platform: "facebook",
  },
  {
    title: "Smooth collaboration",
    quote:
      "He translates product ideas into intuitive interfaces while maintaining strong engineering standards.",
    author: "Aditi Rao",
    role: "Founder",
    platform: "twitter",
  },
  {
    title: "UX & accessibility focus",
    quote:
      "His work on responsive UI and accessibility significantly improved our product experience.",
    author: "Sarthak Jain",
    role: "Senior Frontend Engineer",
    platform: "instagram",
  },
  {
    title: "Reliable under pressure",
    quote:
      "Detail-oriented and calm under pressure. Great at handling complex features and edge cases.",
    author: "Priya Nair",
    role: "Project Manager",
    platform: "facebook",
  },
];

export const Testimonials: React.FC = () => {
  const theme = useTheme();

  const socialIcon = {
    twitter: <TwitterIcon sx={{ fontSize: 15 }} />,
    facebook: <FacebookIcon sx={{ fontSize: 15 }} />,
    instagram: <InstagramIcon sx={{ fontSize: 15 }} />,
  };

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        px: 2,
        bgcolor: "#f6f7fb", // light grey background
      }}
    >
      <Box
        sx={{
          maxWidth: 1200,
          mx: "auto",
          bgcolor: "#ffffff",
          borderRadius: { xs: 4, md: "28px" },
          px: { xs: 3, sm: 5, md: 8 },
          py: { xs: 4, sm: 5, md: 6 },
          border: "1px solid #eceef3",
          boxShadow: "0 10px 30px rgba(15,23,42,0.04)",
        }}
      >
        {/* Heading */}
        <Box textAlign="center" mb={5}>
          <Typography
            sx={{
              fontSize: { xs: "2rem", md: "2.6rem" },
              fontWeight: 600,
              color: "#111827",
              mb: 1,
            }}
          >
            What It’s Like Working With Me
          </Typography>

          <Typography
            sx={{
              color: "#6b7280",
              maxWidth: 620,
              mx: "auto",
              mt: 4,
              fontSize: "0.95rem",
              lineHeight: 1.6,
            }}
          >
            Feedback from engineers, designers, and product teams I’ve worked
            with on real-world frontend systems.
          </Typography>
        </Box>

        {/* GRID (equal height rows) */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
            },
            gap: 2.5,
          }}
        >
          {testimonials.map((t, i) => (
            <Box
              key={i}
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                height: "100%",
                p: 2.5,
                borderRadius: 2.5,
                border: "1px solid #eef0f5",
                bgcolor: "#ffffff",

                // Soft inset treatment to match the provided reference
                boxShadow: `
                  inset 0 1px 0 rgba(255,255,255,0.95),
                  inset 0 0 0 1px rgba(15,23,42,0.02),
                  inset 0 -1px 0 rgba(15,23,42,0.035),
                  0 1px 2px rgba(15,23,42,0.04),
                  0 8px 20px rgba(15,23,42,0.03)
                `,

                transition: "all 0.25s ease",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: `
                    inset 0 1px 0 rgba(255,255,255,0.98),
                    inset 0 0 0 1px rgba(15,23,42,0.025),
                    inset 0 -1px 0 rgba(15,23,42,0.04),
                    0 2px 6px rgba(15,23,42,0.05),
                    0 12px 24px rgba(15,23,42,0.05)
                  `,
                },
              }}
            >
              {/* Top Content */}
              <Box sx={{ flexGrow: 1 }}>
                <Typography
                  sx={{
                    fontSize: "2rem",
                    color: "rgba(0,0,0,0.08)",
                    mb: 1,
                    fontWeight: 700,
                  }}
                >
                  “
                </Typography>

                <Typography
                  sx={{
                    fontWeight: 600,
                    color: "#111827",
                    mb: 0.5,
                  }}
                >
                  {t.title}
                </Typography>

                <Typography
                  sx={{
                    color: "#4b5563",
                    fontSize: "0.95rem",
                    lineHeight: 1.6,
                  }}
                >
                  {t.quote}
                </Typography>
              </Box>

              {/* Bottom (aligned across cards) */}
              <Box
                sx={{
                  mt: 2,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Avatar
                    sx={{
                      width: 34,
                      height: 34,
                      fontSize: "0.8rem",
                      bgcolor: alpha(theme.palette.primary.main, 0.15),
                      color: "primary.main",
                      fontWeight: 700,
                    }}
                  >
                    {t.author
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </Avatar>

                  <Box>
                    <Typography
                      sx={{
                        fontSize: "0.9rem",
                        fontWeight: 600,
                        color: "#111827",
                      }}
                    >
                      {t.author}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "0.75rem",
                        color: "#9ca3af",
                      }}
                    >
                      {t.role}
                    </Typography>
                  </Box>
                </Box>

                <Box
                  sx={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    bgcolor: "#f3f4f6",
                    display: "grid",
                    placeItems: "center",
                    color: "#6b7280",
                  }}
                >
                  {socialIcon[t.platform as keyof typeof socialIcon]}
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};