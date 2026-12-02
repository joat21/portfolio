export function ImagePlaceholder({
  label = "Изображение не загружено",
}: {
  label?: string;
}) {
  return (
    <div className="image-placeholder" role="img" aria-label={label}>
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <rect x="4" y="5" width="24" height="22" rx="2" />
        <circle cx="11" cy="12" r="2" />
        <path d="m5 23 7-7 5 5 4-4 6 6" />
        <path d="m4 5 24 22" />
      </svg>
      <span>{label}</span>
    </div>
  );
}
