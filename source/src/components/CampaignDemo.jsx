import { useEffect, useId, useRef, useState } from 'react';

// 기획전 템플릿 데모
// 매달 반복되던 기획전 페이지를 '데이터만 바꾸면 다시 그려지는' 템플릿으로 만든 예시입니다.

const themes = {
  winter: { label: '윈터 세일', bg: '#1f3a5f', point: '#9fd3ff', text: '#ffffff' },
  spring: { label: '봄 신제품', bg: '#fbe7ec', point: '#c2185b', text: '#3a1020' },
  green: { label: '진정 라인 기획전', bg: '#e6f2ea', point: '#1b6b3a', text: '#13301f' },
};

const sampleNames = ['수분 크림', '진정 토너', '선크림', '클렌징 폼', '앰플', '시트 마스크', '립밤', '바디 로션'];

const devices = [
  { id: 'mo', label: '모바일', width: 360 },
  { id: 'tab', label: '태블릿', width: 768 },
  { id: 'pc', label: 'PC', width: 1080 },
];

export default function CampaignDemo() {
  const uid = useId();
  const [theme, setTheme] = useState('winter');
  const [title, setTitle] = useState('올겨울 피부 지키기');
  const [sub, setSub] = useState('최대 40% 할인 · 12월 한정');
  const [count, setCount] = useState(6);
  const [coupon, setCoupon] = useState(true);
  const [device, setDevice] = useState('mo');

  // 미리보기가 자리보다 넓으면 비율을 유지한 채 줄여서 보여 줌
  const scrollRef = useRef(null);
  const [avail, setAvail] = useState(0);
  useEffect(() => {
    const el = scrollRef.current;
    const ro = new ResizeObserver(([e]) => setAvail(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const t = themes[theme];
  const width = devices.find((d) => d.id === device).width;
  const zoom = avail && avail < width ? avail / width : 1;
  const items = Array.from({ length: count }, (_, i) => ({
    name: sampleNames[i % sampleNames.length],
    price: 18000 + i * 3000,
    sale: 30 + (i % 3) * 5,
  }));

  return (
    <article className="demo" aria-labelledby={`${uid}-title`}>
      <h3 id={`${uid}-title`}>데모 1. 기획전 템플릿</h3>
      <p className="demo-desc">
        테마, 문구, 상품 수를 바꾸면 같은 템플릿이 새 데이터로 다시 그려집니다. 기기 폭을 바꿔 반응형 열 전환도 확인할 수 있습니다.
        텐바이텐에서 반복 프로모션을 템플릿으로 바꿔 제작 기간을 줄였던 방식을 옮긴 것입니다.
      </p>

      <div className="demo-layout">
        <form className="controls" onSubmit={(e) => e.preventDefault()} aria-label="기획전 설정">
          <div className="field">
            <label htmlFor={`${uid}-theme`}>테마</label>
            <select id={`${uid}-theme`} value={theme} onChange={(e) => setTheme(e.target.value)}>
              {Object.entries(themes).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor={`${uid}-title-in`}>메인 카피</label>
            <input id={`${uid}-title-in`} value={title} maxLength={30} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor={`${uid}-sub`}>서브 카피</label>
            <input id={`${uid}-sub`} value={sub} maxLength={40} onChange={(e) => setSub(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor={`${uid}-count`}>상품 수: {count}개</label>
            <input id={`${uid}-count`} type="range" min={2} max={8} value={count} onChange={(e) => setCount(Number(e.target.value))} />
          </div>
          <div className="field check">
            <input id={`${uid}-coupon`} type="checkbox" checked={coupon} onChange={(e) => setCoupon(e.target.checked)} />
            <label htmlFor={`${uid}-coupon`}>쿠폰 배너 넣기</label>
          </div>
          <fieldset className="field">
            <legend>미리보기 폭</legend>
            <div className="seg">
              {devices.map((d) => (
                <label key={d.id} className={device === d.id ? 'on' : ''}>
                  <input type="radio" name={`${uid}-device`} value={d.id} checked={device === d.id} onChange={() => setDevice(d.id)} />
                  {d.label} {d.width}px
                </label>
              ))}
            </div>
          </fieldset>
        </form>

        <div className="preview-scroll" ref={scrollRef}>
          <p className="pv-scale" aria-hidden="true">{width}px{zoom < 1 ? ` · 화면에 맞춰 ${Math.round(zoom * 100)}%로 축소` : ''}</p>
          <div className="preview" style={{ width, zoom, '--bg': t.bg, '--pt': t.point, '--tx': t.text }} aria-label={`${width}px 폭 미리보기${zoom < 1 ? ` (${Math.round(zoom * 100)}% 축소)` : ''}`} role="region">
            <div className="pv-hero">
              <p className="pv-tag">{t.label}</p>
              <p className="pv-title">{title || '메인 카피'}</p>
              <p className="pv-sub">{sub}</p>
            </div>
            {coupon && (
              <div className="pv-coupon">
                <span>신규 회원 15% 쿠폰</span>
                <button type="button">쿠폰 받기</button>
              </div>
            )}
            <ul className="pv-grid">
              {items.map((it, i) => (
                <li key={i} className="pv-item">
                  <div className="pv-thumb" aria-hidden="true" />
                  <p className="pv-name">{it.name}</p>
                  <p className="pv-price">
                    <span className="pv-sale">{it.sale}%</span>
                    {Math.round((it.price * (100 - it.sale)) / 100).toLocaleString('ko-KR')}원
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}
