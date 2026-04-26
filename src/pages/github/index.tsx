import React from "react";
import {
  Box,
  Card,
  CardContent,
  Chip,
  Grid,
  Link,
  Stack,
  Typography,
} from "@mui/material";
import { OpenInNew } from "@mui/icons-material";

const repos = [
  {
    name: "live-delivery-tracking",
    description:
      "Live delivery tracking system with React, TypeScript, Tailwind, Zustand, React Query, Mapbox, and Node.js + WebSocket backend.",
    tech: ["TypeScript", "React", "WebSocket"],
    url: "https://github.com/syncswithanurag/live-delivery-tracking",
  },
  {
    name: "aabhushanam",
    description: "Artificial jewellery e-commerce store built with TypeScript.",
    tech: ["TypeScript", "E-commerce"],
    url: "https://github.com/syncswithanurag/aabhushanam",
  },
  {
    name: "vite-react-starter",
    description:
      "Minimal Vite + React + TypeScript starter with HMR and ESLint defaults.",
    tech: ["Vite", "React", "TypeScript"],
    url: "https://github.com/syncswithanurag/vite-react-starter",
  },
];

const achievements = ["Pull Shark"];

export const Github: React.FC = () => {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 } }}>
      <Box textAlign="center" mb={8}>
        <Typography variant="h3" fontWeight={700} mb={2}>
          Github
        </Typography>
        <Typography variant="h6" color="text.secondary" maxWidth={700} mx="auto">
          Snapshot of my open-source profile, including contribution activity,
          public repositories, and achievements.
        </Typography>
      </Box>

      <Box sx={{ maxWidth: 1100, mx: "auto", px: { xs: 2, md: 0 } }}>
        <Card variant="outlined" sx={{ borderRadius: 4, mb: 6 }}>
          <CardContent>
            <Typography variant="h5" fontWeight={700} mb={2}>
              Contributions Block Chart
            </Typography>
            <Box
              component="img"
              src="https://ghchart.rshah.org/syncswithanurag"
              alt="syncswithanurag contribution chart"
              sx={{
                width: "100%",
                borderRadius: 2,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
              }}
            />
          </CardContent>
        </Card>

        <Typography variant="h5" fontWeight={700} mb={3}>
          Public Repositories
        </Typography>
        <Grid container spacing={3} mb={6}>
          {repos.map((repo) => (
            <Grid size={{ xs: 12, md: 4 }} key={repo.name}>
              <Card variant="outlined" sx={{ height: "100%", borderRadius: 4 }}>
                <CardContent>
                  <Stack spacing={2}>
                    <Typography variant="h6" fontWeight={700}>
                      {repo.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {repo.description}
                    </Typography>
                    <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
                      {repo.tech.map((item) => (
                        <Chip key={item} label={item} size="small" />
                      ))}
                    </Stack>
                    <Link
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      underline="hover"
                      sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}
                    >
                      View repository <OpenInNew fontSize="small" />
                    </Link>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Typography variant="h5" fontWeight={700} mb={3}>
          Github Achievements
        </Typography>
        <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
          {achievements.map((achievement) => (
            <Chip
              key={achievement}
              label={achievement}
              color="primary"
              variant="outlined"
            />
          ))}
        </Stack>
      </Box>
    </Box>
  );
};
