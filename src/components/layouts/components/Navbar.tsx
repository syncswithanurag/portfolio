// Navbar.tsx
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  IconButton,
  Button,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { ThemeColorPicker } from "./ThemeColorPicker";
import logo from "../../../../public/my-logo.png"

const RESUME_DOWNLOAD_URL =
  "https://drive.google.com/uc?export=download&id=1NHunOFQKbfdvtyBJDzk-uOznCL_pLZtK";

const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Github", path: "/github" },
  { name: "Contact", path: "/contact" },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;
  const handleDrawerToggle = () => setMobileOpen((prev) => !prev);
  const handleResumeDownload = () => {
    window.location.href = RESUME_DOWNLOAD_URL;
  };

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        backgroundColor: "rgba(255, 255, 255, 0.8)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(0,0,0,0.1)",
        color: "text.primary",
      }}
    >
      <Toolbar
        sx={{
          justifyContent: "space-between",
          minHeight: { xs: 64, sm: 72 },
          px: { xs: 1.5, sm: 2.5, md: 3.5 },
        }}
      >
        {/* Logo */}
        <Box display='flex' flexDirection='row' alignItems='center' gap={{ xs: 0.6, sm: 0.8 }}>
          <img src={logo} width={35} height={35} />
          <Typography
            component={Link}
            color="black"
            mb={{ xs: 0.3, sm: 0.5 }}
            to="/"
            variant="h6"
            sx={{
              fontWeight: "bold",
              textDecoration: "none",
              fontSize: { xs: "1rem", sm: "1.15rem" },
            }}
          >
            portfolio.anurags
          </Typography>
        </Box>

        {/* Desktop Navigation */}
        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            alignItems: "center",
            gap: 2.5,
          }}
        >
          {navItems.map((item) => (
            <Box
              key={item.path}
              component={Link}
              to={item.path}
              sx={{
                fontSize: "0.95rem",
                fontWeight: isActive(item.path) ? 550 : 500,
                textDecoration: "none",
                borderRadius: "20px",
                color: isActive(item.path) ? "primary.main" : "text.primary",
                "&:hover": { color: "primary.main" },
              }}
            >
              {item.name}
            </Box>
          ))}

          <Button
            onClick={handleResumeDownload}
            variant="contained"
            size="small"
            sx={{
              borderRadius: "9999px",
              textTransform: "none",
              fontWeight: 500,
            }}
          >
            Download Resume
          </Button>
          {/* Theme Color Picker */}
          <ThemeColorPicker />
        </Box>

        {/* Mobile Menu Button */}
        <IconButton
          color="inherit"
          onClick={handleDrawerToggle}
          sx={{ display: { md: "none" }, p: 0.75 }}
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </IconButton>
      </Toolbar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="top"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        PaperProps={{
          sx: {
            backgroundColor: "background.paper",
            pt: { xs: 8, sm: 9 },
            pb: 4,
            px: { xs: 2, sm: 3 },
          },
        }}
      >
        <List>
          {navItems.map((item) => (
            <ListItem
              key={item.path}
              component={Link}
              to={item.path}
              onClick={handleDrawerToggle}
              sx={{
                textAlign: "center",
                "& .MuiTypography-root": {
                  color: isActive(item.path) ? "primary.main" : "text.primary",
                  fontWeight: 500,
                },
              }}
            >
              <ListItemText primary={item.name} />
            </ListItem>
          ))}
          <Box display="flex" justifyContent="center" mt={2}>
            <Button
              onClick={handleResumeDownload}
              variant="contained"
              size="small"
              sx={{
                borderRadius: "9999px",
                textTransform: "none",
                fontWeight: 500,
              }}
            >
              Download Resume
            </Button>
          </Box>
        </List>
      </Drawer>
    </AppBar>
  );
};
