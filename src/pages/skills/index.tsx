import { Box, Container, Typography, useTheme } from "@mui/material";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import BuildRoundedIcon from "@mui/icons-material/BuildRounded";
import SecurityRoundedIcon from "@mui/icons-material/SecurityRounded";
import SpeedRoundedIcon from "@mui/icons-material/SpeedRounded";

const skillsByCategory = [
  {
    category: "Frontend Technologies",
    icon: CodeRoundedIcon,
    skills: [
      "React",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Redux",
      "Zustand",
    ],
  },
  {
    category: "Tools & Frameworks",
    icon: BuildRoundedIcon,
    skills: ["Webpack", "Babel", "ESLint", "Jest", "Storybook"],
  },
  {
    category: "APIs & Security",
    icon: SecurityRoundedIcon,
    skills: [
      "XSS Prevention",
      "CSRF Prevention",
      "RESTful API",
      "GraphQL",
      "Sentry",
    ],
  },
  {
    category: "Performance & Accessibility",
    icon: SpeedRoundedIcon,
    skills: [
      "Browser Debugging",
      "Performance Profiling",
      "Accessibility Standards (WCAG)",
    ],
  },
];

export const Skills = () => {
  const theme = useTheme();

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 10 },
        bgcolor: "background.default",
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ maxWidth: 1000, mx: "auto" }}>
          <Box sx={{ textAlign: "center", mb: { xs: 5, md: 7 } }}>
            <Typography
              variant="h3"
              component="h2"
              sx={{
                mb: 2,
                fontWeight: 700,
                fontSize: { xs: "2rem", md: "2.6rem" },
                lineHeight: 1.2,
                animation: "fadeInUp 0.5s ease both",
              }}
            >
              Skills
            </Typography>

            <Typography
              color="text.secondary"
              sx={{
                maxWidth: 620,
                mx: "auto",
                fontSize: { xs: "1rem", md: "1.06rem" },
                lineHeight: 1.8,
              }}
            >
              Core frontend capabilities and engineering practices used in
              production-grade applications.
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, minmax(0, 1fr))",
              },
              gap: 2,
            }}
          >
            {skillsByCategory.map((item, index) => (
              <Box
                key={item.category}
                sx={{
                  p: { xs: 2, md: 2.4 },
                  border: `1px solid ${theme.palette.divider}`,
                  backgroundColor: "background.paper",
                  backgroundImage: `linear-gradient(180deg, ${theme.palette.primary.main}0D 0%, transparent 42%)`,
                  animation: `fadeInUp 0.45s ease ${index * 0.08}s both`,
                  transition: "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
                  borderRadius: 2.5,
                  boxShadow: "0 10px 24px rgba(15, 23, 42, 0.06)",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 14px 30px rgba(15, 23, 42, 0.12)",
                    borderColor: `${theme.palette.primary.main}55`,
                  },
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.1,
                    mb: 1.6,
                  }}
                >
                  <Box
                    sx={{
                      width: 34,
                      height: 34,
                      borderRadius: "10px",
                      display: "grid",
                      placeItems: "center",
                      bgcolor: "primary.light",
                      color: "primary.main",
                      border: (paletteTheme) =>
                        `1px solid ${paletteTheme.palette.primary.main}66`,
                    }}
                  >
                    <item.icon sx={{ fontSize: 19 }} />
                  </Box>
                  <Typography
                    component="h3"
                    sx={{
                      fontWeight: 700,
                      fontSize: { xs: "1rem", md: "1.05rem" },
                      lineHeight: 1.4,
                      color: "text.primary",
                    }}
                  >
                    {item.category}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 1,
                    alignItems: "flex-start",
                  }}
                >
                  {item.skills.map((skill) => (
                    <Box
                      key={skill}
                      component="span"
                      sx={{
                        px: 1.4,
                        py: 0.55,
                        borderRadius: 999,
                        bgcolor: "primary.light",
                        color: "primary.main",
                        border: (paletteTheme) =>
                          `1px solid ${paletteTheme.palette.primary.main}`,
                        fontSize: { xs: "0.78rem", md: "0.83rem" },
                        fontWeight: 600,
                        lineHeight: 1.35,
                        letterSpacing: 0.1,
                        transition:
                          "transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease",
                        boxShadow: "0 2px 7px rgba(15,23,42,0.08)",
                        "&:hover": {
                          transform: "translateY(-1px)",
                          opacity: 0.96,
                          boxShadow: "0 5px 14px rgba(15,23,42,0.14)",
                        },
                      }}
                    >
                      {skill}
                    </Box>
                  ))}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>

      <style>
        {`
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(14px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </Box>
  );
};
