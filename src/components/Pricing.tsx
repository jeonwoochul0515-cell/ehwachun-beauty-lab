import { motion } from 'framer-motion'
import { PRICING } from '../data/content'

export default function Pricing() {
  return (
    <section id="pricing" className="py-28 md:py-40 bg-cocoa text-ivory-50 relative overflow-hidden">
      <div className="absolute -top-40 -right-32 h-[400px] w-[400px] rounded-full bg-rose-deep/30 blur-3xl" />
      <div className="container-x relative">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
          <div>
            <span className="text-[11px] tracking-widest2 uppercase text-rose-nude">
              Pricing
            </span>
            <h2 className="display mt-4 text-[clamp(36px,5vw,64px)] text-ivory-50">
              정직한 가격,
              <br />
              명확한 안내.
            </h2>
          </div>
          <p className="max-w-md text-[14px] text-ivory-100/70 leading-relaxed">
            모든 가격은 부가세 포함. 정기회원·재방문 혜택은 매장에서 안내드립니다.
          </p>
        </div>

        <ul className="divide-y divide-ivory-50/10 border-y border-ivory-50/10">
          {PRICING.map((p, i) => (
            <motion.li
              key={p.name}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.04 }}
              className="grid grid-cols-12 items-center gap-4 py-6 md:py-7 group cursor-default"
            >
              <span className="col-span-1 text-[11px] tracking-widest2 text-ivory-100/50">
                0{i + 1}
              </span>
              <span className="col-span-7 md:col-span-8 text-[15px] md:text-lg flex items-center gap-3">
                {p.name}
                {p.badge && (
                  <span className="text-[10px] tracking-widest2 uppercase px-2 py-0.5 rounded-full bg-rose-nude text-cocoa">
                    {p.badge}
                  </span>
                )}
              </span>
              <span className="col-span-4 md:col-span-3 text-right font-display text-2xl md:text-3xl text-ivory-50 group-hover:text-rose-nude transition">
                {p.price !== null
                  ? `₩ ${p.price.toLocaleString()}`
                  : p.priceLabel}
              </span>
            </motion.li>
          ))}
        </ul>

        <div className="mt-12 flex flex-wrap items-center gap-4 text-[12px] text-ivory-100/60">
          <span>· LED 글루는 시술 직후 즉시 외출 가능합니다.</span>
          <span>· 펌은 시술 후 4시간 물 컨택을 피해주세요.</span>
        </div>
      </div>
    </section>
  )
}
