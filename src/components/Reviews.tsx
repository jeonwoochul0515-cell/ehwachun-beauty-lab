import { motion } from 'framer-motion'
import { useState } from 'react'
import { REVIEWS, BRAND } from '../data/content'

export default function Reviews() {
  const [filter, setFilter] = useState<'전체' | '채은쌤' | '춘원장' | '정실장'>('전체')

  const filtered = REVIEWS.filter((r) =>
    filter === '전체' ? true : r.artist.includes(filter.replace('쌤', '').replace('원장', '').replace('실장', ''))
  )

  return (
    <section id="reviews" className="py-28 md:py-40 bg-ivory-100/40 relative">
      <div className="container-x">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
          <div>
            <span className="eyebrow">Naver Place · 방문자 리뷰</span>
            <h2 className="display mt-4 text-[clamp(36px,5vw,64px)] text-cocoa">
              {BRAND.reviewCount.toLocaleString()}건의
              <br />
              진짜 후기.
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {(['전체', '채은쌤', '춘원장', '정실장'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`text-[12px] px-4 py-2 rounded-full border transition ${
                  filter === f
                    ? 'bg-cocoa text-ivory-50 border-cocoa'
                    : 'border-cocoa/15 text-cocoa-soft hover:border-cocoa'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((r, i) => (
            <motion.article
              key={r.user + i}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: (i % 6) * 0.05 }}
              className="card p-7 flex flex-col gap-5 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-rose-nude/60 grid place-items-center font-display text-cocoa">
                    {r.user[0]}
                  </div>
                  <div>
                    <div className="text-[13px] text-cocoa">{r.user}</div>
                    <div className="text-[10px] tracking-widest2 uppercase text-cocoa-light">
                      {r.visit}
                    </div>
                  </div>
                </div>
                <div className="flex text-rose-deep text-xs">
                  {'★★★★★'.split('').map((s, j) => (
                    <span key={j}>{s}</span>
                  ))}
                </div>
              </div>

              <p className="text-[13.5px] leading-[1.85] text-cocoa-soft">
                {r.body}
              </p>

              <div className="mt-auto pt-4 border-t border-cocoa/10 flex flex-wrap items-center gap-2">
                <span className="text-[11px] tracking-widest2 uppercase text-rose-deep">
                  {r.artist}
                </span>
                <span className="text-cocoa-light text-[11px]">·</span>
                {r.tags.map((t) => (
                  <span key={t} className="text-[11px] text-cocoa-light">
                    #{t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
