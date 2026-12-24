// 포트폴리오 내용은 모두 이 파일에서 고칩니다.
// 본인이 직접 확인해 준 사실만 적었고, 수치는 넣지 않았습니다.

export const profile = {
  nameKo: '손지수',
  nameEn: 'Claire Son',
  role: '웹 퍼블리셔 · UI 개발',
  headline: '기획전 한 장부터 쇼핑몰 전체 리뉴얼까지, 이커머스 화면을 직접 만들고 운영해 왔습니다.',
  summary: [
    '10년 2개월 동안 웹 퍼블리싱과 UI 개발을 해 왔고, 그중 이커머스 실무가 가장 깁니다.',
    'Dr.G 통합몰·PX몰과 Shopify 글로벌몰에서 매달 기획전을 만들고, 메인부터 서브 페이지까지 전체 리뉴얼과 반응형 전환을 맡았습니다.',
    '접근성 QA 경험이 있어, 만들 때부터 키보드와 스크린리더 사용자를 함께 고려합니다.',
  ],
  email: 'sonjisuu@naver.com',
  github: 'https://github.com/Jisu-Claire-Son',
};

export const highlights = [
  { label: '이커머스 실무', value: '자사몰 · 카페24 · Shopify' },
  { label: '현재 담당', value: 'Dr.G 웹 퍼블리셔 · UI/UX 총괄' },
  { label: '이전 경력', value: '텐바이텐 퍼블리싱 파트리더' },
];

export const skills = [
  { group: '마크업 · 스타일', items: ['HTML5 시맨틱 마크업', 'CSS 반응형 레이아웃', 'PC·모바일 분리 퍼블리싱'] },
  { group: '스크립트', items: ['JavaScript', 'jQuery', 'React (이 사이트, 함께 기록)', 'Vue.js 경험'] },
  { group: '커머스 플랫폼', items: ['Shopify 섹션 개발 · Liquid 커스텀', '카페24', '자체 구축 몰 운영'] },
  { group: '웹 접근성', items: ['WCAG 기반 검수', 'WAI-ARIA 패턴 구현', 'CCA · 스크린리더(JAWS) 테스트'] },
  { group: '협업 · 도구', items: ['Git', 'Figma · Zeplin · Photoshop', 'Jira · Confluence · Notion'] },
];

export const projects = [
  {
    id: 'drg-mall',
    title: 'Dr.G 통합몰 · PX몰',
    period: '2023.07 ~ 현재',
    company: '고운세상코스메틱 (현 엘오케이)',
    role: '웹 퍼블리셔 · UI/UX 총괄',
    platform: '자체 구축 몰, 카페24',
    tasks: [
      '매달 기획전 페이지를 직접 하드코딩해 오픈',
      '고정폭 페이지의 반응형 전환과 기존 코드 정리',
      '메인, GNB, 서브 페이지까지 사이트 전체 리뉴얼',
      'PX몰: 브랜드별 사이트 정리와 리뉴얼, 반응형 작업',
    ],
    note: '두 사이트는 회사 흡수합병으로 2026년에 문을 닫아, 실제 화면 대신 아래 재현 데모로 작업 방식을 보여 드립니다.',
  },
  {
    id: 'drg-global',
    title: 'Dr.G 글로벌몰 (Shopify)',
    period: '2023.07 ~ 현재',
    company: '고운세상코스메틱 (현 엘오케이)',
    role: '웹 퍼블리셔',
    platform: 'Shopify',
    tasks: [
      'Shopify 테마 섹션 개발과 Liquid 커스텀',
      '해외 기획전 페이지 하드코딩',
      '미국 온·오프라인 연계 장기 이벤트 페이지 제작',
    ],
  },
  {
    id: 'ops-guide',
    title: '유관부서 운영 가이드 2종',
    period: '2025',
    company: '고운세상코스메틱 (현 엘오케이)',
    role: '기획 · 작성',
    platform: '사내 문서',
    tasks: [
      'H&B팀용 올리브영 백오피스 운영 가이드',
      '온라인영업팀용 HTML 공통 활용 운영 가이드',
      '유관부서가 개발 요청 없이 직접 처리하도록 해 작업 속도를 높이는 것이 목적',
    ],
    note: '사내 문서라 화면은 싣지 않았습니다.',
  },
  {
    id: 'tenbyten',
    title: '텐바이텐 정기세일 · 프로모션 UI',
    period: '2021.05 ~ 2023.05',
    company: '텐바이텐 개발운영팀',
    role: 'UI 개발, 퍼블리싱 파트리더',
    platform: '자사 쇼핑몰',
    tasks: [
      '정기세일 메인 UI 개발 (2021.10, 2022.04·10·12, 2023.03)과 2022·2023 다이어리 스토리 메인',
      '상품상세 개선, 베스트, 전사 텐텐마켓, Biz Mall 주요 페이지 리뉴얼 UI 개발',
      '브랜드위크·아이템위크·타임특가 자동화 템플릿 제작으로 페이지 제작 기간을 2~3주에서 1주 이내로 단축',
      '반응형 홈페이지 도입을 위한 RWD 시연 페이지 제작',
      '입사 11개월 만에 퍼블리싱 파트리더를 맡아 유관부서 일정 협의, 기술 검토, 업무 분배',
    ],
  },
  {
    id: 'a11y-qa',
    title: '삼성 컴포넌트 사이트 접근성 QA',
    period: '2019.08 ~ 2020.12',
    company: '포그리트',
    role: '웹 접근성 QA',
    platform: '웹 컴포넌트 사이트',
    tasks: [
      '삼성 컴포넌트 페이지 웹 접근성 QA',
      'WCAG를 바탕으로 한 삼성 자체 기준 SWCAG 2020년 버전 P6 제작 참여',
      'CCA로 명도 대비 점검, 스크린리더(JAWS)로 낭독 확인, WAI-ARIA 사용 검토',
      '포그리트 홈페이지 UI 개발',
    ],
  },
];

