import { useState } from "react";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography, useTheme } from "@mui/material";
import { alpha } from "@mui/material/styles";

type MilestoneLayout = "date-left" | "date-right";

type Milestone = {
  dateRange: string;
  title: string;
  summary: string;
  company: string;
  body: string;
  layout: MilestoneLayout;
};

const milestones: Milestone[] = [
  {
    dateRange: "Dec 2025 – Present",
    title: "Software Developer",
    summary:
      "Leading frontend architecture for complex workflows, real-time collaboration, and production observability.",
    company: "Bluebash Consulting Pvt Ltd, Mohali (Pb)",
    body:
      "Architected and led frontend solutions for complex product workflows, driving scalable feature delivery across modules. Built LiveKit/WebRTC collaboration, strengthened observability with Sentry, and mentored junior developers.",
    layout: "date-right",
  },
  {
    dateRange: "Dec 2023 – Nov 2025",
    title: "Associate Software Developer",
    summary:
      "Shipping high-traffic React and TypeScript interfaces with reusable UI systems and performance-focused delivery.",
    company: "Bluebash Consulting Pvt Ltd, Mohali (Pb)",
    body:
      "Built scalable, high-performance interfaces with React and TypeScript. Delivered modular component libraries, collaborated across design and backend, and improved rendering, API handling, accessibility, and cross-browser support.",
    layout: "date-left",
  },
  {
    dateRange: "Jul 2023 – Nov 2023",
    title: "Software Developer Internship",
    summary:
      "Contributing responsive features in an agile team while learning production practices from senior engineers.",
    company: "Bluebash Consulting Pvt Ltd, Mohali (Pb)",
    body:
      "Developed responsive features using React and TypeScript in an agile team. Worked with senior developers on debugging, performance optimization, and reusable component development.",
    layout: "date-right",
  },
  {
    dateRange: "Sep 2022 – Feb 2023",
    title: "Software Engineer Intern",
    summary:
      "Building responsive UI with React and CSS, focusing on reusable components and cross-browser quality.",
    company: "Escalon Business Services, Mohali (Pb)",
    body:
      "Built responsive UI features with React and modern CSS. Implemented reusable components, fixed cross-browser layout issues, and participated in code reviews in an agile team.",
    layout: "date-left",
  },
];

const ROW_MIN_HEIGHT_PX = 248;
const TIMELINE_HEIGHT_PX = milestones.length * ROW_MIN_HEIGHT_PX;
const NODE_CYS = milestones.map((_, i) => ROW_MIN_HEIGHT_PX * i + ROW_MIN_HEIGHT_PX / 2);

function TimelineBadge({ label, variant = "primary" }: { label: string; variant?: "primary" | "grey" }) {
  const theme = useTheme();
  const isGrey = variant === "grey";
  return (
    <Box
      component="span"
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: isGrey ? 0.65 : 0,
        width: "fit-content",
        maxWidth: "100%",
        bgcolor: isGrey ? "grey.200" : "primary.light",
        color: isGrey ? "text.secondary" : "primary.main",
        border: isGrey
          ? `1px solid ${alpha(theme.palette.grey[500], 0.4)}`
          : `1px solid ${alpha(theme.palette.primary.main, 0.35)}`,
        borderRadius: "10px",
        px: { xs: 1.5, sm: 2 },
        py: { xs: 0.85, sm: 1 },
        fontWeight: 700,
        fontSize: { xs: "0.8125rem", sm: "0.875rem" },
        lineHeight: 1.35,
        wordBreak: "break-word",
        boxSizing: "border-box",
      }}
    >
      {isGrey ? (
        <AccessTimeRoundedIcon aria-hidden sx={{ fontSize: "1.05em", flexShrink: 0 }} />
      ) : null}
      {label}
    </Box>
  );
}

function TimelineSpine() {
  const theme = useTheme();
  const [cy0, cy1, cy2, cy3] = NODE_CYS;
  const h = TIMELINE_HEIGHT_PX;
  const pathD = [
    `M 40 8`,
    `C 68 ${cy0 * 0.35} 68 ${cy0 * 0.65} 40 ${cy0}`,
    `C 12 ${cy0 + (cy1 - cy0) * 0.35} 12 ${cy0 + (cy1 - cy0) * 0.65} 40 ${cy1}`,
    `C 68 ${cy1 + (cy2 - cy1) * 0.35} 68 ${cy1 + (cy2 - cy1) * 0.65} 40 ${cy2}`,
    `C 12 ${cy2 + (cy3 - cy2) * 0.35} 12 ${cy2 + (cy3 - cy2) * 0.65} 40 ${cy3}`,
    `L 40 ${h - 4}`,
  ].join(" ");

  const lineColor = theme.palette.divider;
  const nodeFill = theme.palette.primary.main;
  const nodeStroke = alpha(theme.palette.primary.dark, 0.35);

  return (
    <svg
      width="80"
      height={h}
      viewBox={`0 0 80 ${h}`}
      preserveAspectRatio="none"
      aria-hidden
      style={{ display: "block" }}
    >
      <path d={pathD} fill="none" stroke={lineColor} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      {[cy0, cy1, cy2, cy3].map((cy, i) => (
        <circle key={i} cx="40" cy={cy} r="6" fill={nodeFill} stroke={nodeStroke} strokeWidth={1.5} />
      ))}
    </svg>
  );
}

