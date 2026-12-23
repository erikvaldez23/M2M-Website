import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import PropTypes from "prop-types";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";
import "./ScrollingStrip.css";

/**
 * Endless horizontal scroll that renders every item exactly once.
 *
 * Instead of duplicating the list to fake a loop (which leaves a visible copy
 * that has to be hidden from screen readers), the track slides along and,
 * whenever an item leaves one edge, it is moved to the other end. Screen
 * readers and keyboard users get one ordinary list.
 *
 * Movement pauses when `paused` is true, on hover, and while anything inside
 * has keyboard focus, and never starts for visitors who set "reduce motion"
 * in their OS. The list should be wider than the screen for a seamless loop.
 */
export default function ScrollingStrip({
  items,
  getKey,
  renderItem,
  label,
  paused = false,
  pixelsPerSecond = 40,
  direction = "left",
}) {
  const trackRef = useRef(null);
  const offset = useRef(0); // current translateX in px (always <= 0)
  const [start, setStart] = useState(0); // index of the item shown first
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  const stopped = paused || hovered || focused || reducedMotion;
  const n = items.length;
  const ordered = items.map((_, i) => items[(start + i) % n]);

  useEffect(() => {
    if (stopped || n < 2) return undefined;
    const track = trackRef.current;
    let last = performance.now();
    let frame;

    const step = (now) => {
      const dt = Math.min(now - last, 100) / 1000; // cap long gaps (tab in background)
      last = now;
      const move = pixelsPerSecond * dt;

      if (direction === "left") {
        offset.current -= move;
        const first = track.firstElementChild;
        if (first && -offset.current >= first.offsetWidth) {
          // First item has fully left on the left: move it to the end.
          offset.current += first.offsetWidth;
          flushSync(() => setStart((s) => (s + 1) % n));
        }
      } else {
        offset.current += move;
        if (offset.current >= 0) {
          // Gap opened on the left: bring the last item round to the front.
          const lastItem = track.lastElementChild;
          offset.current -= lastItem ? lastItem.offsetWidth : 0;
          flushSync(() => setStart((s) => (s - 1 + n) % n));
        }
      }

      track.style.transform = `translateX(${offset.current}px)`;
      frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [stopped, n, pixelsPerSecond, direction]);

  return (
    <div
      className="strip"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
    >
      <ul ref={trackRef} className="strip-track" aria-label={label}>
        {ordered.map((item) => (
          <li key={getKey(item)} className="strip-item">
            {renderItem(item)}
          </li>
        ))}
      </ul>
    </div>
  );
}

ScrollingStrip.propTypes = {
  items: PropTypes.array.isRequired,
  getKey: PropTypes.func.isRequired,
  renderItem: PropTypes.func.isRequired,
  label: PropTypes.string,
  paused: PropTypes.bool,
  pixelsPerSecond: PropTypes.number,
  direction: PropTypes.oneOf(["left", "right"]),
};