export const sideProject = {
  title: '함께 기록',
  subtitle: '가족이 같은 육아 기록을 실시간으로 함께 남기는 앱 (PWA)',
  status: '일부 구현',
  stack: 'React · TypeScript · Vite · Supabase · PWA',
  points: [
    '직접 써 본 육아 기록 앱의 불편한 점을 정리해 개선판으로 기획',
    '탭 한 번에 바로 저장하고 5초 안에 되돌리는 원탭 기록, 밤 시간 자동 밤 모드',
    '오프라인에서 쌓은 기록을 연결되면 보내고, 가족이 동시에 고쳐도 충돌을 알려 주는 규칙 설계',
    'AI 코딩 도구(Claude Code)로 화면 설계부터 구현까지 진행 중',
  ],
  repo: 'https://github.com/Jisu-Claire-Son/together-log',
  demo: '/together-log/',
  demoNote: '체험판은 메일 없이 들어가고, 남긴 기록은 지금 쓰는 브라우저에만 저장됩니다. 메일 칸에는 아무 주소나 넣으면 됩니다.',
  shots: [
    { src: '/images/hamkke-start.png', alt: '시작 화면. 이메일 입력 칸과 체험 모드로 시작하기 버튼' },
    { src: '/images/hamkke-home.png', alt: '홈 화면(밤 모드). 수면 타이머와 분유, 이유식, 기저귀, 체온 등 원탭 기록 버튼' },
    { src: '/images/hamkke-timeline.png', alt: '오늘 타임라인. 분유, 잔 시간, 기저귀 합계와 시간순 기록 목록' },
    { src: '/images/hamkke-recipe.png', alt: '레시피 화면. 있는 재료를 골라 월령에 맞는 이유식 레시피를 추천' },
  ],
};

export const career = [
  { company: '고운세상코스메틱 (Dr.G) → 엘오케이', period: '2023.07 ~ 현재', role: '웹 퍼블리셔 · UI/UX 총괄. 통합몰·PX몰, Shopify 글로벌몰' },
  { company: '텐바이텐', period: '2021.05 ~ 2023.05', role: '개발운영팀 UI 개발, 퍼블리싱 파트리더' },
  { company: '포그리트', period: '2019.08 ~ 2020.12', role: '삼성 컴포넌트 사이트 웹 접근성 QA, 홈페이지 UI 개발' },
  { company: '자유투어', period: '2019.04 ~ 2019.07', role: '웹 퍼블리싱' },
  { company: '천재교육', period: '2018.03 ~ 2019.03', role: 'IT서비스팀. 천재교육·티셀파 사이트 유지보수, 총판·강의 시스템 리뉴얼 UI 개발' },
  { company: '미툰앤노벨', period: '2017.08 ~ 2018.01', role: '웹 퍼블리싱' },
  { company: '올름', period: '2016.02 ~ 2017.04', role: '웹 사업부. 호스팅 사이트·회사 홈페이지 기획, 디자인, 퍼블리싱' },
];
