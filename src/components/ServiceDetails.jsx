import React, { useState, useRef, useEffect } from "react";
import {
  Container,
  Grid,
  Typography,
  Box,
  Button,
  Dialog,
  DialogContent,
  IconButton,
  useTheme,
  useMediaQuery,
  Slide,
  Paper,
} from "@mui/material";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import CTA2 from "./cta2";
import Contact from "./Contact";
import {
  FaTimes,
  FaCheckCircle,
  FaChevronLeft,
  FaChevronRight,
  FaPause,
  FaPlay,
} from "react-icons/fa";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";
import Slider from "../lib/Slider";

const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "Physical Therapy & Sports Medicine Services",
  "url": "https://m2mdfw.com/services",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "item": {
        "@type": "Service",
        "@id": "https://m2mdfw.com/services#physical-therapy",
        "name": "Physical Therapy",
        "url": "https://m2mdfw.com/services#physical-therapy",
        "description": "Evaluation and treatment for orthopedic injuries and post-operative rehabilitation. Includes manual therapy, soft tissue release, dry needling, cupping, therapeutic exercise, blood flow restriction, and neuromuscular re-education.",
        "provider": { "@id": "https://m2mdfw.com/#business" },
        "areaServed": "Dallas-Fort Worth Metroplex",
        "serviceType": "Physical Therapy"
      }
    },
    {
      "@type": "ListItem",
      "position": 2,
      "item": {
        "@type": "Service",
        "@id": "https://m2mdfw.com/services#athletic-recovery",
        "name": "Athletic Recovery",
        "url": "https://m2mdfw.com/services#athletic-recovery",
        "description": "Improve performance and recover faster between games, practices, and events. Includes dry needling, cupping therapy, Graston/IASTM, mobility tune-up, stretch therapy, and Normatec compression.",
        "provider": { "@id": "https://m2mdfw.com/#business" },
        "areaServed": "Dallas-Fort Worth Metroplex",
        "serviceType": "Athletic Recovery"
      }
    },
    {
      "@type": "ListItem",
      "position": 3,
      "item": {
        "@type": "Service",
        "@id": "https://m2mdfw.com/services#injury-prevention",
        "name": "Injury Prevention",
        "url": "https://m2mdfw.com/services#injury-prevention",
        "description": "Improve overall sport performance and career longevity by addressing muscular imbalances and movement deficits. Includes movement analysis, mobility screen, sport performance assessment, and running analysis.",
        "provider": { "@id": "https://m2mdfw.com/#business" },
        "areaServed": "Dallas-Fort Worth Metroplex",
        "serviceType": "Injury Prevention"
      }
    }
  ]
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://m2mdfw.com/" },
    { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://m2mdfw.com/services" }
  ]
};

/* ---------- Arrows ---------- */
// react-slick passes onClick plus className/style; we only need onClick.
const arrowSx = {
  position: "absolute", top: "50%", transform: "translateY(-50%)",
  zIndex: 2, color: "#fff", p: 1.2, "&:hover": { color: "#C8102E" },
};

const CustomPrevArrow = ({ onClick }) => (
  <IconButton onClick={onClick} aria-label="Previous photo" sx={{ ...arrowSx, left: -30 }}>
    <FaChevronLeft />
  </IconButton>
);

const CustomNextArrow = ({ onClick }) => (
  <IconButton onClick={onClick} aria-label="Next photo" sx={{ ...arrowSx, right: -30 }}>
    <FaChevronRight />
  </IconButton>
);

/* ---------- Photo carousel with a pause control ---------- */
function ServiceImageCarousel({ images, title }) {
  const sliderRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      sliderRef.current?.slickPause();
      setPaused(true);
    }
  }, [reducedMotion]);

  const togglePause = () => {
    if (paused) sliderRef.current?.slickPlay();
    else sliderRef.current?.slickPause();
    setPaused(!paused);
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    pauseOnFocus: true,
    arrows: true,
    prevArrow: <CustomPrevArrow />,
    nextArrow: <CustomNextArrow />,
    adaptiveHeight: false, // keep a uniform height for all slides
    appendDots: (dots) => (
      <Box component="ul" sx={{ mt: 2, display: "flex", justifyContent: "center" }}>
        {dots}
      </Box>
    ),
    customPaging: (i) => (
      // slick-theme.css hides this text (font-size: 0) and draws a dot instead.
      <button type="button">{`Show photo ${i + 1} of ${images.length}`}</button>
    ),
  };

  return (
    <Box
      component="section"
      aria-roledescription="carousel"
      aria-label={`${title} photos`}
      sx={{
        position: "relative",
        "& .slick-dots li button:before": { color: "#fff", fontSize: "10px", opacity: 0.6 },
        "& .slick-dots li.slick-active button:before": { color: "#C8102E", opacity: 1 },
      }}
    >
      <Slider ref={sliderRef} {...settings}>
        {images.map((img, i) => (
          <UniformSlide key={i} src={img} alt={`${title.toLowerCase()} at Made 2 Move, photo ${i + 1}`} />
        ))}
      </Slider>
      <IconButton
        onClick={togglePause}
        aria-label={paused ? "Play photo slideshow" : "Pause photo slideshow"}
        size="small"
        sx={{
          position: "absolute", bottom: 4, right: 0, color: "#fff",
          backgroundColor: "rgba(255,255,255,0.12)",
          "&:hover": { backgroundColor: "rgba(255,255,255,0.25)" },
        }}
      >
        {paused ? <FaPlay size={12} /> : <FaPause size={12} />}
      </IconButton>
    </Box>
  );
}

