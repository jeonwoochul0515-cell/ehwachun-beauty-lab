import { motion } from 'framer-motion'
import { KEYWORDS } from '../data/content'

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

export default function About() {
  return (
    <section id="about" className="py-28 md:py-40 relative">
      <div className="container-x grid lg:grid-cols-12 gap-12">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={reveal}
          className="lg:col-span-5"
        >
          <span className="eyebrow">Our Brand</span>
          <h2 className="display mt-5 text-[clamp(36px,5vw,64px)] text-cocoa">
            결을 살리는
            <br />
            정직한 손길.
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={reveal}
          className="lg:col-span-7 space-y-7"
        >
          <p className="text-[15px] leading-[1.95] text-cocoa-soft">
            이화춘뷰티랩은 한 사람의 눈매를 오래 들여다보는 곳입니다. 빠른 시술이 아니라,
            결을 살린 마무리. 표면이 아니라, 매일 아침 거울 앞에서 느껴지는 균일함을
            만듭니다.
          </p>
          <p className="text-[15px] leading-[1.95] text-cocoa-soft">
            대연동 한자리에서 17년. 부산 미용시장배대회·KBS 국제미용기능대회의 속눈썹
            심사위원장을 맡아온 춘 원장이 직접 디자인 기준을 잡고, 베테랑 아티스트들이
            고객 한 분 한 분의 모량·결·눈매에 맞춰 온도를 조절합니다.
          </p>

          <div className="grid grid-cols-2 gap-x-6 gap-y-4 pt-6 border-t border-cocoa/10">
            <Detail label="설립" value="2008년 / 17년차" />
            <Detail label="지점" value="부산권 5개 직영" />
            <Detail label="주요 시상" value="2017 대통령상 외" />
            <Detail label="협회" value="GBWA 부회장 (현)" />
          </div>
        </motion.div>
      </div>

      {/* keyword strip */}
      <div className="container-x mt-24">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={reveal}
          className="grid grid-cols-2 md:grid-cols-5 gap-4"
        >
          {KEYWORDS.map((k, i) => (
            <motion.div
              key={k.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.06 }}
              className="card p-5 hover:bg-cocoa hover:text-ivory-50 group"
            >
              <div className="text-[10px] tracking-widest2 uppercase text-rose-deep group-hover:text-rose-nude">
                Visitor Keyword
              </div>
              <div className="font-display text-xl mt-2 leading-tight">"{k.label}"</div>
              <div className="text-[11px] mt-3 text-cocoa-light group-hover:text-ivory-100">
                {k.count}명이 선택
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-widest2 text-cocoa-light">
        {label}
      </div>
      <div className="text-[14px] text-cocoa mt-1">{value}</div>
    </div>
  )
}
