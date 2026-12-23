import React, { useState, useRef, useEffect } from "react";
import "./Hero.css";
import { Dialog, DialogContent, IconButton, Button } from "@mui/material";
import { FaTimes, FaPause, FaPlay } from "react-icons/fa";
import { motion } from "framer-motion";
import Subhero from "./Subhero"; // Import Subhero
import SubIcons from "./SubIcons";
import wordLogo from "../../public/word-logo.png";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

const Hero = () => {
  const [open, setOpen] = useState(false);
  const [videoPaused, setVideoPaused] = useState(false);
  const videoRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  // Don't autoplay the background video for visitors who asked to reduce motion.
  useEffect(() => {
    if (reducedMotion && videoRef.current) {
      videoRef.current.pause();
      setVideoPaused(true);
    }
  }, [reducedMotion]);

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setVideoPaused(false);
    } else {
      video.pause();
      setVideoPaused(true);
    }
  };

  // Open the modal
  const handleOpen = () => {
    setOpen(true);
  };

  // Close the modal
  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <section className="hero" aria-label="Made 2 Move Sports Medicine hero">
        {/* Video Background */}
        <video
          ref={videoRef}
          className="hero-video"
          autoPlay
          loop
          muted
          playsInline
          aria-label="Black-and-white background video of a Made 2 Move physical therapist guiding an athlete through a resistance band exercise"
          preload="metadata"
          poster="/hero-poster.webp"
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>

        <IconButton
          onClick={toggleVideo}
          aria-label={videoPaused ? "Play background video" : "Pause background video"}
          sx={{
            position: "absolute",
            bottom: 16,
            right: 16,
            zIndex: 3,
            color: "#fff",
            backgroundColor: "rgba(0,0,0,0.6)",
            "&:hover": { backgroundColor: "rgba(0,0,0,0.85)" },
          }}
        >
          {videoPaused ? <FaPlay size={14} /> : <FaPause size={14} />}
        </IconButton>

        {/* Dark Overlay */}
        <div className="overlay"></div>

        {/* Hero Content */}
        <div className="hero-content">
          <h1 style={{ margin: 0, lineHeight: 0 }}>
          <motion.img
            src={wordLogo}
            alt="Made 2 Move Sports Medicine & Physical Therapy in Dallas-Fort Worth"
            className="word-logo"
            initial={{ opacity: 0, scale: 0.8, y: -50 }} // Initial state: hidden, slightly smaller, moves up
            animate={{ opacity: 1, scale: 1, y: 0 }} // Final state: fully visible, normal size
            transition={{
              duration: 1,
              ease: "easeOut",
              delay: 0.2, // Adds a slight delay after page load
            }}
          />
          </h1>

          {/* <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Button
              variant="contained"
              sx={{
                backgroundColor: "transparent",
                color: "#fff",
                fontFamily: "Poppins, sans-serif",
                fontWeight: "bold",
                px: 4,
                py: 1.5,
                border: "3px solid #fff",
                fontSize: "1.1rem",
                borderRadius: "30px",
              }}
            >
              Book Your Appointment
            </Button>
          </motion.div> */}
        </div>

        {/* Subhero Overlay */}
        {/* <Subhero /> */}
        <SubIcons />

        {/* Quote Form Modal */}
        <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
          <DialogContent sx={{ position: "relative", padding: 0 }}>
            {/* Close Button */}
            <IconButton
              onClick={handleClose}
              aria-label="Close"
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
              src="https://app.tintwiz.com/web/cs/gwnvrcfde7mplcffmgqi7sfqo8pcyt1t"
              width="100%"
              height="800px"
              style={{ border: "none" }}
              title="Book an appointment form"
            ></iframe>
          </DialogContent>
        </Dialog>
      </section>
    </>
  );
};

export default Hero;
