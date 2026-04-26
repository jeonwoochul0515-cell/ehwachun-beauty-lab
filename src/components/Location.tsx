import { motion } from 'framer-motion'
import { BRAND, FAQ } from '../data/content'
import { useState } from 'react'

export default function Location() {
  return (
    <section id="location" className="py-28 md:py-40 bg-ivory-100/60">
      <div className="container-x grid lg:grid-cols-12 gap-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.85 }}
          className="lg:col-span-6"
        >
          <span className="eyebrow">Visit Us</span>
          <h2 className="display mt-4 text-[clamp(36px,5vw,64px)] text-cocoa">
            못골역 2번 출구,
            <br />
            도보 3분.
          </h2>

          <ul className="mt-10 divide-y divide-cocoa/10 border-y border-cocoa/10">
            <Row label="주소" value={BRAND.address} sub={BRAND.subway} />
            <Row label="영업시간" value={`${BRAND.hours.open} – ${BRAND.hours.close}`} sub={BRAND.hours.note} />
            <Row
              label="전화"
              value={BRAND.phone}
              link={`tel:${BRAND.phone}`}
              sub="시술 중에는 부재중일 수 있어요. 예약은 네이버 예약을 권장합니다."
            />
            <Row
              label="블로그"
              value="blog.naver.com/snpooy486"
              link={BRAND.links.blog}
              sub="시술 사례·이벤트 소식"
            />
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href={`tel:${BRAND.phone}`} className="btn-primary">
              전화하기
            </a>
            <a
              href={BRAND.links.naverPlace}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost"
            >
              네이버 예약
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="lg:col-span-6"
        >
          <div className="aspect-[4/3] rounded-3xl overflow-hidden card relative">
            <iframe
              title="이화춘뷰티랩 위치"
              className="absolute inset-0 h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.openstreetmap.org/export/embed.html?bbox=129.0980%2C35.1283%2C129.1080%2C35.1343&layer=mapnik&marker=35.1313%2C129.1030"
            />
          </div>

          <div className="mt-10">
            <h3 className="font-display text-2xl text-cocoa mb-4">자주 묻는 질문</h3>
            <FAQList />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Row({
  label,
  value,
  sub,
  link,
}: {
  label: string
  value: string
  sub?: string
  link?: string
}) {
  return (
    <li className="grid grid-cols-12 gap-4 py-5">
      <span className="col-span-3 text-[11px] tracking-widest2 uppercase text-cocoa-light pt-1">
        {label}
      </span>
      <div className="col-span-9">
        {link ? (
          <a href={link} className="text-[15px] text-cocoa underline-grow">
            {value}
          </a>
        ) : (
          <span className="text-[15px] text-cocoa">{value}</span>
        )}
        {sub && <div className="text-[12px] text-cocoa-light mt-1">{sub}</div>}
      </div>
    </li>
  )
}

function FAQList() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <ul className="space-y-2">
      {FAQ.map((f, i) => {
        const isOpen = open === i
        return (
          <li key={f.q} className="card overflow-hidden">
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full text-left p-5 flex items-center justify-between gap-4"
            >
              <span className="text-[14px] text-cocoa">{f.q}</span>
              <span
                className={`h-7 w-7 grid place-items-center rounded-full border border-cocoa/15 transition ${
                  isOpen ? 'bg-cocoa text-ivory-50 rotate-45' : 'text-cocoa-soft'
                }`}
                aria-hidden
              >
                +
              </span>
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-500 ${
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-[13px] leading-[1.9] text-cocoa-soft">
                  {f.a}
                </p>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
