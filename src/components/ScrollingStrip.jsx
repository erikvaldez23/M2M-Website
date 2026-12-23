import PropTypes from "prop-types";
import "./ScrollingStrip.css";

/**
 * Endless horizontal scroll built with a CSS animation.
 *
 * The items are rendered twice so the loop has no gap. The first copy is the
 * real content: screen readers read it and keyboard users can tab into it.
 * The second copy is a purely visual repeat. It starts off-screen and is
 * hidden from assistive technology (aria-hidden + inert), so nothing is ever
 * announced twice.
 *
 * Scrolling pauses when `paused` is true, on hover, and while anything
 * inside has keyboard focus. It never moves for visitors who set
 * "reduce motion" in their OS (see ScrollingStrip.css).
 */
export default function ScrollingStrip({
  items,
  getKey,
  renderItem,
  label,
  paused = false,
  secondsPerItem = 4,
  direction = "left",
}) {
  const duration = `${Math.max(items.length, 1) * secondsPerItem}s`;

  return (
    <div className="strip">
      <div
        className={`strip-track strip-${direction}${paused ? " strip-paused" : ""}`}
        style={{ animationDuration: duration }}
      >
        <ul className="strip-group" aria-label={label}>
          {items.map((item) => (
            <li key={getKey(item)} className="strip-item">
              {renderItem(item, { isCopy: false })}
            </li>
          ))}
        </ul>
        <ul className="strip-group" aria-hidden="true" inert="">
          {items.map((item) => (
            <li key={getKey(item)} className="strip-item">
              {renderItem(item, { isCopy: true })}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

ScrollingStrip.propTypes = {
  items: PropTypes.array.isRequired,
  getKey: PropTypes.func.isRequired,
  renderItem: PropTypes.func.isRequired,
  label: PropTypes.string,
  paused: PropTypes.bool,
  secondsPerItem: PropTypes.number,
  direction: PropTypes.oneOf(["left", "right"]),
};
