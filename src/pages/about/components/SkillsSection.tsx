import { Box, Container, Typography, useTheme } from "@mui/material";
import { alpha } from "@mui/material/styles";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import StorageRoundedIcon from "@mui/icons-material/StorageRounded";
import CloudRoundedIcon from "@mui/icons-material/CloudRounded";

type SkillItem = {
  name: string;
  iconSlug?: string;
  iconColor?: string;
};

type SkillGroup = {
  label: string;
  skills: SkillItem[];
};

type CategoryConfig = {
  title: string;
  description: string;
  headerIcon: typeof CodeRoundedIcon;
  accent: string;
  accentLight: string;
  groups: SkillGroup[];
};

const skillCategories: CategoryConfig[] = [
  {
    title: "Frontend",
    description: "Building responsive and interactive user interfaces.",
    headerIcon: CodeRoundedIcon,
    accent: "#2563EB",
    accentLight: "#EFF6FF",
    groups: [
      {
        label: "Languages",
        skills: [
          { name: "TypeScript", iconSlug: "typescript", iconColor: "3178C6" },
          { name: "JavaScript", iconSlug: "javascript", iconColor: "F7DF1E" },
          { name: "HTML5", iconSlug: "html5", iconColor: "E34F26" },
          { name: "CSS3", iconSlug: "css", iconColor: "1572B6" },
        ],
      },
      {
        label: "Libraries / Frameworks",
        skills: [
          { name: "React", iconSlug: "react", iconColor: "61DAFB" },
          { name: "Next.js", iconSlug: "nextdotjs", iconColor: "000000" },
          { name: "Redux", iconSlug: "redux", iconColor: "764ABC" },
          { name: "Zustand", iconSlug: "react", iconColor: "61DAFB" },
        ],
      },
      {
        label: "Styling",
        skills: [
          { name: "Tailwind CSS", iconSlug: "tailwindcss", iconColor: "06B6D4" },
          { name: "CSS Modules", iconSlug: "cssmodules", iconColor: "000000" },
        ],
      },
      {
        label: "Tools",
        skills: [
          { name: "Vite", iconSlug: "vite", iconColor: "646CFF" },
          { name: "ESLint", iconSlug: "eslint", iconColor: "4B32C3" },
          { name: "Prettier", iconSlug: "prettier", iconColor: "F7B93E" },
        ],
      },
    ],
  },
  {
    title: "Backend",
    description: "Developing robust APIs and server-side applications.",
    headerIcon: StorageRoundedIcon,
    accent: "#16A34A",
    accentLight: "#F0FDF4",
    groups: [
      {
        label: "Runtime & Frameworks",
        skills: [
          { name: "Node.js", iconSlug: "nodedotjs", iconColor: "339933" },
          { name: "Express.js", iconSlug: "express", iconColor: "000000" },
        ],
      },
      {
        label: "Databases",
        skills: [
          { name: "MongoDB", iconSlug: "mongodb", iconColor: "47A248" },
          { name: "PostgreSQL", iconSlug: "postgresql", iconColor: "4169E1" },
          { name: "MySQL", iconSlug: "mysql", iconColor: "4479A1" },
        ],
      },
      {
        label: "Authentication",
        skills: [
          { name: "JWT", iconSlug: "jsonwebtokens", iconColor: "000000" },
          { name: "OAuth 2.0", iconSlug: "oauth", iconColor: "EB5424" },
        ],
      },
      {
        label: "API & Testing",
        skills: [
          { name: "REST APIs", iconSlug: "openapiinitiative", iconColor: "6BA539" },
          { name: "GraphQL", iconSlug: "graphql", iconColor: "E10098" },
          { name: "Postman", iconSlug: "postman", iconColor: "FF6C37" },
        ],
      },
    ],
  },
  {
    title: "DevOps",
    description: "Automating deployments and managing infrastructure.",
    headerIcon: CloudRoundedIcon,
    accent: "#EA580C",
    accentLight: "#FFF7ED",
    groups: [
      {
        label: "Cloud & Hosting",
        skills: [
          { name: "AWS", iconSlug: "amazonaws", iconColor: "232F3E" },
          { name: "Vercel", iconSlug: "vercel", iconColor: "000000" },
          { name: "Netlify", iconSlug: "netlify", iconColor: "00C7B7" },
        ],
      },
      {
        label: "Containers",
        skills: [{ name: "Docker", iconSlug: "docker", iconColor: "2496ED" }],
      },
      {
        label: "CI / CD",
        skills: [
          { name: "GitHub Actions", iconSlug: "githubactions", iconColor: "2088FF" },
          { name: "GitLab CI", iconSlug: "gitlab", iconColor: "FC6D26" },
        ],
      },
      {
        label: "Tools",
        skills: [
          { name: "Git", iconSlug: "git", iconColor: "F05032" },
          { name: "GitHub", iconSlug: "github", iconColor: "181717" },
          { name: "Nginx", iconSlug: "nginx", iconColor: "009639" },
        ],
      },
    ],
  },
];

