import Image from "next/image";

const poses = {
  welcoming: "/mascot/mascot-default.svg",
  thinking: "/mascot/mascot-thinking.svg",
  reading: "/mascot/mascot-reading.svg",
  relaxing: "/mascot/mascot-sleeping.svg",
  celebrating: "/mascot/mascot-happy.svg",
};

export type MascotPose = keyof typeof poses;

interface MascotIllustrationProps {
  pose: MascotPose;
  /** Leave empty when the mascot is purely decorative. */
  alt?: string;
  className?: string;
  /** Set for artwork visible on first paint. */
  eager?: boolean;
}

export function MascotIllustration({
  pose,
  alt = "",
  className,
  eager = false,
}: MascotIllustrationProps) {
  return (
    <Image
      src={poses[pose]}
      alt={alt}
      width={260}
      height={206}
      loading={eager ? "eager" : "lazy"}
      className={className}
    />
  );
}
