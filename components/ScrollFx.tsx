"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { initScrollFx } from "@/lib/scrollFx";

/** Runs the scroll animations for whichever page is mounted. */
export function ScrollFx() {
  const pathname = usePathname();
  useEffect(() => initScrollFx(), [pathname]);
  return null;
}