const getSkillIconUrl = (slug: string, color: string) =>
  `https://cdn.simpleicons.org/${slug}/${color.replace("#", "")}`;

type SkillBadgeProps = {
  skill: SkillItem;
  accent: string;
};

const SkillBadge = ({ skill, accent }: SkillBadgeProps) => {
  const theme = useTheme();

  return (
    <Box
      component="span"
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 0.75,
        px: 1.1,
        py: 0.55,
        borderRadius: 1.25,
        bgcolor: theme.palette.background.paper,
        border: `1px solid ${alpha(theme.palette.divider, 0.9)}`,
        color: "text.primary",
        fontSize: { xs: "0.76rem", md: "0.8rem" },
        fontWeight: 600,
        lineHeight: 1.35,
        boxShadow: "0 1px 3px rgba(15, 23, 42, 0.06)",
        transition: "border-color 0.2s ease, box-shadow 0.2s ease",
        "&:hover": {
          borderColor: alpha(accent, 0.45),
          boxShadow: `0 4px 12px ${alpha(accent, 0.12)}`,
        },
      }}
    >
      {skill.iconSlug ? (
        <Box
          component="img"
          src={getSkillIconUrl(skill.iconSlug, skill.iconColor ?? "64748B")}
          alt=""
          sx={{ width: 16, height: 16, flexShrink: 0 }}
        />
      ) : (
        <Box
          sx={{
            width: 16,
            height: 16,
            borderRadius: 0.75,
            bgcolor: alpha(accent, 0.12),
            color: accent,
            fontSize: "0.55rem",
            fontWeight: 700,
            display: "grid",
            placeItems: "center",
            flexShrink: 0,
          }}
        >
          {skill.name.charAt(0)}
        </Box>
      )}
      {skill.name}
    </Box>
  );
};

type CategoryCardProps = {
  category: CategoryConfig;
};

const CategoryCard = ({ category }: CategoryCardProps) => {
  const HeaderIcon = category.headerIcon;

  return (
    <Box
      sx={{
        p: { xs: 2, md: 2.5 },
        borderRadius: 3,
        bgcolor: "background.paper",
        border: `1px solid ${alpha(category.accent, 0.28)}`,
        boxShadow: `0 12px 32px ${alpha(category.accent, 0.08)}`,
        height: "100%",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5, mb: 2.5 }}>
        <Box
          sx={{
            width: 44,
            height: 44,
            borderRadius: 2,
            display: "grid",
            placeItems: "center",
            bgcolor: category.accent,
            color: "#fff",
            flexShrink: 0,
            boxShadow: `0 8px 18px ${alpha(category.accent, 0.35)}`,
          }}
        >
          <HeaderIcon sx={{ fontSize: 24 }} />
        </Box>
        <Box>
          <Typography
            component="h3"
            sx={{ fontWeight: 700, fontSize: { xs: "1.1rem", md: "1.2rem" }, mb: 0.5 }}
          >
            {category.title}
          </Typography>
          <Typography color="text.secondary" sx={{ fontSize: "0.88rem", lineHeight: 1.6 }}>
            {category.description}
          </Typography>
        </Box>
      </Box>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {category.groups.map((group) => (
          <Box key={group.label}>
            <Typography
              sx={{
                fontSize: "0.68rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: category.accent,
                mb: 1,
              }}
            >
              {group.label}
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.85 }}>
              {group.skills.map((skill) => (
                <SkillBadge key={skill.name} skill={skill} accent={category.accent} />
              ))}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export const SkillsSection = () => {
  const theme = useTheme();

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 6, md: 8 },
        bgcolor: "#F3F4F6",
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ maxWidth: 1120, mx: "auto" }}>
          <Box sx={{ textAlign: "center", mb: { xs: 4, md: 5.5 } }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 1.5,
                mb: 1.5,
              }}
            >
              <Box sx={{ flex: 1, maxWidth: 72, height: 1, bgcolor: alpha(theme.palette.error.main, 0.35) }} />
              <Typography
                sx={{
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: theme.palette.primary.main,
                }}
              >
                My Expertise
              </Typography>
              <Box sx={{ flex: 1, maxWidth: 72, height: 1, bgcolor: alpha(theme.palette.error.main, 0.35) }} />
            </Box>

            <Typography
              variant="h3"
              component="h2"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "2rem", md: "2.75rem" },
                lineHeight: 1.15,
                // color: theme.palette.primary.main,
                mb: 1.5,
              }}
            >
              Skills & Technologies
              
            </Typography>

            <Typography
              color="text.secondary"
              sx={{
                maxWidth: 560,
                mx: "auto",
                fontSize: { xs: "0.95rem", md: "1.02rem" },
                lineHeight: 1.75,
              }}
            >
              Technologies and tools I use to build fast, secure, and scalable web applications.
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", lg: "repeat(3, minmax(0, 1fr))" },
              gap: { xs: 2, md: 2.5 },
            }}
          >
            {skillCategories.map((category) => (
              <CategoryCard key={category.title} category={category} />
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};
