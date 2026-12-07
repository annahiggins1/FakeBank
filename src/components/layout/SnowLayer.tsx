const FLAKES = [
  { left: 5, size: 14, delay: 0, duration: 11, char: "❄" },
  { left: 12, size: 18, delay: 2, duration: 14, char: "❅" },
  { left: 22, size: 12, delay: 5, duration: 10, char: "❆" },
  { left: 30, size: 20, delay: 1, duration: 16, char: "❄" },
  { left: 40, size: 14, delay: 3, duration: 12, char: "❅" },
  { left: 48, size: 16, delay: 6, duration: 13, char: "❆" },
  { left: 58, size: 12, delay: 0, duration: 15, char: "❄" },
  { left: 68, size: 18, delay: 4, duration: 11, char: "❅" },
  { left: 76, size: 14, delay: 2, duration: 14, char: "❆" },
  { left: 84, size: 20, delay: 5, duration: 10, char: "❄" },
  { left: 92, size: 12, delay: 1, duration: 13, char: "❅" },
  { left: 97, size: 16, delay: 7, duration: 12, char: "❆" },
];

export function SnowLayer() {
  return (
    <div className="snow-layer" aria-hidden="true">
      {FLAKES.map((flake, index) => (
        <span
          key={index}
          style={{
            left: `${flake.left}%`,
            fontSize: `${flake.size}px`,
            animationDelay: `${flake.delay}s`,
            animationDuration: `${flake.duration}s`,
          }}
        >
          {flake.char}
        </span>
      ))}
    </div>
  );
}