/* ---------- Uniform slide frame (enforces size) ---------- */
function UniformSlide({ src, alt }) {
  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        // Uniform, responsive aspect ratio
        aspectRatio: { xs: "3 / 4", sm: "3 / 4", md: "3 / 4" },
        borderRadius: 2,
        overflow: "hidden",
        background:
          "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.06), transparent 60%)",
        boxShadow: "0px 10px 30px rgba(0,0,0,0.5)",
      }}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",      // center-crop to fill frame
          objectPosition: "center" // tweak if a subject is off-center
        }}
      />
    </Box>
  );
}

/* ---------- Data ---------- */
const services = [
  {
    id: "physical-therapy",
    title: "PHYSICAL THERAPY",
    images: [
      "/images/physical-therapy/pt1.webp",
      "/images/physical-therapy/pt2.webp",
      "/images/physical-therapy/pt3.webp",
      "/images/physical-therapy/pt4.webp",
      "/images/physical-therapy/pt5.webp",
    ],
    intro:
      "Evaluation and treatment for orthopedic injuries and post-operative rehabilitation.",
    description: [
      "Manual Therapy",
      "Soft Tissue Release",
      "Fascial Mobilization",
      "Active Release Techniques",
      "Joint Mobilization/Manipulation",
      "Therapeutic Exercise",
      "Neuromuscular Re-education",
      "Blood Flow Restriction",
      "Modalities (Dry Needling, Cupping Therapy)",
      "Injury Management/Risk Reduction",
    ],
    outro:
      "An initial evaluation will be performed to address your injury, pain, limitations, and other movement deficits. Based on your goals and sport, an individualized treatment plan will be created for you.",
    outro2: "",
  },
  {
    id: "athletic-recovery",
    title: "RECOVERY",
    images: [
      "/images/recovery/r1.webp",
      "/images/recovery/r2.webp",
      "/images/recovery/r3.webp",
      "/images/recovery/r4.webp",
      "/images/recovery/r5.webp",
    ],
    intro:
      "Improve your performance and recover faster between games/practices & events.",
    description: [
      "Dry Needling",
      "Cupping Therapy",
      "Graston/IASTM",
      "Mobility Tune-up",
      "Manual Therapy",
      "Electro Therapy",
      "Stretch Therapy",
      "Normatec Compression & Hyperice products",
    ],
    // outro:
    //   "Recovery services require an initial evaluation in order for us to individualize the treatment to YOU and allow you to perform at your peak potential.",
    outro2: "Team recovery available upon request.",
  },
  {
    id: "injury-prevention",
    title: "INJURY PREVENTION",
    images: [
      "/images/injury-prevention/ip1.webp",
      "/images/injury-prevention/ip2.webp",
      "/images/injury-prevention/ip3.webp",
      "/images/injury-prevention/ip4.webp",
    ],
    intro:
      "Improve your overall performance in your sport and extend your career longevity by addressing muscular imbalances and movement deficits.",
    description: [
      "Movement Analysis",
      "Mobility Screen",
      "Sport Performance Assessment",
      "Running Analysis",
    ],
    // outro:
    //   "Injury prevention services require an initial evaluation in order for us to individualize the treatment to YOU and allow you to perform at your peak potential.",
    outro2: "Team injury prevention available upon request.",
  },
];

