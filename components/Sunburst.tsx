import rays from "./rays.json";

// The sunburst from the Zuna Yoga logo (its own 32 gold ray paths).
export default function Sunburst({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 147 147" className={className} aria-hidden="true" data-burst>
      <g transform="translate(-2.29 -1.75)" fill="currentColor">
        {(rays as string[]).map((d, i) => (
          <path key={i} d={d} className="ray" />
        ))}
      </g>
    </svg>
  );
}
