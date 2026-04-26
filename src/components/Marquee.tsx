const items = [
  'LED Lash Extension',
  '·',
  'Eye-shape Correction Perm',
  '·',
  'Single · 2D · 3D · 5D Volume',
  '·',
  'Brow Lift Perm',
  '·',
  'Art Brow',
  '·',
  '17 Years in Daeyeon-dong',
  '·',
]

export default function Marquee() {
  return (
    <section className="relative border-y border-cocoa/10 bg-cocoa text-ivory-50 overflow-hidden">
      <div className="flex whitespace-nowrap py-5 animate-marquee">
        {[...items, ...items, ...items, ...items].map((it, i) => (
          <span
            key={i}
            className="mx-6 font-display italic text-2xl md:text-3xl tracking-wide opacity-90"
          >
            {it}
          </span>
        ))}
      </div>
    </section>
  )
}
