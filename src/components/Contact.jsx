import React, { useState, useEffect } from "react";
import DOMPurify from "dompurify";
import {
  Grid,
  Box,
  TextField,
  Button,
  Typography,
  Card,
  CardContent,
  useMediaQuery,
} from "@mui/material";
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaCar } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import emailjs from "emailjs-com";

const Contact = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const location = useLocation();
  const isAboutPage = location.pathname.includes("about");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    city: "",
    services: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [cooldown, setCooldown] = useState(false);
  // Announced to screen readers via the role="status" region below the form.
  const [status, setStatus] = useState({ type: "", text: "" });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validateForm = () => {
    let newErrors = {};
    if (!formData.firstName.trim())
      newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim()))
      newErrors.email = "Enter a valid email address, like name@example.com";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cooldown) return;

    const newErrors = validateForm();
    setErrors(newErrors);
    const firstInvalid = Object.keys(newErrors)[0];
    if (firstInvalid) {
      setStatus({ type: "error", text: "Please fix the highlighted fields and try again." });
      document.querySelector(`form [name="${firstInvalid}"]`)?.focus();
      return;
    }
    setStatus({ type: "", text: "" });

    setCooldown(true);
    setTimeout(() => setCooldown(false), 15000); // 15s cooldown

    // 🧼 Sanitize input with DOMPurify
    const cleanData = {
      firstName: DOMPurify.sanitize(formData.firstName),
      lastName: DOMPurify.sanitize(formData.lastName),
      phone: DOMPurify.sanitize(formData.phone),
      email: DOMPurify.sanitize(formData.email),
      city: DOMPurify.sanitize(formData.city),
      services: DOMPurify.sanitize(formData.services),
      message: DOMPurify.sanitize(formData.message),
    };

    const templateParams = {
      name: `${cleanData.firstName} ${cleanData.lastName}`,
      from_email: cleanData.email,
      message: cleanData.message,
      phone: cleanData.phone,
      city: cleanData.city,
      services: cleanData.services,
    };

    emailjs
      .send(
        "service_pl9hftf",
        "template_yierqza",
        templateParams,
        "IJjDD9FPCyRdlPMm0"
      )
      .then((response) => {
        setStatus({ type: "success", text: "Thanks! Your message was sent. We'll be in touch soon." });
        console.log("Email sent:", response.status, response.text);
        setFormData({
          firstName: "",
          lastName: "",
          phone: "",
          email: "",
          city: "",
          services: "",
          message: "",
        });
      })
      .catch((error) => {
        setStatus({
          type: "error",
          text: "Sorry, your message could not be sent. Please try again or email info@m2mdfw.com.",
        });
        console.error("Email error:", error);
      });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            document
              .querySelectorAll(".animate-on-scroll")
              .forEach((el) => el.classList.add("animate"));
          }
        });
      },
      { threshold: 0.2 }
    );

    const target = document.querySelector(".contact-section");
    if (target) observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <Box
      sx={{
        backgroundColor: isAboutPage ? "#1f1f1f" : "#000",
        width: "100%",
        padding: 2,
      }}
    >
      <Box
        sx={{ py: 4, px: "10px", maxWidth: "1200px", margin: "auto" }}
        id="contact"
      >
        <Typography
          component="h2"
          variant={isMobile ? "h3" : "h2"}
          sx={{ mb: 2, fontWeight: "bold", color: "#fff", textAlign: "center" }}
        >
          CONTACT US
        </Typography>
        <Grid container spacing={4} alignItems="stretch">
          {/* Left Side */}
          <Grid item xs={12} md={5} sx={{ display: "flex" }}>
            <Card sx={{ backgroundColor: "#f8f9fa", flexGrow: 1 }}>
              <CardContent
                sx={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-evenly",
                  height: "100%",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                  <FaEnvelope
                    size={24}
                    style={{ marginRight: 10, color: "#000" }}
                  />
                  <Box>
                    <Typography component="h3" variant="h6">Email Us</Typography>
                    <Typography variant="body2">info@m2mdfw.com</Typography>
                  </Box>
                </Box>

                <Box sx={{ display: "flex", alignItems: "flex-start", mb: 2 }}>
                  <Box sx={{ mt: "4px", mr: 1 }}>
                    <FaCar size={24} style={{ color: "#000" }} />
                  </Box>
                  <Box sx={{ width: "100%" }}>
                    <Typography component="h3" variant="h6">Location</Typography>
                    <Typography variant="body2">
                      M2M is a Sports Medicine and Physical Therapy company that
                      offers services in the Dallas-Fort Worth Metroplex. We
                      offer mobile concierge services, but we also have a
                      location in the Dallas area. For concierge services, we
                      will come to your home or facility. For our Dallas
                      location, we operate out of Park Cities Personal Training
                      (PCPT) in the Knox/Highland Park area.
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ marginTop: 2 }}>
                  <iframe
                    title="Map showing the Made 2 Move location in Dallas"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1338.2899300661918!2d-96.79229958215073!3d32.82257382388968!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864e9efde6e3e3e5%3A0xf5e92ba54793f9ed!2sPark%20Cities%20Personal%20Training!5e0!3m2!1sen!2sus!4v1740681091437!5m2!1sen!2sus"
                    width="100%"
                    height="250"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Right Side - Form */}
          <Grid item xs={12} md={7} sx={{ display: "flex" }}>
            <Box
              component="form"
              onSubmit={handleSubmit}
              noValidate
              aria-label="Contact form"
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2,
                backgroundColor: "#fff",
                padding: "20px",
                boxShadow: 3,
                borderRadius: 2,
                flexGrow: 1,
              }}
            >
              <Typography variant="body2" sx={{ color: "#333" }}>
                Fields marked * are required.
              </Typography>
              <TextField
                label="First Name *"
                slotProps={{ htmlInput: { required: true, "aria-required": true } }}
                autoComplete="given-name"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                error={!!errors.firstName}
                helperText={errors.firstName}
              />
              <TextField
                label="Last Name *"
                slotProps={{ htmlInput: { required: true, "aria-required": true } }}
                autoComplete="family-name"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                error={!!errors.lastName}
                helperText={errors.lastName}
              />
              <TextField
                label="Phone Number *"
                slotProps={{ htmlInput: { required: true, "aria-required": true } }}
                autoComplete="tel"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                error={!!errors.phone}
                helperText={errors.phone}
                fullWidth
              />
              <TextField
                label="Email *"
                slotProps={{ htmlInput: { required: true, "aria-required": true } }}
                autoComplete="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                error={!!errors.email}
                helperText={errors.email}
                fullWidth
              />
              <TextField
                label="City *"
                slotProps={{ htmlInput: { required: true, "aria-required": true } }}
                autoComplete="address-level2"
                name="city"
                value={formData.city}
                onChange={handleChange}
                error={!!errors.city}
                helperText={errors.city}
                fullWidth
              />
              <TextField
                label="Services Needed (Optional)"
                name="services"
                value={formData.services}
                onChange={handleChange}
                fullWidth
              />
              <TextField
                label="Message *"
                slotProps={{ htmlInput: { required: true, "aria-required": true } }}
                name="message"
                value={formData.message}
                onChange={handleChange}
                error={!!errors.message}
                helperText={errors.message}
                multiline
                rows={4}
                fullWidth
              />
              <Button
                type="submit"
                variant="contained"
                sx={{
                  backgroundColor: "#000",
                  color: "white",
                  "&:hover": { backgroundColor: "#C8102E", color: "#fff" },
                }}
                disabled={cooldown}
              >
                {cooldown ? "Please wait..." : "Send Message"}
              </Button>
              <Typography
                role="status"
                aria-live="polite"
                sx={{
                  minHeight: "1.5em",
                  fontWeight: 600,
                  color: status.type === "error" ? "#B00020" : "#1B5E20",
                }}
              >
                {status.text}
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default Contact;
