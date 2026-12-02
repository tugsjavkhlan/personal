const EMOJIS = ['💗', '☕', '💕', '🤎', '✨', '💖', '🌸']

// Generated once at load so the background stays stable between renders
const ITEMS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  emoji: EMOJIS[i % EMOJIS.length],
  left: Math.random() * 100,
  size: 14 + Math.random() * 18,
  delay: -Math.random() * 14,
  duration: 11 + Math.random() * 9,
}))

export default function FloatingHearts() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      {ITEMS.map((it) => (
        <span
          key={it.id}
          className="absolute -bottom-10 opacity-0 motion-safe:animate-float-up"
          style={{
            left: `${it.left}%`,
            fontSize: it.size,
            animationDelay: `${it.delay}s`,
            animationDuration: `${it.duration}s`,
          }}
        >
          {it.emoji}
        </span>
      ))}
    </div>
  )
}
