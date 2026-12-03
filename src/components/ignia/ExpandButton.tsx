import { Maximize2 } from "lucide-react";

// Shared across every image lightbox trigger on the site (catalogue,
// artwork detail, sculptor profiles, 3D viewer) so the control reads the
// same everywhere: a small, dark, understated circle rather than a bold
// white box competing with the photo.
export const ExpandButton = ({
  onClick,
  label = "Expand image",
  className = "",
}: {
  onClick: (e: React.MouseEvent) => void;
  label?: string;
  className?: string;
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    className={`absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60 transition-colors ${className}`}
  >
    <Maximize2 className="w-3.5 h-3.5" strokeWidth={2} />
  </button>
);
