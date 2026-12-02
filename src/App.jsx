import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import FloatingHearts from './components/FloatingHearts.jsx'
import Confetti from './components/Confetti.jsx'
import { ASK_SUBTITLES, DATE, DRINKS, GIFS, NO_TEXTS, TIMES } from './config.js'

function Gif({ src, alt, className = '' }) {
  return (
    <img
      src={src}
      alt={alt}
      draggable={false}
      className={`mx-auto h-36 w-36 select-none object-contain mix-blend-multiply sm:h-44 sm:w-44 ${className}`}
    />
  )
}

function PrimaryButton({ children, className = '', ...props }) {
  return (
    <button
      type="button"
      className={`relative overflow-hidden rounded-full bg-gradient-to-r from-rose-400 to-pink-500 px-7 py-3 font-display text-base font-bold text-white shadow-lg shadow-rose-300/60 transition hover:brightness-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none ${className}`}
      {...props}
    >
      <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/40 blur-sm motion-safe:animate-shine" />
      <span className="relative">{children}</span>
    </button>
  )
}

function Pill({ children }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-3 py-1 text-sm font-semibold text-rose-500 ring-1 ring-rose-200">
      {children}
    </span>
  )
}

function BackButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mx-auto mt-4 block text-sm font-semibold text-rose-400 underline-offset-4 hover:underline"
    >
      ← Буцах
    </button>
  )
}

// The card is transformed/blurred, which would trap `position: fixed` children,
// so anything that must sit on the viewport is rendered into <body>.
function ToBody({ children }) {
  return createPortal(children, document.body)
}

/* ---------- Steps ---------- */

function Intro({ onNext }) {
  return (
    <>
      <Gif src={GIFS.hello} alt="Сайн уу гэж буй муур" />
      <h1 className="mt-4 text-balance font-display text-3xl font-bold text-rose-500">Сайн уу 👋</h1>
      <p className="mt-3 animate-fade-up text-lg text-rose-900/80 [animation-delay:200ms]">
        Чамд нэг жижигхэн асуулт байна…
      </p>
      <PrimaryButton onClick={onNext} className="mt-7 motion-safe:animate-heartbeat">
        Юу вэ? 👀
      </PrimaryButton>
    </>
  )
}

function Ask({ onYes }) {
  const [noCount, setNoCount] = useState(0)
  const [noPos, setNoPos] = useState(null)
  const noRef = useRef(null)

  const dodge = () => {
    const btn = noRef.current
    const w = (btn?.offsetWidth ?? 120) + 60 // room for the next, longer label
    const h = btn?.offsetHeight ?? 48
    const pad = 16
    setNoPos({
      x: pad + Math.random() * Math.max(0, window.innerWidth - w - pad * 2),
      y: pad + Math.random() * Math.max(0, window.innerHeight - h - pad * 2),
    })
    setNoCount((c) => c + 1)
  }

  const gif = noCount === 0 ? GIFS.heart : noCount < 4 ? GIFS.sad : GIFS.sadder
  const subtitle = ASK_SUBTITLES[Math.min(noCount, ASK_SUBTITLES.length - 1)]
  const yesScale = 1 + Math.min(noCount, 6) * 0.15

  const noButton = (
    <button
      ref={noRef}
      type="button"
      onClick={dodge}
      onPointerEnter={(e) => e.pointerType === 'mouse' && dodge()}
      className={`z-40 whitespace-nowrap rounded-full bg-white px-5 py-2.5 font-semibold text-rose-400 shadow ring-1 ring-rose-200 transition-all duration-300 ${
        noPos ? 'fixed' : 'relative'
      }`}
      style={noPos ? { left: noPos.x, top: noPos.y } : undefined}
    >
      {NO_TEXTS[noCount % NO_TEXTS.length]}
    </button>
  )

  return (
    <>
      <Gif key={gif} src={gif} alt="Хөөрхөн дүр" className="animate-pop-in" />
      <h1 className="mt-4 text-balance font-display text-2xl font-bold leading-snug text-rose-500 sm:text-3xl">
        {DATE.day}-нд надтай хамт кофе уух уу? ☕
      </h1>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        <Pill>📅 {DATE.day}, {DATE.weekday}</Pill>
        <Pill>📍 {DATE.place}</Pill>
      </div>
      <p key={subtitle} className="mt-4 min-h-7 animate-fade-up text-rose-900/80">
        {subtitle}
      </p>

      <div className="mt-6 flex min-h-24 flex-wrap items-center justify-center gap-4">
        <PrimaryButton
          onClick={onYes}
          className="transition-transform duration-300"
          style={{ transform: `scale(${yesScale})` }}
        >
          Тийм ээ 💖
        </PrimaryButton>
        {noPos ? <ToBody>{noButton}</ToBody> : noButton}
      </div>
    </>
  )
}

