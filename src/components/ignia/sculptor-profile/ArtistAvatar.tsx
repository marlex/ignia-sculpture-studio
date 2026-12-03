// Shown in a sculptor's "About" section. Most DB-registered artists
// haven't uploaded a profile photo yet (the field is optional, see
// PerfilArtista.tsx), so this falls back to a plain initials placeholder
// instead of leaving the section photo-less — replaced automatically
// once the artist uploads their own portrait.
export function ArtistAvatar({ src, name, size = 140 }: { src?: string | null; name: string; size?: number }) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <div
      className="rounded-full overflow-hidden bg-secondary flex items-center justify-center shrink-0 mx-auto mb-8"
      style={{ width: size, height: size }}
    >
      {src ? (
        <img src={src} alt={name} loading="lazy" className="w-full h-full object-cover object-top" />
      ) : (
        <span className="font-display font-medium text-ink/30" style={{ fontSize: size * 0.32 }}>
          {initials}
        </span>
      )}
    </div>
  );
}
