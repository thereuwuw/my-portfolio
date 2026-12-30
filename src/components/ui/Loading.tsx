import { MascotIllustration } from "@/components/mascot/MascotIllustration";

export function Loading({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-4">
      <MascotIllustration pose="thinking" className="w-16" />
      <p className="font-medium">{label}</p>
    </div>
  );
}
