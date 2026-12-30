// The red sound-wave mark beside the name.
export default function Logo({ name }: { name: string }) {
  return (
    <span className="logo">
      <svg viewBox="0 0 20 28" width="17" height="24" aria-hidden="true">
        <path d="M4 4c4.5 2.8 6.8 6.1 6.8 10S8.5 21.2 4 24" fill="none" stroke="#D7262E" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M11 1.5c5.4 3.6 7.5 7.6 7.5 12.5S16.4 22.9 11 26.5" fill="none" stroke="#141414" strokeWidth="3.2" strokeLinecap="round" />
      </svg>
      {name}
    </span>
  );
}
