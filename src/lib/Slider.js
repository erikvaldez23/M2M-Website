// react-slick is CommonJS. In the browser bundle its default export is the Slider
// component; when Node loads it during build-time prerendering, the component is
// nested under `.default`. This shim returns the component in both cases.
import SlickModule from "react-slick";

const Slider = SlickModule.default ?? SlickModule;
export default Slider;
