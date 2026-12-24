# 손지수 (Claire Son) 웹 퍼블리셔 포트폴리오

React + Vite로 만든 포트폴리오 사이트입니다. 주소: https://jisu-claire-son.github.io

## 내용 고치기
글은 모두 `src/data.js`에 있습니다. 이 파일만 고치면 사이트가 바뀝니다.

## 로컬에서 보기
```bash
npm install
npm run dev
```

## 배포
`main`에 올리면 `.github/workflows/deploy.yml`이 빌드해서 GitHub Pages에 올립니다.
처음 한 번은 저장소 Settings › Pages › Source를 **GitHub Actions**로 바꿔야 합니다.

## 접근성
- 본문 바로가기 링크, 시맨틱 랜드마크, 보이는 포커스 표시
- 데모 2는 WAI-ARIA Tabs·Dialog 패턴과 live region을 따릅니다
- `prefers-reduced-motion` 존중
