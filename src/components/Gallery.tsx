import { motion } from 'framer-motion'
import { GALLERY } from '../data/content'

export default function Gallery() {
  return (
    <section id="gallery" className="py-28 md:py-40 relative">
      <div className="container-x flex items-end justify-between flex-wrap gap-6 mb-12">
        <div>
          <span className="eyebrow">Instagram · @ehwachun_beautylab</span>
          <h2 className="display mt-4 text-[clamp(36px,5vw,64px)] text-cocoa">
            오늘의 작업.
          </h2>
        </div>
        <a
          href="https://www.instagram.com/"
          target="_blank"
          rel="noreferrer"
          className="btn-ghost"
        >
          Follow on Instagram
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
            <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.4"/>
            <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.4"/>
            <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor"/>
          </svg>
        </a>
      </div>

      {/* horizontal scroller */}
      <div className="relative">
        <div className="flex gap-4 overflow-x-auto scrollbar-none px-5 sm:px-8 lg:px-12 pb-4 snap-x snap-mandatory">
          {GALLERY.map((g, i) => (
            <motion.figure
              key={g.src}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: (i % 6) * 0.04 }}
              className="snap-start shrink-0 w-[78%] sm:w-[44%] md:w-[32%] lg:w-[26%] aspect-[4/5] relative rounded-2xl overflow-hidden group"
            >
              <img
                src={g.src}
                alt={g.caption}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cocoa/70 via-cocoa/10 to-transparent opacity-90" />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 text-ivory-50">
                <div className="text-[10px] tracking-widest2 uppercase text-rose-nude">
                  {g.tag}
                </div>
                <div className="font-display text-lg leading-tight mt-1">
                  {g.caption}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
        <div className="container-x mt-6 text-[11px] tracking-widest2 uppercase text-cocoa-light">
          ← Drag / Scroll →
        </div>
      </div>
    </section>
  )
}
