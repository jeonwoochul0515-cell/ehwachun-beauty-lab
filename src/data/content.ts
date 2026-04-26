export const BRAND = {
  name: '이화춘뷰티랩',
  tagline: 'EHWACHUN BEAUTY LAB',
  category: '속눈썹 증모·연장 / 펌 / 반영구',
  yearsInBusiness: 17,
  branchCount: 5,
  phone: '051-635-1534',
  address: '부산 남구 수영로 185-3 2층',
  subway: '못골역 2번 출구에서 185m',
  hours: {
    open: '09:30',
    close: '20:00',
    note: '예약제 운영 / 주차 가능',
  },
  links: {
    blog: 'https://blog.naver.com/snpooy486',
    naverPlace: 'https://map.naver.com/',
    instagram: 'https://www.instagram.com/',
  },
  reviewCount: 1139,
  blogReviewCount: 320,
}

export const KEYWORDS = [
  { label: '시술이 꼼꼼해요', count: 765 },
  { label: '친절해요', count: 742 },
  { label: '맞춤 디자인을 잘해줘요', count: 648 },
  { label: '자연스러워요', count: 488 },
  { label: '눈이 편안해요', count: 439 },
]

export const SERVICES = [
  {
    id: 'led',
    title: 'LED 속눈썹 연장',
    subtitle: 'LED Lash Extension',
    desc: '눈시림 없이 단단하게 고정되는 LED 글루 시술. 다음 날부터의 자연 탈락이 거의 없어 유지력이 가장 우수합니다.',
    features: ['눈시림 ZERO', '강한 유지력', '리터치 부담 ↓'],
    img: 'https://images.unsplash.com/photo-1583241800698-e8ab01830a07?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'extension',
    title: '속눈썹 연장',
    subtitle: 'Single · 2D · 3D · 5D',
    desc: '한 올 한 올 결과 결을 살려 붙이는 클래식 / 볼륨 시술. 눈매와 모량에 맞춰 가장 자연스러운 디자인을 잡아드립니다.',
    features: ['1:1 맞춤 디자인', '결 살림', '데일리 ~ 화려한 룩'],
    img: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'perm',
    title: '속눈썹 펌',
    subtitle: 'Healing · Crown · Eye-shape Correction',
    desc: '내 속눈썹 그대로, 자연스럽게 또렷한 눈매. 자극이 적은 약제와 정교한 테이핑으로 풀린 후에도 꼬불거림이 없습니다.',
    features: ['눈매 교정 펌', '힐링펌', '언더 펌 가능'],
    img: 'https://images.unsplash.com/photo-1620331311520-246422fd82f9?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'brow',
    title: '브로우 리프트 & 아트브로우',
    subtitle: 'Brow Lift Perm · Art Brow',
    desc: '눈썹 결을 정리해 인상을 또렷하게. 얼굴형과 눈매 분석을 거쳐 한 사람을 위한 디자인을 잡습니다.',
    features: ['결 정리 / 방향 교정', '맞춤 디자인 상담', '반영구 연계'],
    img: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=1400&q=80',
  },
]

export const PRICING = [
  { name: 'LED 속눈썹연장 + 속눈썹펌', price: 80000, badge: 'BEST' },
  { name: 'LED 속눈썹연장', price: 70000 },
  { name: '속눈썹연장 — 싱글모 / 2D / 3D / 5D', price: 50000 },
  { name: '속눈썹펌 — 여자 · 남자 · 눈매교정펌', price: 35000 },
  { name: '속눈썹펌 — 언더 속눈썹', price: 15000 },
  { name: '브로우리프트펌 — 결 정리 및 방향 교정', price: 15000 },
  { name: '아트브로우 — 눈썹 상담 후 맞춤 디자인', price: null, priceLabel: '상담 후 결정' },
]

export const TEAM = [
  {
    name: '춘 원장',
    role: 'Founder · Master Director',
    reviews: 122,
    bio: '대연동 한자리 17년. 이화춘뷰티랩 5개 지점을 총괄하는 대표 원장. 부산 미용시장배대회·KBS 국제미용기능대회 속눈썹 심사위원장.',
    awards: [
      '2017 문재인 대통령상 수상',
      '2019 K뷰티 속눈썹 심사 총괄위원장',
      'GBWA 동아시아 글로벌 뷰티연합회 (현)부회장',
      '한국속눈썹교육협회 (전)부회장',
    ],
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: '채은 쌤',
    role: 'Senior Lash Artist',
    reviews: 261,
    bio: '꼼꼼하고 세심한 손길. 빠른 시술보다 균일한 마무리를 우선합니다. 첫 방문 고객의 디자인 상담을 도와드립니다.',
    awards: ['리뷰 261건 — 샵 최다', '눈매별 디자인 컨설팅 전문'],
    img: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: '정 실장',
    role: 'Lash Specialist',
    reviews: 8,
    bio: '꼼꼼하고 친절하게. 빠른 시술을 원하지 않으시는 분들도 적극 환영합니다. 편안한 힐링 타임이 되도록 안내합니다.',
    awards: ['섬세한 손 터치', '눈떨림·예민 피부 응대'],
    img: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=900&q=80',
  },
]

