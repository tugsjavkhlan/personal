const EMOJIS = ['💖', '☕', '✨', '💕', '🎉', '🌸', '🤎']

const PIECES = Array.from({ length: 36 }, (_, i) => {
  const angle = (i / 36) * Math.PI * 2 + Math.random() * 0.4
  const dist = 120 + Math.random() * 220
  return {
    id: i,
    emoji: EMOJIS[i % EMOJIS.length],
    x: `${Math.cos(angle) * dist}px`,
    y: `${Math.sin(angle) * dist}px`,
    r: `${Math.random() * 360 - 180}deg`,
    size: 16 + Math.random() * 16,
    delay: Math.random() * 0.25,
  }
})

export default function Confetti() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-50 overflow-hidden motion-reduce:hidden">
      {PIECES.map((p) => (
        <span
          key={p.id}
          className="absolute left-1/2 top-1/3 animate-burst"
          style={{
            '--x': p.x,
            '--y': p.y,
            '--r': p.r,
            fontSize: p.size,
            animationDelay: `${p.delay}s`,
          }}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  )
}
