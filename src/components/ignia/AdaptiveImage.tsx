import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  alt: string;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
  decoding?: "async" | "sync" | "auto";
  width?: number;
  height?: number;
  className?: string;
  wrapperClassName?: string;
  style?: React.CSSProperties;
  wrapperStyle?: React.CSSProperties;
};

// A sculpture photo arrives in whatever shape the artist shot it in —
// a tall studio portrait, a wide process shot, a near-square detail —
// but every frame on the site is a fixed box. Forcing every photo to
// crop to that box (object-cover) hides most of the subject when the
// photo's own shape is too different from the frame's (e.g. a wide
// landscape photo inside a tall or square card). This measures both
// the real frame (via ResizeObserver, since several frames are a fixed
// pixel height with a fluid width that changes per breakpoint) and the
// photo's natural size once it loads, and only crops when the two
// shapes are close enough that cropping doesn't lose the subject;
// otherwise it letterboxes (object-contain) so the whole photo stays
// visible.
export function AdaptiveImage({
  src,
  alt,
  loading = "lazy",
  fetchPriority,
  decoding = "async",
  width,
  height,
  className = "",
  wrapperClassName = "absolute inset-0",
  style,
  wrapperStyle,
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const naturalRatio = useRef<number | null>(null);
  const [fit, setFit] = useState<"cover" | "contain">("cover");

  const recompute = () => {
    const box = wrapRef.current;
    if (!box || naturalRatio.current == null) return;
    const { clientWidth, clientHeight } = box;
    if (!clientWidth || !clientHeight) return;
    const frameAspect = clientWidth / clientHeight;
    const diff = naturalRatio.current / frameAspect;
    setFit(diff > 1.4 || diff < 1 / 1.4 ? "contain" : "cover");
  };

  useEffect(() => {
    const box = wrapRef.current;
    if (!box) return;
    const ro = new ResizeObserver(recompute);
    ro.observe(box);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={wrapRef} className={wrapperClassName} style={wrapperStyle}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        fetchpriority={fetchPriority}
        decoding={decoding}
        width={width}
        height={height}
        onLoad={(e) => {
          const img = e.currentTarget;
          if (img.naturalWidth && img.naturalHeight) {
            naturalRatio.current = img.naturalWidth / img.naturalHeight;
            recompute();
          }
        }}
        style={style}
        className={`w-full h-full ${fit === "cover" ? "object-cover object-top" : "object-contain"} ${className}`}
      />
    </div>
  );
}