export function ExperienceSection() {
  const n = milestones.length;
  const [activeMilestone, setActiveMilestone] = useState<Milestone | null>(null);

  return (
    <Box>
      <Typography variant="h4" component="h2" sx={{ fontWeight: 700, fontSize: { xs: "1.55rem", md: "2rem" }, mb: 3, textAlign: "center" }}>
        Experience
      </Typography>

      <Box sx={{ maxWidth: 920, mx: "auto" }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "minmax(0,1fr) 52px minmax(0,1fr)", md: "minmax(0,1fr) 72px minmax(0,1fr)" },
            gridTemplateRows: `repeat(${n}, minmax(${ROW_MIN_HEIGHT_PX}px, auto))`,
            position: "relative",
          }}
        >
          <Box
            sx={{
              gridColumn: 2,
              gridRow: `1 / ${n + 1}`,
              display: "flex",
              justifyContent: "center",
              alignItems: "stretch",
              zIndex: 0,
              pointerEvents: "none",
            }}
          >
            <TimelineSpine />
          </Box>

          {milestones.map((item, i) => {
            const row = i + 1;

            const roleColumn = (align: "left" | "right") => {
              const end = align === "right";
              return (
                <Box
                  sx={{
                    width: "100%",
                    minWidth: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: end ? "flex-end" : "flex-start",
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: { xs: "0.875rem", sm: "0.9375rem" },
                      letterSpacing: "0.02em",
                      color: "text.primary",
                      lineHeight: 1.35,
                      textAlign: end ? "right" : "left",
                    }}
                  >
                    {item.title}
                  </Typography>

                  <Box
                    sx={{
                      mt: 1,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: end ? "flex-end" : "flex-start",
                      width: "100%",
                    }}
                  >
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        textAlign: end ? "right" : "left",
                        lineHeight: 1.55,
                        fontWeight: 400,
                      }}
                    >
                      {item.summary}{" "}
                      <Box
                        component="button"
                        type="button"
                        onClick={() => setActiveMilestone(item)}
                        sx={{
                          border: 0,
                          p: 0,
                          m: 0,
                          bgcolor: "transparent",
                          color: "primary.main",
                          fontSize: "inherit",
                          lineHeight: "inherit",
                          fontWeight: 600,
                          cursor: "pointer",
                          textDecoration: "none",
                          "&:hover": { textDecoration: "underline" },
                        }}
                      >
                        ...more
                      </Box>
                    </Typography>
                  </Box>

                  <Box sx={{ mt: 1, alignSelf: end ? "flex-end" : "flex-start" }}>
                    <TimelineBadge label={item.company}  />
                  </Box>
                </Box>
              );
            };

            if (item.layout === "date-left") {
              return (
                <Box key={`${item.title}-${item.dateRange}`} sx={{ display: "contents" }}>
                  <Box
                    sx={{
                      gridColumn: 1,
                      gridRow: row,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "flex-end",
                      pr: { xs: 0.5, md: 1.5 },
                      zIndex: 1,
                    }}
                  >
                    <TimelineBadge label={item.dateRange} variant="grey" />
                  </Box>
                  <Box
                    sx={{
                      gridColumn: 3,
                      gridRow: row,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "flex-start",
                      pl: { xs: 0.5, md: 1.5 },
                      zIndex: 1,
                      minWidth: 0,
                      width: "100%",
                    }}
                  >
                    {roleColumn("left")}
                  </Box>
                </Box>
              );
            }

            return (
              <Box key={`${item.title}-${item.dateRange}`} sx={{ display: "contents" }}>
                <Box
                  sx={{
                    gridColumn: 1,
                    gridRow: row,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    pr: { xs: 0.5, md: 1.5 },
                    zIndex: 1,
                    minWidth: 0,
                    width: "100%",
                  }}
                >
                  {roleColumn("right")}
                </Box>
                <Box
                  sx={{
                    gridColumn: 3,
                    gridRow: row,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    pl: { xs: 0.5, md: 1.5 },
                    zIndex: 1,
                  }}
                >
                  <TimelineBadge label={item.dateRange} variant="grey" />
                </Box>
              </Box>
            );
          })}
        </Box>
      </Box>
      <Dialog
        open={Boolean(activeMilestone)}
        onClose={() => setActiveMilestone(null)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle sx={{ pb: 1 }}>
          {activeMilestone?.title}
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.4 }}>
            {activeMilestone?.company} · {activeMilestone?.dateRange}
          </Typography>
        </DialogTitle>
        <DialogContent dividers>
          <Typography variant="body1" sx={{ lineHeight: 1.75 }}>
            {activeMilestone?.body}
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 1.5 }}>
          <Button onClick={() => setActiveMilestone(null)} variant="contained" sx={{ textTransform: "none" }}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
