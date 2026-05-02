import {
  Box,
  Button,
  Container,
  Divider,
  Stack,
  Typography,
  Avatar,
  useTheme,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import BuildRoundedIcon from "@mui/icons-material/BuildRounded";
import SecurityRoundedIcon from "@mui/icons-material/SecurityRounded";
import SpeedRoundedIcon from "@mui/icons-material/SpeedRounded";
import aboutImage from "../../assets/images/about-img.jpeg";
import LaunchIcon from '@mui/icons-material/Launch';
import { Link } from "react-router-dom";
import { ExperienceSection } from "./components/ExperienceSection";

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

export const About = ({ isHome }: { isHome: boolean }) => {
  const theme = useTheme();

  return (
    <Box component="section" sx={{ py: { xs: 8, md: 10 }, bgcolor: "background.default" }}>
      <Container maxWidth="lg">
        <Stack spacing={{ xs: 6, md: 8 }} mb={isHome ? 0 : 8} sx={{ maxWidth: 1040, mx: "auto" }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1.3fr 0.7fr" },
              gap: { xs: 3, md: 6 },
              alignItems: "center",
              p: isHome ? { xs: 2.4, sm: 3, md: 4 } : 0,
              borderRadius: isHome ? { xs: 3, md: 4 } : 0,
              border: isHome ? `1px solid ${alpha(theme.palette.primary.main, 0.45)}` : "none",
              background: isHome
                ? `linear-gradient(135deg, ${alpha(
                    theme.palette.primary.light,
                    0.9
                  )} 0%, ${alpha(theme.palette.background.paper, 1)} 64%)`
                : "transparent",
              boxShadow: isHome ? `0 16px 34px ${alpha(theme.palette.primary.main, 0.12)}` : "none",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <Box sx={{ pl: isHome ? { xs: 1.2, md: 1.6 } : 0 }}>
              <Typography
                variant="h3"
                component="h1"
                sx={{
                  mb: 2,
                  fontWeight: 700,
                  fontSize: { xs: "2rem", md: "2.6rem" },
                  lineHeight: 1.2,
                }}
              >
                About Me
              </Typography>
              <Typography color="text.secondary" sx={{ fontSize: { xs: "1rem", md: "1.08rem" }, lineHeight: 1.85 }}>
                Frontend software developer with{" "}
                <Box component="span" sx={{ color: "primary.main", fontWeight: 700 }}>
                  3+ years of experience
                </Box>{" "}
                building scalable, accessible, and performance-focused web applications.
                I specialize in converting product requirements into clean, reliable user
                interfaces with strong engineering standards.
              </Typography>
              {isHome && (
                <Button
                  component={Link}
                  to="/about"
                  variant="contained"
                  endIcon={<LaunchIcon />}
                  sx={{
                    mt: 2.6,
                    borderRadius: 999,
                    textTransform: "none",
                    fontWeight: 700,
                    px: 2.3,
                    py: 0.9,
                    boxShadow: `0 8px 20px ${alpha(theme.palette.primary.main, 0.35)}`,
                  }}
                >
                  More about me
                </Button>
              )}
            </Box>

            <Box sx={{ display: "flex", justifyContent: { xs: "flex-start", md: "center" } }}>
              <Avatar
                src={aboutImage}
                alt="Anurag Vashist"
                sx={{
                  width: { xs: 180, md: 230 },
                  height: { xs: 180, md: 230 },
                  border: `4px solid ${alpha(theme.palette.primary.main, 0.45)}`,
                  boxShadow: isHome
                    ? `0 16px 34px ${alpha(theme.palette.primary.main, 0.2)}`
                    : "none",
                }}
              />
            </Box>
          </Box>
        </Stack>
      </Container>

      {!isHome && (
        <Container maxWidth="lg">
          <Stack spacing={{ xs: 6, md: 8 }} sx={{ maxWidth: 1040, mx: "auto" }}>
            {/* <Divider /> */}
            <Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 2.5 }}>
                <SchoolRoundedIcon color="primary" />
                <Typography variant="h4" component="h2" sx={{ fontWeight: 700, fontSize: { xs: "1.55rem", md: "2rem" } }}>
                  Skills
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))" },
                  gap: 2,
                }}
              >
                {skillsByCategory.map((item) => (
                  <Box
                    key={item.category}
                    sx={{
                      p: { xs: 2, md: 2.4 },
                      border: `1px solid ${theme.palette.divider}`,
                      backgroundColor: "background.paper",
                      borderRadius: 2.5,
                      boxShadow: "0 10px 22px rgba(15, 23, 42, 0.06)",
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.1, mb: 1.5 }}>
                      <Box
                        sx={{
                          width: 34,
                          height: 34,
                          borderRadius: "10px",
                          display: "grid",
                          placeItems: "center",
                          bgcolor: "primary.light",
                          color: "primary.main",
                          border: (paletteTheme) => `1px solid ${paletteTheme.palette.primary.main}66`,
                        }}
                      >
                        <item.icon sx={{ fontSize: 19 }} />
                      </Box>
                      <Typography sx={{ fontWeight: 700, fontSize: { xs: "1rem", md: "1.05rem" } }}>
                        {item.category}
                      </Typography>
                    </Box>

                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                      {item.skills.map((skill) => (
                        <Box
                          key={skill}
                          component="span"
                          sx={{
                            px: 1.35,
                            py: 0.52,
                            borderRadius: 999,
                            bgcolor: "primary.light",
                            color: "primary.main",
                            border: (paletteTheme) => `1px solid ${paletteTheme.palette.primary.main}`,
                            fontSize: { xs: "0.78rem", md: "0.83rem" },
                            fontWeight: 600,
                            lineHeight: 1.35,
                            boxShadow: "0 2px 7px rgba(15,23,42,0.08)",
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
          </Stack>
        </Container>
      )}

      {!isHome && (
        <Box
          sx={{
            width: "100%",
            bgcolor: theme.palette.action.hover,
            py: { xs: 3, md: 3.5 },
            mt: { xs: 6, md: 8 },
            mb: { xs: 6, md: -10 },
          }}
        >
          <Container maxWidth="lg">
            <Box sx={{ maxWidth: 1040, mx: "auto" }}>
              <ExperienceSection />
            </Box>
          </Container>
        </Box>
      )}

      
    </Box>
  );
};
