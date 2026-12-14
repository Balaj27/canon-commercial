"use client";

import { useEffect, useRef } from "react";

export default function MobileNavigation({ children }) {
  const menu = useRef(null);
  const trigger = useRef(null);

  useEffect(() => {
    function closeOutside(event) {
      if (menu.current.open && !menu.current.contains(event.target)) {
        menu.current.open = false;
      }
    }

    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);

  function handleKeys(event) {
    if (event.key === "Escape" && menu.current.open) {
      event.preventDefault();
      menu.current.open = false;
      trigger.current.focus();
    }
  }

  return (
    <details className="mobile-menu" ref={menu} onKeyDown={handleKeys}>
      <summary className="mobile-menu-toggle" ref={trigger}>
        <span className="mobile-menu-open">Menu</span>
        <span className="mobile-menu-close">Close</span>
        <span className="mobile-menu-icon" aria-hidden="true" />
      </summary>
      <div
        className="mobile-menu-panel"
        onClick={(event) => {
          if (event.target.closest("a")) menu.current.open = false;
        }}
      >
        {children}
      </div>
    </details>
  );
}
