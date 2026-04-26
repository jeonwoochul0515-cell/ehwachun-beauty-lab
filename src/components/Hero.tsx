import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { BRAND, KEYWORDS } from '../data/content'

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 160])
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0])

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] pt-[68px] overflow-hidden grain"
    >
      {/* background art */}
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-ivory-100 via-ivory-50 to-ivory-50" />
        <div className="absolute -top-32 -right-32 h-[520px] w-[520px] rounded-full bg-rose-nude/40 blur-3xl" />
        <div className="absolute bottom-0 -left-40 h-[480px] w-[480px] rounded-full bg-rose-dusty/30 blur-3xl" />
      </motion.div>

      <div className="container-x grid lg:grid-cols-12 gap-10 pt-16 lg:pt-24 pb-20">
        <motion.div
          style={{ opacity }}
          className="lg:col-span-7 flex flex-col justify-center"
        >
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="eyebrow"
          >
            Busan · Daeyeon-dong · Since 2008
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="display mt-6 text-[clamp(44px,7vw,96px)] text-cocoa"
          >
            한 올의 결,
            <br />
            <span className="italic font-normal text-rose-deep">한 사람</span>의 눈매.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="mt-7 max-w-[560px] text-[15px] leading-[1.85] text-cocoa-soft"
          >
            대연동 한 자리에서 {BRAND.yearsInBusiness}년. {BRAND.branchCount}개 지점을 운영하는
            속눈썹 브랜드, <b className="text-cocoa">{BRAND.name}</b>은 빠른 시술이 아닌
            <br className="hidden md:block" />
            결을 살린 마무리, 눈매 분석 위에 올려지는 1:1 맞춤 디자인을 약속합니다.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <a href="#pricing" className="btn-primary">
              가격표 보기 <Arrow />
            </a>
            <a href="#location" className="btn-ghost">
              예약 / 방문 안내 <Arrow />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.6 }}
            className="mt-12 grid grid-cols-3 gap-6 max-w-[460px]"
          >
            <Stat label="방문자 리뷰" value={`${BRAND.reviewCount.toLocaleString()}+`} />
            <Stat label="블로그 리뷰" value={`${BRAND.blogReviewCount}+`} />
            <Stat label="운영 지점" value={`${BRAND.branchCount}곳`} />
          </motion.div>
        </motion.div>

        {/* Right portrait card stack */}
        <div className="lg:col-span-5 relative min-h-[480px] lg:min-h-[640px]">
          <motion.figure
            initial={{ opacity: 0, y: 40, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-4 left-2 w-[64%] aspect-[3/4] rounded-2xl overflow-hidden shadow-[0_30px_80px_-30px_rgba(61,42,34,0.45)]"
          >
            <img
              src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=85"
              alt="lash close-up"
              className="h-full w-full object-cover"
              loading="eager"
            />
          </motion.figure>

          <motion.figure
            initial={{ opacity: 0, y: 60, rotate: 6 }}
            animate={{ opacity: 1, y: 0, rotate: 5 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-2 right-0 w-[58%] aspect-[3/4] rounded-2xl overflow-hidden shadow-[0_30px_80px_-30px_rgba(61,42,34,0.4)] ring-1 ring-white/40"
          >
            <img
              src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1000&q=85"
              alt="eyelash artistry"
              className="h-full w-full object-cover"
            />
          </motion.figure>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-0 right-4 max-w-[200px] card p-4"
          >
            <div className="text-[10px] tracking-widest2 text-rose-deep uppercase mb-1">
              Top Keyword
            </div>
            <div className="font-display text-cocoa text-lg leading-snug">
              "{KEYWORDS[0].label}"
            </div>
            <div className="text-[11px] text-cocoa-light mt-1">
              {KEYWORDS[0].count}명이 선택
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute bottom-12 left-0 max-w-[180px] card p-4"
          >
            <div className="flex items-center gap-1 text-rose-deep mb-1">
              {'★★★★★'.split('').map((s, i) => (
                <span key={i} className="text-xs">{s}</span>
              ))}
            </div>
            <div className="text-[12px] leading-relaxed text-cocoa">
              "유지력 좋고, 다들 친절하시고, 너무 이쁘게 잘해주세요."
            </div>
            <div className="text-[10px] text-cocoa-light mt-2">— aksu92, 22번째 방문</div>
          </motion.div>
        </div>
      </div>

      {/* scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cocoa-light"
      >
        <span className="text-[10px] tracking-widest2 uppercase">scroll</span>
        <span className="block h-10 w-px bg-cocoa-light/60 origin-top animate-pulse" />
      </motion.div>
    </section>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-display text-3xl text-cocoa leading-none">{value}</div>
      <div className="mt-2 text-[11px] tracking-widest2 uppercase text-cocoa-light">
        {label}
      </div>
    </div>
  )
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
