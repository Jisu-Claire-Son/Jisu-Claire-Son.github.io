# 손지수 (Claire Son) 웹 퍼블리셔 포트폴리오

주소: https://jisu-claire-son.github.io

## 구조
- `source/` : React + Vite 원본. 글은 모두 `source/src/data.js`에 있습니다.
- 저장소 루트의 `index.html`, `assets/` : 빌드 결과. GitHub Pages가 이 파일을 그대로 보여 줍니다.

## 고치고 다시 올리기
```bash
cd source
npm install
npm run build   # 루트의 assets를 지우고 새로 빌드해 루트에 넣습니다
cd ..
git add -A && git commit -m "내용 수정" && git push
```

## 접근성
- 본문 바로가기 링크, 시맨틱 랜드마크, 보이는 포커스 표시
- 데모 2는 WAI-ARIA Tabs·Dialog 패턴과 live region을 따릅니다
- `prefers-reduced-motion` 존중
