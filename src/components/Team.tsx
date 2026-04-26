import { motion } from 'framer-motion'
import { TEAM } from '../data/content'

export default function Team() {
  return (
    <section id="team" className="py-28 md:py-40 relative">
      <div className="container-x">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
          <div>
            <span className="eyebrow">Artists</span>
            <h2 className="display mt-4 text-[clamp(36px,5vw,64px)] text-cocoa">
              한 사람의 손,
              <br />
              한 사람의 결.
            </h2>
          </div>
          <p className="max-w-md text-[14px] text-cocoa-soft leading-relaxed">
            한 분의 디자이너가 처음 상담부터 마무리까지 책임지는 1:1 시스템.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TEAM.map((m, i) => (
            <motion.article
              key={m.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.85, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group card overflow-hidden hover:bg-white"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={m.img}
                  alt={m.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cocoa/55 via-transparent to-transparent" />
                <div className="absolute top-5 right-5 text-[10px] tracking-widest2 uppercase text-ivory-50 bg-cocoa/40 backdrop-blur px-2 py-1 rounded-full">
                  Reviews · {m.reviews}
                </div>
              </div>

              <div className="p-7">
                <div className="text-[11px] tracking-widest2 uppercase text-rose-deep">
                  {m.role}
                </div>
                <h3 className="display text-3xl mt-2 text-cocoa">{m.name}</h3>
                <p className="mt-4 text-[13.5px] leading-[1.85] text-cocoa-soft">
                  {m.bio}
                </p>

                <ul className="mt-5 space-y-1.5 text-[12px] text-cocoa-light">
                  {m.awards.map((a) => (
                    <li key={a} className="flex items-start gap-2">
                      <span className="mt-2 h-px w-3 bg-cocoa-light shrink-0" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
