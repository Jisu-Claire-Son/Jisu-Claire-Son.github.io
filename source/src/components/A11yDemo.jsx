import { useEffect, useId, useRef, useState } from 'react';

// 접근성 상품 영역 데모
// 상세 탭(WAI-ARIA Tabs), 옵션 레이어(Dialog), 장바구니 알림(live region)을 구현하고,
// 포커스가 간 요소의 접근성 정보를 옆 패널에 보여 줍니다.

const tabs = [
  { id: 'info', label: '상품 정보', body: '건조한 피부를 위한 가상의 수분 크림입니다. 용량 50ml, 전 피부용.' },
  { id: 'howto', label: '사용 방법', body: '세안 후 토너 다음 단계에서 적당량을 얼굴 전체에 펴 바릅니다.' },
  { id: 'review', label: '리뷰 (3)', body: '“흡수가 빨라요.” “향이 거의 없어요.” “겨울에 쓰기 좋아요.”' },
];

const options = ['50ml 단품', '50ml 2개 세트', '50ml + 미니 토너'];

function describe(el) {
  if (!el || el === document.body) return null;
  const attrs = [];
  for (const a of el.attributes) {
    if (a.name.startsWith('aria-') || a.name === 'role' || a.name === 'tabindex') {
      attrs.push(`${a.name}="${a.value}"`);
    }
  }
  let name = el.getAttribute('aria-label') || '';
  if (!name && el.getAttribute('aria-labelledby')) {
    name = el.getAttribute('aria-labelledby').split(' ')
      .map((id) => document.getElementById(id)?.textContent || '').join(' ');
  }
  if (!name && el.labels && el.labels.length) name = el.labels[0].textContent;
  if (!name) name = el.textContent;
  return { tag: el.tagName.toLowerCase(), name: name.trim().slice(0, 40), attrs };
}

export default function A11yDemo() {
  const uid = useId();
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const [option, setOption] = useState(options[0]);
  const [qty, setQty] = useState(1);
  const [message, setMessage] = useState('');
  const [info, setInfo] = useState(null);

  const tabRefs = useRef([]);
  const openerRef = useRef(null);
  const dialogRef = useRef(null);
  const rootRef = useRef(null);

  // 탭: 화살표·Home·End로 이동 (자동 활성화)
  const onTabKey = (e, i) => {
    let next = null;
    if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
    if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = tabs.length - 1;
    if (next !== null) {
      e.preventDefault();
      setActive(next);
      tabRefs.current[next]?.focus();
    }
  };

  // 레이어: 열면 첫 요소로 포커스, Tab 순환, Esc로 닫고 연 버튼으로 복귀
  useEffect(() => {
    if (!open) return;
    const dlg = dialogRef.current;
    const focusables = () => dlg.querySelectorAll('input, button, [tabindex]:not([tabindex="-1"])');
    focusables()[0]?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab') return;
      const list = focusables();
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    dlg.addEventListener('keydown', onKey);
    return () => dlg.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => {
    setOpen(false);
    requestAnimationFrame(() => openerRef.current?.focus());
  };

  const addToCart = () => {
    setMessage('');
    // 같은 문구도 다시 읽히도록 비운 뒤 채움
    requestAnimationFrame(() => setMessage(`장바구니에 담았습니다. ${option}, ${qty}개.`));
  };

  const onFocusIn = (e) => {
    if (e.target.closest('.inspector')) return;
    setInfo(describe(e.target));
  };

  return (
    <article className="demo" aria-labelledby={`${uid}-title`}>
      <h3 id={`${uid}-title`}>데모 2. 접근성을 지킨 상품 영역</h3>
      <p className="demo-desc">
        마우스 없이 Tab, 화살표, Enter, Esc만으로 써 보세요. 포커스한 요소의 역할과 ARIA 속성이 오른쪽 패널에 표시됩니다.
        스크린리더에서는 장바구니에 담은 결과가 바로 읽힙니다.
      </p>

      <div className="demo-layout a11y" ref={rootRef} onFocus={onFocusIn}>
        <div className="product">
          <div className="pd-top">
            <div className="pd-thumb" role="img" aria-label="수분 크림 제품 사진 (가상 이미지)" />
            <div>
              <p className="pd-name" id={`${uid}-pname`}>데일리 수분 크림 50ml</p>
              <p className="pd-price"><span className="pv-sale">30%</span> 21,000원 <del><span className="sr-only">정가 </span>30,000원</del></p>
              <p className="pd-option">선택한 옵션: <strong>{option}</strong> · {qty}개</p>
              <div className="pd-actions">
                <button type="button" ref={openerRef} aria-haspopup="dialog" onClick={() => setOpen(true)}>옵션 선택</button>
                <button type="button" className="primary" onClick={addToCart}>장바구니 담기</button>
              </div>
            </div>
          </div>

          <div className="tabs">
            <div role="tablist" aria-label="상품 상세">
              {tabs.map((t, i) => (
                <button
                  key={t.id}
                  ref={(el) => (tabRefs.current[i] = el)}
                  role="tab"
                  id={`${uid}-tab-${t.id}`}
                  aria-selected={active === i}
                  aria-controls={`${uid}-panel-${t.id}`}
                  tabIndex={active === i ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onTabKey(e, i)}
                >
                  {t.label}
                </button>
              ))}
            </div>
            {tabs.map((t, i) => (
              <div
                key={t.id}
                role="tabpanel"
                id={`${uid}-panel-${t.id}`}
                aria-labelledby={`${uid}-tab-${t.id}`}
                hidden={active !== i}
                tabIndex={0}
              >
                <p>{t.body}</p>
              </div>
            ))}
          </div>

          <p className="toast" role="status" aria-live="polite">{message}</p>

          {open && (
            <div className="backdrop" onClick={(e) => e.target === e.currentTarget && close()}>
              <div ref={dialogRef} className="dialog" role="dialog" aria-modal="true" aria-labelledby={`${uid}-dlg-title`}>
                <h4 id={`${uid}-dlg-title`}>옵션 선택</h4>
                <fieldset>
                  <legend className="sr-only">구성</legend>
                  {options.map((o) => (
                    <label key={o} className="radio">
                      <input type="radio" name={`${uid}-opt`} checked={option === o} onChange={() => setOption(o)} /> {o}
                    </label>
                  ))}
                </fieldset>
                <div className="qty">
                  <button type="button" aria-label="수량 줄이기" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
                  <span aria-live="polite" aria-atomic="true">수량 {qty}개</span>
                  <button type="button" aria-label="수량 늘리기" onClick={() => setQty((q) => Math.min(9, q + 1))}>+</button>
                </div>
                <div className="dlg-actions">
                  <button type="button" className="primary" onClick={close}>선택 완료</button>
                  <button type="button" onClick={close}>닫기</button>
                </div>
              </div>
            </div>
          )}
        </div>

        <aside className="inspector" aria-label="포커스 정보 패널">
          <p className="ins-title">지금 포커스한 요소</p>
          {info ? (
            <dl>
              <dt>태그</dt><dd><code>{info.tag}</code></dd>
              <dt>읽히는 이름</dt><dd>{info.name || '(없음)'}</dd>
              <dt>역할·ARIA</dt>
              <dd>{info.attrs.length ? info.attrs.map((a) => <code key={a}>{a}</code>) : '(네이티브 요소)'}</dd>
            </dl>
          ) : (
            <p className="ins-empty">왼쪽 영역에 Tab으로 들어가 보세요.</p>
          )}
        </aside>
      </div>
    </article>
  );
}
