// react-marquee-slider is CommonJS; see ./Slider.js for why this shim exists.
import MarqueeModule from "react-marquee-slider";

const Marquee = MarqueeModule.default ?? MarqueeModule;
export default Marquee;
