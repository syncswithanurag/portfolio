import { useEffect, useRef, useState } from "react";
import { Box, Typography, useTheme } from "@mui/material";
import { alpha } from "@mui/material/styles";
import TokenRoundedIcon from "@mui/icons-material/TokenRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import HtmlRoundedIcon from "@mui/icons-material/HtmlRounded";
import CssRoundedIcon from "@mui/icons-material/CssRounded";
import DeviceHubRoundedIcon from "@mui/icons-material/DeviceHubRounded";
import BuildRoundedIcon from "@mui/icons-material/BuildRounded";
import BugReportRoundedIcon from "@mui/icons-material/BugReportRounded";
import MenuBookRoundedIcon from "@mui/icons-material/MenuBookRounded";
import ApiRoundedIcon from "@mui/icons-material/ApiRounded";
import AccountTreeRoundedIcon from "@mui/icons-material/AccountTreeRounded";
import MonitorHeartRoundedIcon from "@mui/icons-material/MonitorHeartRounded";
import SecurityRoundedIcon from "@mui/icons-material/SecurityRounded";
import SpeedRoundedIcon from "@mui/icons-material/SpeedRounded";
import AccessibilityNewRoundedIcon from "@mui/icons-material/AccessibilityNewRounded";

const skills = [
  { label: "React", icon: TokenRoundedIcon },
  { label: "TypeScript", icon: CodeRoundedIcon },
  { label: "JavaScript (ES6+)", icon: CodeRoundedIcon },
  { label: "HTML5", icon: HtmlRoundedIcon },
  { label: "CSS3", icon: CssRoundedIcon },
  { label: "Redux", icon: DeviceHubRoundedIcon },
  { label: "Zustand", icon: DeviceHubRoundedIcon },
  { label: "Webpack", icon: BuildRoundedIcon },
  { label: "Babel", icon: BuildRoundedIcon },
  { label: "ESLint", icon: BugReportRoundedIcon },
  { label: "Jest", icon: BugReportRoundedIcon },
  { label: "Storybook", icon: MenuBookRoundedIcon },
  { label: "REST API", icon: ApiRoundedIcon },
  { label: "GraphQL", icon: AccountTreeRoundedIcon },
  { label: "Sentry", icon: MonitorHeartRoundedIcon },
  { label: "XSS Prevention", icon: SecurityRoundedIcon },
  { label: "CSRF Prevention", icon: SecurityRoundedIcon },
  { label: "Performance Profiling", icon: SpeedRoundedIcon },
  { label: "WCAG Accessibility", icon: AccessibilityNewRoundedIcon },
];

const loopSkills = [...skills, ...skills];

type TickerTrackProps = {
  duration: string;
};

const TickerTrack = ({ duration }: TickerTrackProps) => {
  return (
    <Box
      className="ticker-track"
      sx={{
        display: "flex",
        width: "max-content",
        gap: { xs: 1, md: 1.2 },
        py: 0.2,
        animation: `ticker ${duration} linear infinite`,
      }}
    >
      {loopSkills.map((skill, index) => {
        const Icon = skill.icon;
        return (
        <Box
          key={`${skill.label}-${index}`}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.8,
            borderRadius: 1.5,
            bgcolor: (theme) => alpha(theme.palette.background.paper, 0.78),
            color: "primary.main",
            border: (theme) => `1px solid ${theme.palette.primary.main}`,
            px: { xs: 1, md: 1.2 },
            py: { xs: 0.65, md: 0.72 },
            boxShadow: "0 2px 8px rgba(15, 23, 42, 0.08)",
            transition: "transform 0.2s ease",
            "&:hover": {
              transform: "translateY(-1px)",
            },
          }}
        >
          <Icon sx={{ fontSize: { xs: 16, md: 18 } }} />
          <Typography
            component="span"
            sx={{
              fontSize: { xs: "0.74rem", md: "0.82rem" },
              fontWeight: 600,
              lineHeight: 1.2,
              letterSpacing: "0.01em",
              whiteSpace: "nowrap",
            }}
          >
            {skill.label}
          </Typography>
        </Box>
      )})}
    </Box>
  );
};

export const SkillsTicker = () => {
  const theme = useTheme();
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const [isStuck, setIsStuck] = useState(false);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsStuck(!entry.isIntersecting);
      },
      { threshold: 0 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Box ref={sentinelRef} sx={{ height: 1 }} />
      <Box
        component="section"
        sx={{
          width: "100%",
          position: "sticky",
          top: { xs: 56, md: 64 },
          zIndex: (theme) => theme.zIndex.appBar - 1,
          pb: { xs: 3.5, md: 5 },
          mt: { xs: -1, md: 0 },
          overflowX: "hidden",
          overflowY: "visible",
          borderTop: `1px solid ${theme.palette.divider}`,
          borderBottom: `1px solid ${theme.palette.divider}`,
          bgcolor: isStuck
            ? alpha(theme.palette.primary.light, 0.5)
            : "primary.light",
          backdropFilter: isStuck ? "blur(4px)" : "none",
          py: { xs: 1.2, md: 1.5 },
          px: { xs: 1.1, md: 1.5 },
          boxShadow: `0 10px 28px ${alpha(theme.palette.common.black, 0.08)}`,
          "&:hover .ticker-track": {
            animationPlayState: "paused",
          },
          "@keyframes ticker": {
            from: { transform: "translateX(0)" },
            to: { transform: "translateX(-50%)" },
          },
        }}
      >
        <Box sx={{ display: "flex", width: "max-content" }}>
          <TickerTrack duration="45s" />
        </Box>

        <Box
          sx={{
            pointerEvents: "none",
            position: "absolute",
            inset: 0,
            "&::before, &::after": {
              content: '""',
              position: "absolute",
              top: 0,
              bottom: 0,
              width: { xs: 36, md: 64 },
              zIndex: 2,
            },
            "&::before": {
              left: 0,
              background: `linear-gradient(90deg, ${theme.palette.background.paper} 10%, ${alpha(
                theme.palette.background.paper,
                0
              )} 100%)`,
            },
            "&::after": {
              right: 0,
              background: `linear-gradient(270deg, ${theme.palette.background.paper} 10%, ${alpha(
                theme.palette.background.paper,
                0
              )} 100%)`,
            },
          }}
        />
      </Box>
    </>
  );
};
