import React, { useState, useEffect } from "react";
import { Link as RouterLink, useNavigate, useLocation } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  IconButton,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Button,
  Dialog,
  DialogContent,
  Menu,
  MenuItem,
} from "@mui/material";
import {
  FaBars,
  FaTimes,
  FaFacebook,
  FaTiktok,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa"; // ✅ Import Icons
import { useMediaQuery } from "@mui/material";
import { styled } from "@mui/system";
import logo from "../../public/logo-1.png"; // Ensure correct path

const NavbarContainer = styled(Box)({
  width: "100%",
  maxWidth: "1200px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  margin: "0 auto",
});

const NAV_HREFS = {
  about: "/about",
  services: "/services",
  reviews: "/#reviews",
  faq: "/faq",
  contact: "/#contact",
};
const MOBILE_NAV_QUERY = "@media (max-width: 1500px)";

const Topbar = ({ notFound }) => {
  // Accepting `notFound` prop
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Detect Scroll Position
  useEffect(() => {
    const handleScroll = () => setScrolling(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const subPages = ["about", "gallery", "faq", "services"]; // Add more subpages here if needed

    if (subPages.includes(sectionId)) {
      // Navigate to the subpage instead of scrolling
      navigate(`/${sectionId}`);
      setDrawerOpen(false);
      return;
    }

    if (location.pathname !== "/") {
      // If not on the homepage, navigate to home and scroll to the section
      navigate("/", { state: { scrollTo: sectionId } });
      setDrawerOpen(false);
      return;
    }

    // Scroll to section on the homepage
    const targetSection = document.getElementById(sectionId);
    if (!targetSection) return;

    const offset = 80; // Adjust offset based on your Topbar height
    const targetPosition =
      targetSection.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({ top: targetPosition, behavior: "smooth" });
    setDrawerOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => setScrolling(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleServicesClick = (event) => {
    setAnchorEl(event.currentTarget); // Open dropdown
  };

  const handleClose = () => {
    setAnchorEl(null); // Close dropdown
  };

  // 🏆 Handlers for Modal
  const handleOpenQuote = () => {
    // Close the mobile drawer first, then open the dialog on the next tick.
    // Toggling both MUI modals in the same event handler can make the
    // scroll-lock they apply to <body> fail to release (most visible in
    // Chrome), leaving the whole page stuck unable to scroll.
    setDrawerOpen(false);
    setTimeout(() => setQuoteOpen(true), 0);
  };

  const handleCloseQuote = () => {
    setQuoteOpen(false);
  };

  return (
    <>
      <AppBar
        component="header"
        position="fixed"
        sx={{
          backgroundColor: notFound
            ? "#000"
            : scrolling
              ? "#000"
              : "transparent",
          backdropFilter: scrolling && !notFound ? "blur(10px)" : "none",
          color: notFound || scrolling ? "#fff" : "#fff",
          boxShadow:
            scrolling && !notFound ? "0 2px 10px rgba(0, 0, 0, 0.1)" : "none",
          transition: "all 0.3s ease-in-out",
          width: "100vw",
          left: 0,
          top: 0,
          zIndex: 1100,
        }}
      >
        <Toolbar sx={{ justifyContent: "center", padding: "0 20px" }}>
          <NavbarContainer>
            <Box
              display="flex"
              alignItems="center"
              sx={{
                cursor: "pointer",
                transition: "transform 0.3s",
                "&:hover": { transform: "scale(1.05)" },
              }}
              onClick={() => {
                if (location.pathname === "/") {
                  window.scrollTo({ top: 0, behavior: "smooth" }); // ✅ Scroll to top
                } else {
                  navigate("/"); // ✅ Navigate to homepage if on another page
                }
              }}
            >
              <Box
                display="flex"
                alignItems="center"
                sx={{
                  cursor: "pointer",
                  transition: "transform 0.3s",
                  "&:hover": { transform: "scale(1.05)" },
                  ml: 0, // No margin left
                  flexGrow: { xs: 1, md: 0 }, // Helps spacing on mobile
                }}
                component={RouterLink}
                to="/"
                aria-label="Made 2 Move home"
              >
                <Box
                  component="img"
                  src={logo}
                  alt="Made 2 Move Sports Medicine & Physical Therapy"
                  sx={{
                    display: { xs: scrolling ? "block" : "none", sm: "block" },
                    height: scrolling ? "55px" : { sm: "55px", md: "55px" },
                    transition: "all 0.3s ease-in-out",
                    width: "auto",
                    maxWidth: scrolling
                      ? "350px"
                      : { sm: "300px", md: "350px" },
                    marginLeft: { xs: "-20px", sm: "-10px", md: "-10px" },
                  }}
                />
              </Box>
            </Box>

            {/* Desktop Navigation */}
            {(
              <Box component="nav" aria-label="Primary navigation" gap={4} sx={{ display: "flex", [MOBILE_NAV_QUERY]: { display: "none" } }}>
                {["About", "Services", "Reviews", "FAQ", "Contact"].map(
                  (item) => (
                    <Button
                      key={item}
                      color="inherit"
                      component="a"
                      href={NAV_HREFS[item.toLowerCase()]}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.toLowerCase());
                      }}
                      sx={{
                        fontSize: "25px",
                        fontWeight: 600,
                        letterSpacing: "1.5px",
                        textTransform: "uppercase",
                        position: "relative",
                        padding: "10px 20px",
                        color: scrolling ? "#fff" : "#fff", // Dynamic text color
                        transition: "all 0.3s ease-in-out",
                        "&:after": {
                          content: '""',
                          position: "absolute",
                          width: "0%",
                          height: "3px",
                          bottom: "0",
                          left: "50%",
                          transform: "translateX(-50%)",
                          background: "#C8102E", // Gradient underline
                          transition: "width 0.4s ease-in-out",
                          borderRadius: "2px",
                        },
                        "&:hover": {
                          color: "#C8102E", // Bright hover color
                          textShadow: "0 0 8px rgba(0, 198, 255, 0.8)", // Glowing text
                          "&:after": { width: "100%" }, // Underline expands
                        },
                      }}
                    >
                      {item}
                    </Button>
                  )
                )}
              </Box>
            )}
            {(
              <IconButton
                edge="start"
                color="inherit"
                aria-label="Open menu"
                aria-expanded={drawerOpen}
                onClick={() => setDrawerOpen(true)}
                sx={{ fontSize: 30, display: "none", [MOBILE_NAV_QUERY]: { display: "inline-flex" } }}
              >
                <FaBars />
              </IconButton>
            )}
          </NavbarContainer>
        </Toolbar>
      </AppBar>

      {/* 🏆 Mobile Drawer */}
      <Drawer
        anchor="top"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        transitionDuration={500}
        sx={{
          "& .MuiDrawer-paper": {
            backgroundColor: "black",
            color: "white",
            width: "100%",
            height: "100dvh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
            textAlign: "center",
            padding: "5vh 0",
          },
          "& .MuiBackdrop-root": {
            backgroundColor: "#000 !important",
          },
        }}
      >
        {/* 🔹 Close Button (Fixed at the Top-Right) */}
        <Box
          sx={{
            position: "absolute",
            top: "20px",
            right: "20px",
            zIndex: 1000,
          }}
        >
          <IconButton
            onClick={() => setDrawerOpen(false)}
            aria-label="Close menu"
            sx={{
              color: "white",
              fontSize: "30px",
              "&:hover": { color: "#C8102E" },
            }}
          >
            <FaTimes />
          </IconButton>
        </Box>

        {/* 🔹 Navigation Links (Now fully expanding) */}
        <List
          component="nav"
          aria-label="Mobile navigation"
          sx={{
            textAlign: "center",
            flexGrow: 1, // ✅ Forces links to take up space and push buttons down
            display: "flex",
            flexDirection: "column",
            justifyContent: "center", // ✅ Centers links perfectly
            gap: "15px", // ✅ Adds consistent spacing between links
          }}
        >
          {["About", "Services", "Reviews", "FAQ", "Contact"].map((item) => (
            <ListItem
              button
              key={item}
              component="a"
              href={NAV_HREFS[item.toLowerCase()]}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.toLowerCase());
              }}
            >
              <ListItemText
                primary={item}
                primaryTypographyProps={{
                  sx: {
                    fontWeight: "bold",
                    color: "white",
                    textTransform: "uppercase",
                    textAlign: "center",
                    fontSize: "clamp(30px, 4vw, 50px)",
                    lineHeight: "1.2",
                    "&:hover": { color: "#C8102E", cursor: "pointer" },
                  },
                }}
              />
            </ListItem>
          ))}
        </List>

        {/* Buttons & Social Icons in a Tightly Packed Layout */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px", // ✅ Prevents space between buttons and nav links
            width: "100%",
            paddingBottom: "calc(env(safe-area-inset-bottom, 10px) + 10px)", // ✅ Ensures spacing for iPhones
          }}
        >
          {/* Get a Quote Button */}
          <Button
            variant="contained"
            onClick={handleOpenQuote}
            sx={{
              backgroundColor: "#C8102E",
              color: "black",
              fontSize: "22px",
              fontWeight: "bold",
              borderRadius: "40px",
              minWidth: "90%",
              height: "60px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              textTransform: "none",
              "&:hover": {
                backgroundColor: "#000",
                border: "3px solid #fff",
                color: "#fff",
              },
            }}
          >
            BOOK AN APPOINTMENT
          </Button>

          {/* Ask a Question Button */}
          {/* <Button
            variant="contained"
            sx={{
              backgroundColor: "#222",
              color: "white",
              fontSize: "22px",
              fontWeight: "bold",
              borderRadius: "40px",
              minWidth: "90%",
              height: "60px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              textTransform: "none",
              "&:hover": {
                backgroundColor: "#000",
                border: "3px solid #fff",
                color: "#fff",
              },
            }}
          >
            IMPORTANT FORMS
          </Button> */}

          {/* Social Media Icons */}
          <Box
            sx={{
              display: "flex",
              gap: 4,
              mt: "5px", // ✅ Ensures no large gap between buttons & icons
              mb: "calc(env(safe-area-inset-bottom, 10px) + 5px)", // ✅ Accounts for iPhone bottom navbar
            }}
          >
            {[
              { Icon: FaFacebook, label: "Made 2 Move on Facebook", href: "https://www.facebook.com/people/Made-2-Move/61573160043411/" },
              { Icon: FaInstagram, label: "Made 2 Move on Instagram", href: "https://www.instagram.com/m2mdfw/" },
            ].map(({ Icon, label, href }) => (
              <IconButton
                key={href}
                component="a"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} (opens in a new tab)`}
                sx={{
                  color: "white",
                  fontSize: "36px",
                  "&:hover": {
                    color: "#C8102E",
                  },
                }}
              >
                <Icon />
              </IconButton>
            ))}
          </Box>
        </Box>
      </Drawer>

      {/* 🏆 Quote Form Modal */}
      <Dialog
        open={quoteOpen}
        onClose={handleCloseQuote}
        maxWidth="md"
        fullWidth
        aria-label="Book an appointment"
      >
        <DialogContent sx={{ position: "relative", padding: 0 }}>
          {/* Close Button */}
          <IconButton
            onClick={handleCloseQuote}
            aria-label="Close booking form"
            sx={{
              position: "absolute",
              top: 10,
              right: 10,
              backgroundColor: "white",
              "&:hover": { backgroundColor: "lightgray" },
            }}
          >
            <FaTimes />
          </IconButton>

          {/* Embedded Quote Form */}
          <iframe
            src="https://form.jotform.com/242896129509165?fbclid=PAZXh0bgNhZW0CMTEAAaa3dD9pfcoP_2lWZzbv7b0O3LKKznbgtepPD1BR5ufSDO6f1EmNKcHOCnw_aem_EngYIB97_Z77Xr_q5_A-8Q"
            width="100%"
            height="800px"
            style={{ border: "none" }}
            title="Book an appointment form"
          ></iframe>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Topbar;