function PickTime({ value, onChange, onNext, onBack }) {
  return (
    <>
      <Gif src={GIFS.yay} alt="Баярласан баавгай" className="motion-safe:animate-wiggle" />
      <h1 className="mt-4 text-balance font-display text-3xl font-bold text-rose-500">Ёооо! 🥳</h1>
      <p className="mt-2 text-rose-900/80">Хэдэн цагт уулзвал тохиромжтой вэ?</p>
      <div className="mt-6 grid grid-cols-3 gap-3">
        {TIMES.map((t, i) => (
          <button
            key={t}
            type="button"
            onClick={() => onChange(t)}
            style={{ animationDelay: `${i * 60}ms` }}
            className={`animate-fade-up rounded-2xl py-3 font-display font-bold transition active:scale-95 ${
              value === t
                ? 'bg-rose-400 text-white shadow-lg shadow-rose-300/60 ring-2 ring-rose-300 ring-offset-2'
                : 'bg-white text-rose-500 ring-1 ring-rose-200 hover:bg-rose-50'
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <PrimaryButton onClick={onNext} disabled={!value} className="mt-7">
        Цааш нь →
      </PrimaryButton>
      <BackButton onClick={onBack} />
    </>
  )
}

function PickDrink({ value, onChange, onNext, onBack }) {
  return (
    <>
      <Gif src={GIFS.clap} alt="Алга ташиж буй туулай" />
      <h1 className="mt-4 text-balance font-display text-2xl font-bold text-rose-500 sm:text-3xl">
        Ямар кофе уух дуртай вэ?
      </h1>
      <p className="mt-2 text-rose-900/80">Урьдчилаад мэдчихье 😊</p>
      <div className="mt-6 grid grid-cols-2 gap-3">
        {DRINKS.map((d, i) => (
          <button
            key={d.name}
            type="button"
            onClick={() => onChange(d.name)}
            style={{ animationDelay: `${i * 60}ms` }}
            className={`flex animate-fade-up items-center gap-2 rounded-2xl px-3 py-3 text-left font-bold transition active:scale-95 ${
              value === d.name
                ? 'bg-rose-400 text-white shadow-lg shadow-rose-300/60 ring-2 ring-rose-300 ring-offset-2'
                : 'bg-white text-rose-500 ring-1 ring-rose-200 hover:bg-rose-50'
            }`}
          >
            <span className="text-2xl">{d.emoji}</span>
            <span className="text-sm leading-tight">{d.name}</span>
          </button>
        ))}
      </div>
      <PrimaryButton onClick={onNext} disabled={!value} className="mt-7">
        Боллоо 💌
      </PrimaryButton>
      <BackButton onClick={onBack} />
    </>
  )
}

function Done({ time, drink }) {
  const [toast, setToast] = useState('')
  const drinkEmoji = DRINKS.find((d) => d.name === drink)?.emoji ?? '☕'

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 2600)
    return () => clearTimeout(t)
  }, [toast])

  const share = async () => {
    const text = `Тийм ээ, кофе ууя! 💖\n📅 ${DATE.day}, ${DATE.weekday}\n⏰ ${time}\n📍 ${DATE.place}\n${drinkEmoji} ${drink}`
    try {
      if (navigator.share) {
        await navigator.share({ text })
        return
      }
      await navigator.clipboard.writeText(text)
      setToast('Хуулчихлаа! Надад илгээгээрэй 💕')
    } catch (err) {
      if (err?.name === 'AbortError') return
      setToast('Screenshot аваад явуулаарай 📸')
    }
  }

  const rows = [
    ['📅', 'Огноо', `${DATE.day}, ${DATE.weekday}`],
    ['⏰', 'Цаг', time],
    ['📍', 'Газар', DATE.place],
    [drinkEmoji, 'Уух зүйл', drink],
  ]

  return (
    <>
      <ToBody>
        <Confetti />
      </ToBody>
      <Gif src={GIFS.love} alt="Цэцэг барьсан баавгай" />
      <h1 className="mt-4 text-balance font-display text-2xl font-bold text-rose-500 sm:text-3xl">
        Болзоо батлагдлаа! 💌
      </h1>

      <div className="relative mt-6 rounded-3xl border-2 border-dashed border-rose-300 bg-rose-50/70 p-5 text-left">
        <span className="absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-[#fff6f7]" />
        <span className="absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-[#fff6f7]" />
        <ul className="space-y-3">
          {rows.map(([icon, label, val], i) => (
            <li
              key={label}
              className="flex animate-fade-up items-center gap-3"
              style={{ animationDelay: `${300 + i * 120}ms` }}
            >
              <span className="text-2xl">{icon}</span>
              <span className="shrink-0 text-sm text-rose-900/60">{label}</span>
              <span className="ml-auto text-right font-display text-sm font-bold text-rose-600 sm:text-base">{val}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-5 text-rose-900/80">Чамтай уулзахыг тэсэн ядан хүлээж байна 🥰</p>
      <PrimaryButton onClick={share} className="mt-6 motion-safe:animate-heartbeat">
        Надад хариугаа илгээх 💌
      </PrimaryButton>
      <p className="mt-3 text-xs text-rose-900/50">эсвэл screenshot аваад явуулаарай 📸</p>

      {toast && (
        <ToBody>
          <div
            role="status"
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 animate-pop-in rounded-full bg-rose-500 px-5 py-2.5 text-sm font-semibold text-white shadow-xl"
          >
            {toast}
          </div>
        </ToBody>
      )}
    </>
  )
}

/* ---------- App ---------- */

export default function App() {
  const [step, setStep] = useState('intro')
  const [time, setTime] = useState('')
  const [drink, setDrink] = useState('')

  // Preload GIFs so each step appears instantly
  useEffect(() => {
    Object.values(GIFS).forEach((src) => {
      const img = new Image()
      img.src = src
    })
  }, [])

  return (
    <main className="relative flex min-h-dvh items-center justify-center bg-gradient-to-br from-rose-100 via-pink-50 to-amber-50 px-4 py-10 font-sans">
      <FloatingHearts />

      <section
        key={step}
        className="relative w-full max-w-sm animate-pop-in rounded-[2rem] bg-[#fff6f7] p-7 text-center shadow-2xl shadow-rose-200/70 ring-1 ring-white sm:max-w-md sm:p-9"
      >
        {step === 'intro' && <Intro onNext={() => setStep('ask')} />}
        {step === 'ask' && <Ask onYes={() => setStep('time')} />}
        {step === 'time' && (
          <PickTime
            value={time}
            onChange={setTime}
            onNext={() => setStep('drink')}
            onBack={() => setStep('ask')}
          />
        )}
        {step === 'drink' && (
          <PickDrink
            value={drink}
            onChange={setDrink}
            onNext={() => setStep('done')}
            onBack={() => setStep('time')}
          />
        )}
        {step === 'done' && <Done time={time} drink={drink} />}
      </section>
    </main>
  )
}
