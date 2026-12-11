/** A row of `total` dots, the first `filled` of them marked "on"; read by assistive technology as one image. */
export default function DotGrid({ className, label, total, filled }) {
  return (
    <div className={className} role="img" aria-label={label}>
      {Array.from({ length: total }, (_, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: A fixed, never-reordered list of identical dots.
        <i key={index} className={index < filled ? 'on' : undefined} />
      ))}
    </div>
  );
}