const ServiceDetails = () => {
  const [openModal, setOpenModal] = useState(false);
  const handleOpenModal = () => setOpenModal(true);
  const handleCloseModal = () => setOpenModal(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(servicesSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>
      <Box component="article" sx={{ background: "#000", py: { xs: 1, md: 6 } }}>
        <Container maxWidth="lg" sx={{ px: { xs: 2, md: 3 } }}>
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Typography
              component="h1"
              variant={isMobile ? "h2" : "h1"}
              sx={{
                py: 6,
                textAlign: "center",
                fontWeight: "bold",
                color: "#fff",
                textTransform: "uppercase",
              }}
            >
              Services
            </Typography>
          </motion.div>

          {services.map((service, index) => (
            <Paper
              id={service.id}
              key={service.id}
              elevation={6}
              sx={{
                p: 4,
                mb: 6,
                borderRadius: "24px",
                backgroundColor: "rgba(255, 255, 255, 0.03)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              <Grid container spacing={4} alignItems="center">
                {/* Images (uniform) */}
                <Grid item xs={12} md={6}>
                  <motion.div
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  >
                    <ServiceImageCarousel images={service.images} title={service.title} />
                  </motion.div>
                </Grid>

                {/* Text */}
                <Grid item xs={12} md={6} sx={{ textAlign: { xs: "center", md: "left" } }}>
                  <motion.div
                    initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  >
                    <Typography
                      component="h2"
                      variant="h4"
                      sx={{
                        color: "#C8102E",
                        fontWeight: "bold",
                        textTransform: "uppercase",
                        letterSpacing: "1.5px",
                        mb: 2,
                      }}
                    >
                      {service.title}
                    </Typography>

                    {service.intro && (
                      <Typography
                        component="p"
                        variant="h6"
                        sx={{
                          color: "#ccc",
                          fontWeight: 500,
                          fontStyle: "italic",
                          mb: 2,
                          fontSize: "1.1rem",
                          lineHeight: 1.7,
                        }}
                      >
                        {service.intro}
                      </Typography>
                    )}

                    <ul style={{ listStyle: "none", padding: 0, margin: 0, textAlign: "left" }}>
                      {service.description.map((item, i) => (
                        <li
                          key={i}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            color: "#fff",
                            fontSize: "1.1rem",
                            marginBottom: "0.7rem",
                            transition: "transform 0.2s ease-in-out",
                            cursor: "default",
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.transform = "translateX(8px)")}
                          onMouseLeave={(e) => (e.currentTarget.style.transform = "translateX(0)")}
                        >
                          <FaCheckCircle style={{ color: "#C8102E", marginRight: 12, minWidth: 20 }} />
                          {item}
                        </li>
                      ))}
                    </ul>

                    {service.outro && (
                      <Typography component="p" variant="h6" sx={{ color: "#ccc", mt: 2, fontWeight: 500, fontStyle: "italic", fontSize: "1.1rem", lineHeight: 1.7 }}>
                        {service.outro}
                      </Typography>
                    )}

                    {service.outro2 && (
                      <Typography component="p" variant="h6" sx={{ color: "#ccc", mt: 2, fontWeight: 500, fontStyle: "italic", fontSize: "1.1rem", lineHeight: 1.7 }}>
                        {service.outro2}
                      </Typography>
                    )}

                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} transition={{ type: "spring", stiffness: 300 }}>
                      <Button
                        variant="contained"
                        onClick={handleOpenModal}
                        sx={{
                          mt: 3,
                          background: "#C8102E",
                          color: "#fff",
                          fontWeight: "bold",
                          px: { xs: 3, md: 5 },
                          py: { xs: 1, md: 1.5 },
                          fontSize: { xs: "0.9rem", md: "1.1rem" },
                          borderRadius: "30px",
                          boxShadow: "0 4px 15px rgba(249, 75, 61, 0.4)",
                          "&:hover": { background: "#fff", color: "#C8102E" },
                        }}
                      >
                        Book Now
                      </Button>
                    </motion.div>
                  </motion.div>
                </Grid>
              </Grid>
            </Paper>
          ))}
        </Container>

        {/* Modal */}
        <Dialog
          open={openModal}
          aria-label="Book an appointment"
          onClose={handleCloseModal}
          maxWidth="lg"
          fullWidth
          TransitionComponent={Slide}
          TransitionProps={{ direction: "up" }}
        >
          <DialogContent sx={{ position: "relative", padding: 0 }}>
            <IconButton
              onClick={handleCloseModal}
              aria-label="Close booking form"
              sx={{
                position: "absolute",
                top: 10,
                right: 10,
                backgroundColor: "white",
                "&:hover": { backgroundColor: "lightgray" },
              }}
            >
              <FaTimes color="#000" />
            </IconButton>
            <iframe
              src="https://form.jotform.com/242896129509165"
              width="100%"
              height="100%"
              style={{ border: "none", minHeight: 600, height: "calc(100vh - 100px)" }}
              title="Book an appointment form"
            />
          </DialogContent>
        </Dialog>
      </Box>

      <CTA2 />
      <Contact />
    </>
  );
};


export default ServiceDetails;
