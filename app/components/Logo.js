// Traced from JJ's logo file. The letters take the text color and the lens and
// line take --gold, so it works in light and dark mode.
export default function Logo({ className }) {
  return (
    <svg className={className} viewBox="0 0 1620 572" role="img" aria-label="Through JJ’s Lens">
      <use href="/logo.svg#logo" />
    </svg>
  );
}