export const REVIEWS = [
  {
    user: '서유경',
    visit: '1번째 방문',
    body: '제 눈에 맞는 맞춤으로 모양을 찰떡같이 잘 잡아주시고 또 꼼꼼하게 해주셔서 유지도 오래될 것 같아요. 속눈썹펌 첫 경험인데 대만족이에요. 다음에 또 방문하겠습니다 🩷',
    tags: ['시술이 꼼꼼해요', '맞춤 디자인'],
    artist: '채은쌤',
  },
  {
    user: 'Min k',
    visit: '26번째 방문',
    body: '진짜 눈썹 없던 저였는데, 이화춘뷰티랩 덕분에 영양제 바르고 시간 두고 관리받아서 많이 길어졌어요. 채은샘과 원장님께서 늘 걱정해주시고 케어해주셔서 감사해요. 단단하게 잘 붙고 스타일도 딱 맞춰주세요.',
    tags: ['시술이 꼼꼼해요', '친절해요'],
    artist: '채은쌤',
  },
  {
    user: 'eye1030',
    visit: '1번째 방문',
    body: '15년 넘게 연장해본 사람으로서, LED 연장 정말 와우. 눈시림 전혀 없고 첫날·다음날 떨어지던 가닥이 한 개도 없네요. 튼튼한 느낌. 정기회원까지 등록했어요. 채은쌤 👍',
    tags: ['눈이 편안해요', '맞춤 디자인'],
    artist: '채은쌤',
  },
  {
    user: '뭉실뭉실',
    visit: '1번째 방문',
    body: '컬도 너무 과하지 않고 자연스럽게 올라가서 데일리로 부담 없이 유지하기 좋아요. 시술 과정도 편하게 받았습니다. 자연스럽게 컬 살리고 싶은 분들께 추천!',
    tags: ['자연스러워요'],
    artist: '이화춘뷰티랩',
  },
  {
    user: '꺄우',
    visit: '1번째 방문',
    body: '상세하고 디테일한 상담으로 시작부터 기분이 좋았고, 손길도 조심조심 전혀 불편함 없이 잘 마무리했어요. 피부 예민한 편인데 시림 증상 전혀 없었습니다.',
    tags: ['친절해요', '시술이 꼼꼼해요'],
    artist: '이화춘뷰티랩',
  },
  {
    user: 'KP40',
    visit: '6번째 방문',
    body: '속눈썹 짧고 눈떨림 심한 편인데 너무 편해서 계속 졸았어요. 예약 날짜 착각했는데도 친절히 응대해 주시고, 딱 원하던 모양으로 됐어요. 최고입니다 👍🏻',
    tags: ['눈이 편안해요', '친절해요'],
    artist: '정실장',
  },
  {
    user: '금채',
    visit: '37번째 방문',
    body: '여기 3년 이상 다녀요. 손 빠른 건 당연하고, 펌이나 연장할 때 테이핑이 예술입니다. 아무도 못 따라갈 듯. 펌 풀렸을 때 꼬불거림 전혀 없어요!',
    tags: ['시술이 꼼꼼해요', '눈이 편안해요'],
    artist: '채은쌤',
  },
  {
    user: 'aksu92',
    visit: '22번째 방문',
    body: '두말하면 잔소리. 자리 옮겨도 따라갈 거예요. N번째 방문이지만 여기 말고는 다른 데 못 가요. 유지력 좋고 다들 친절하시고 너무 이쁘게 잘해주세요!',
    tags: ['맞춤 디자인', '친절해요'],
    artist: '채은쌤',
  },
]

export const GALLERY: { src: string; caption: string; tag: string }[] = [
  { src: 'https://images.unsplash.com/photo-1583241800698-e8ab01830a07?auto=format&fit=crop&w=900&q=80', caption: 'LED Volume 3D · Daily', tag: '#LED연장' },
  { src: 'https://images.unsplash.com/photo-1620331311520-246422fd82f9?auto=format&fit=crop&w=900&q=80', caption: 'Crown Healing Perm', tag: '#힐링펌' },
  { src: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=80', caption: 'Single Mink · Natural', tag: '#싱글모' },
  { src: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=900&q=80', caption: 'Brow Lift · Art Brow', tag: '#브로우' },
  { src: 'https://images.unsplash.com/photo-1631730486572-226d1f595b68?auto=format&fit=crop&w=900&q=80', caption: 'Volume 5D Glam', tag: '#5D' },
  { src: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80', caption: 'Soft Cat-Eye', tag: '#눈매교정' },
  { src: 'https://images.unsplash.com/photo-1457972729786-0411a3b2b626?auto=format&fit=crop&w=900&q=80', caption: 'Wedding Lash', tag: '#웨딩' },
  { src: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80', caption: 'Under Lash Perm', tag: '#언더' },
  { src: 'https://images.unsplash.com/photo-1503104834685-7205e8607eb9?auto=format&fit=crop&w=900&q=80', caption: 'Daily Volume 2D', tag: '#2D' },
  { src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80', caption: 'Hybrid Wispy', tag: '#와이스피' },
  { src: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=80', caption: 'Doll Eye 3D', tag: '#3D' },
  { src: 'https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=900&q=80', caption: 'Salon Vibes', tag: '#샵투어' },
]

export const FAQ = [
  {
    q: '속눈썹 연장은 얼마나 유지되나요?',
    a: '평균 3~4주 유지되며, LED 연장의 경우 첫 24시간 내 탈락이 거의 없어 체감 유지력이 가장 좋습니다. 2주 차에 리터치를 권장드립니다.',
  },
  {
    q: '예민한 피부인데 가능한가요?',
    a: '저자극 글루와 LED 시술 옵션이 준비되어 있습니다. 첫 방문 시 피부 컨디션을 확인 후 안전한 옵션으로 진행해 드립니다.',
  },
  {
    q: '예약은 어떻게 하나요?',
    a: '네이버 예약 또는 전화 051-635-1534로 가능합니다. 방문 당일 변경은 가급적 1시간 전 알려주세요.',
  },
  {
    q: '주차할 수 있나요?',
    a: '시술 종류에 따라 주차 안내를 도와드립니다. 못골역 2번 출구에서 도보 3분 거리예요.',
  },
]
