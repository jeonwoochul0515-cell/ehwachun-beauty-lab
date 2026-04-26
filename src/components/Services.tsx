import { motion } from 'framer-motion'
import { SERVICES } from '../data/content'

export default function Services() {
  return (
    <section id="services" className="py-28 md:py-40 bg-ivory-100/60 relative">
      <div className="container-x">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
          <div>
            <span className="eyebrow">Services</span>
            <h2 className="display mt-4 text-[clamp(36px,5vw,64px)] text-cocoa">
              눈매를 위한
              <br />
              네 가지 분야.
            </h2>
          </div>
          <p className="max-w-md text-[14px] text-cocoa-soft leading-relaxed">
            모든 시술은 1:1 상담으로 시작합니다. 눈매·모량·결·라이프스타일을 함께
            보고 디자인을 잡습니다.
          </p>
        </div>

        <div className="space-y-4 md:space-y-6">
          {SERVICES.map((s, i) => (
            <motion.article
              key={s.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.85, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="group grid md:grid-cols-12 gap-6 md:gap-10 items-stretch card overflow-hidden hover:bg-white"
            >
              <div className="md:col-span-5 relative aspect-[5/4] md:aspect-auto overflow-hidden">
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-cocoa/40 via-transparent to-transparent" />
                <div className="absolute top-5 left-5 text-ivory-50 text-[10px] tracking-widest2 uppercase">
                  0{i + 1} / 0{SERVICES.length}
                </div>
              </div>

              <div className="md:col-span-7 p-6 md:p-10 flex flex-col justify-between gap-8">
                <div>
                  <div className="text-[11px] tracking-widest2 uppercase text-rose-deep">
                    {s.subtitle}
                  </div>
                  <h3 className="display mt-3 text-[clamp(28px,3.5vw,44px)] text-cocoa">
                    {s.title}
                  </h3>
                  <p className="mt-5 text-[14.5px] leading-[1.85] text-cocoa-soft max-w-[55ch]">
                    {s.desc}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {s.features.map((f) => (
                    <span
                      key={f}
                      className="text-[11px] px-3 py-1.5 rounded-full border border-cocoa/15 text-cocoa-soft tracking-wide"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
