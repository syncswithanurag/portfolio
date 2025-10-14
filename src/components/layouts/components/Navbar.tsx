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

const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Skills", path: "/skills" },
  { name: "Projects", path: "/projects" },
  { name: "Experience", path: "/experience" },
  { name: "Contact", path: "/contact" },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;
  const handleDrawerToggle = () => setMobileOpen((prev) => !prev);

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
      <Toolbar sx={{ justifyContent: "space-between" }}>
        {/* Logo */}
        <Typography
          component={Link}
          to="/"
          variant="h6"
          sx={{
            fontWeight: "bold",
            color: "text.primary",
            textDecoration: "none",
          }}
        >
          React Dev<span style={{ color: "#3b82f6" }}>.</span>
        </Typography>

        {/* Desktop Navigation */}
        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            alignItems: "center",
            gap: 3,
          }}
        >
          {navItems.map((item) => (
            <Button
              key={item.path}
              component={Link}
              to={item.path}
              color="inherit"
              sx={{
                fontSize: "0.875rem",
                fontWeight: 500,
                textTransform: "none",
                borderRadius: "20px",
                color: isActive(item.path) ? "primary.main" : "text.primary",
                "&:hover": { color: "primary.main" },
              }}
            >
              {item.name}
            </Button>
          ))}
          <Button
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

        {/* Mobile Menu Button */}
        <IconButton
          color="inherit"
          onClick={handleDrawerToggle}
          sx={{ display: { md: "none" } }}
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
            pt: 8,
            pb: 4,
            px: 2,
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
