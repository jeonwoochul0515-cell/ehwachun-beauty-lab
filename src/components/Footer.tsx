import { BRAND } from '../data/content'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-cocoa text-ivory-100/80 pt-20 pb-10">
      <div className="container-x grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <div className="font-display text-3xl text-ivory-50">{BRAND.name}</div>
          <div className="text-[10px] tracking-widest2 uppercase text-rose-nude mt-2">
            {BRAND.tagline}
          </div>
          <p className="mt-6 text-[13px] leading-[1.9] max-w-md">
            한 올의 결을 위해 17년. 이화춘뷰티랩은 빠른 시술이 아닌 단단한 마무리,
            한 사람의 눈매를 위한 1:1 디자인을 약속합니다.
          </p>
        </div>

        <div className="md:col-span-3">
          <div className="text-[11px] tracking-widest2 uppercase text-rose-nude mb-4">
            Visit
          </div>
          <p className="text-[13px] leading-[1.9]">
            {BRAND.address}
            <br />
            {BRAND.subway}
            <br />
            <a href={`tel:${BRAND.phone}`} className="underline-grow">
              {BRAND.phone}
            </a>
          </p>
        </div>

        <div className="md:col-span-2">
          <div className="text-[11px] tracking-widest2 uppercase text-rose-nude mb-4">
            Hours
          </div>
          <p className="text-[13px] leading-[1.9]">
            매일 {BRAND.hours.open} – {BRAND.hours.close}
            <br />
            예약제 운영
          </p>
        </div>

        <div className="md:col-span-2">
          <div className="text-[11px] tracking-widest2 uppercase text-rose-nude mb-4">
            Follow
          </div>
          <ul className="space-y-2 text-[13px]">
            <li>
              <a className="underline-grow" href={BRAND.links.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
            </li>
            <li>
              <a className="underline-grow" href={BRAND.links.blog} target="_blank" rel="noreferrer">
                Naver Blog
              </a>
            </li>
            <li>
              <a className="underline-grow" href={BRAND.links.naverPlace} target="_blank" rel="noreferrer">
                Naver Place
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-x mt-16 pt-6 border-t border-ivory-50/10 flex flex-wrap items-center justify-between gap-4 text-[11px] text-ivory-100/50">
        <span>© {year} {BRAND.name}. All rights reserved.</span>
        <span>Designed with care · Built in Busan</span>
      </div>
    </footer>
  )
}
