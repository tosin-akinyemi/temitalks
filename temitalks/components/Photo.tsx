type Props = { src?: string; alt?: string; className?: string; label?: string; position?: string };

export default function Photo({ src, alt = "", className = "", label = "Photo", position }: Props) {
  return (
    <div className={`ph ${className}`.trim()}>
      {src ? <img src={src} alt={alt} loading="lazy" style={position ? { objectPosition: position } : undefined} /> : <span>{label}</span>}
    </div>
  );
}
