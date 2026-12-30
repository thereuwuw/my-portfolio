"use client";

import * as m from "motion/react-m";
import { MascotIllustration, type MascotPose } from "./MascotIllustration";

interface MascotProps {
  pose: MascotPose;
  alt?: string;
  className?: string;
  eager?: boolean;
}

/**
 * The mascot with a gentle float. It bobs twice when it comes into view and
 * then rests, staying under the five second limit in WCAG 2.2.2.
 */
export function Mascot({ className, ...illustration }: MascotProps) {
  return (
    <m.div
      className={className}
      whileInView={{ y: [0, -10, 0, -7, 0] }}
      viewport={{ once: true }}
      transition={{ duration: 4.8, ease: "easeInOut" }}
    >
      <MascotIllustration {...illustration} className="h-auto w-full" />
    </m.div>
  );
}
