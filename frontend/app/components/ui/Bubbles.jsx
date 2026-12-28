// Decorative rising bubbles. Values are fixed (no randomness) so server and browser render the same markup.
// "home" and "faq" have separate presets and separate CSS (.bubbles--home / .bubbles--faq).
const preset = (sizes, speed) => sizes.map((size, i) => ({
  size, left: (i * 37 + 11) % 92, dur: speed[0] + ((i * 7) % (speed[1] - speed[0])), delay: -((i * 5.3) % speed[1]),
  dx: ((i % 5) - 2) * 18, o: 0.35 + ((i * 13) % 35) / 100,
}));
const presets = {
  home: preset([18, 52, 26, 120, 36, 70, 22, 96, 44, 30, 150, 60, 24, 84], [22, 40]),
  faq: preset([16, 44, 26, 60, 22, 38, 30, 50], [14, 26]),
};

export default function BubbleField({ variant }) {
  return (
    <div aria-hidden="true" className={`bubbles bubbles--${variant}`}>
      {presets[variant].map((b, i) => (
        <span key={i} className="bubble" style={{ left: `${b.left}%`, width: b.size, height: b.size, "--dx": `${b.dx}px`, "--o": b.o, animationDuration: `${b.dur}s`, animationDelay: `${b.delay}s` }} />
      ))}
    </div>
  );
}
