"use client";

import { useEffect, useRef } from "react";

// Slowly moves a group of posts in an endless loop: axis "x" for posts side by
// side, "y" for a vertical list. A second copy follows the first, so the box
// keeps its normal size. `next` puts other posts in that copy (see the ticker).
export default function AutoMove({
  axis = "x",
  className = "",
  outerClassName = "",
  children,
  next,
  onLoop,
}) {
  const copyRef = useRef(null);

  // Keyboard users should only meet each post once
  useEffect(() => {
    copyRef.current
      ?.querySelectorAll("a, button")
      .forEach((el) => el.setAttribute("tabindex", "-1"));
  });

  return (
    <div className={`auto-move auto-move-${axis} ${outerClassName}`}>
      <div className="auto-move-track" onAnimationIteration={onLoop}>
        <div className={className}>{children}</div>
        <div ref={copyRef} aria-hidden="true" className="auto-move-copy">
          <div className={className}>{next || children}</div>
        </div>
      </div>
    </div>
  );
}
