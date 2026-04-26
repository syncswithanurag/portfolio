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

const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Skills", path: "/skills" },
  { name: "Projects", path: "/projects" },
  { name: "Experience", path: "/experience" },
  { name: "Github", path: "/github" },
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
        <Box display='flex' flexDirection='row' alignItems='center' gap={0.3}>
          <img src={logo} width={35} height={35} />
          <Typography
            component={Link}
            color="black"
            mb={0.8}
            to="/"
            variant="h6"
            sx={{
              fontWeight: "bold",
              textDecoration: "none",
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
            gap: 3,
          }}
        >
          {navItems.map((item) => (
            <Box
              key={item.path}
              component={Link}
              to={item.path}
              sx={{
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
            component="a"
            href="https://www.linkedin.com/in/anuragvashist/"
            target="_blank"
            rel="noopener noreferrer"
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
              component="a"
              href="https://www.linkedin.com/in/anuragvashist/"
              target="_blank"
              rel="noopener noreferrer"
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
