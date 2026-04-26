# 이화춘뷰티랩 — Ehwachun Beauty Lab

부산 대연동에 자리한 17년차 속눈썹 연장·펌·반영구 전문샵의 공식 홈페이지.

## Stack

- **React 18** + **TypeScript**
- **Vite 5** — 빌드/개발 서버
- **Tailwind CSS** — 디자인 시스템
- **Framer Motion** — 스크롤 인터랙션
- **Cloudflare Pages** — 배포

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy (Cloudflare Pages)

GitHub 연동(권장):

1. Cloudflare Dashboard → Pages → Create project → Connect to GitHub
2. 본 저장소 선택
3. Build command: `npm run build`
4. Build output: `dist`

또는 wrangler CLI:

```bash
npm i -g wrangler
wrangler login
npm run deploy
```

## Sections

`Hero · Marquee · About · Services · Pricing · Gallery · Reviews · Team · Location · Footer`

콘텐츠는 `src/data/content.ts` 한 곳에서 관리됩니다.
