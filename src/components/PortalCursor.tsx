"use client";

import { useEffect } from "react";

/** Applies the flat orange pointer while inside the portal layout. */
export function PortalCursor() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("has-portal-cursor");
    return () => root.classList.remove("has-portal-cursor");
  }, []);

  return null;
}
