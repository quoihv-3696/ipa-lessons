// Mouth/lip picture popover, shared by every lesson page.
// Clicking any IPA sound button ([data-ph]) shows the pictures for that sound beside it:
//   IPA-Audio/mouth/<id>.png  side view of the mouth   (monophthongs + consonants)
//   IPA-Audio/lips/<id>.png   lip shape                 (monophthongs)
//   IPA-Audio/lips/<id>.gif   animated lips + mouth     (diphthongs)
// <id> comes from window.IPA_AUDIO_ID (symbol-to-audio-id.js, which must load first).
(() => {
  const LIPS_GIF = new Set([2304, 2311, 2319, 2325, 2332, 2338, 2351]);
  const LIPS_PNG = new Set([2274, 2343, 2419, 2493, 2544, 2551, 2559, 2568, 2575, 2280, 2286, 2293, 2802]);
  const GAP = 12;   // px between the sound button and the card
  const EDGE = 8;   // px kept free at the viewport edges

  // sizes are fixed in CSS so the card can be placed before its images finish loading
  document.head.insertAdjacentHTML('beforeend', `<style>
.mpic{--mh:clamp(130px,30vh,300px);position:fixed;z-index:50;background:var(--card,#fff);border:1px solid var(--line,#d6e7f4);border-radius:18px;padding:8px 12px 12px;box-shadow:0 10px 32px #16324a29;animation:mpic-in .15s ease-out}
.mpic[hidden]{display:none}
@keyframes mpic-in{from{opacity:0;transform:scale(.96)}}
.mpic-h{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:4px}
.mpic-h b{font-size:22px;font-weight:600;color:var(--ink,#16324a)}
.mpic-x{border:0;background:var(--skybg,#eef8ff);border-radius:50%;width:32px;height:32px;font-size:18px;line-height:1;padding:0}
.mpic-x:hover{background:var(--sky2,#bfe4ff)}
.mpic-b{display:flex;flex-direction:column;align-items:center;gap:6px}
.mpic img{display:block;object-fit:contain}
.mpic .mouth{height:var(--mh);width:calc(var(--mh)*.71)}
.mpic .lips{height:calc(var(--mh)*.3);width:calc(var(--mh)*.71)}
.mpic .gif{height:calc(var(--mh)*1.25);width:calc(var(--mh)*.82)}
@media(max-width:700px){.mpic{--mh:clamp(110px,24vh,220px)}}
</style>`);

  const card = document.createElement('div');
  card.className = 'mpic';
  card.hidden = true;
  card.setAttribute('role', 'dialog');
  card.innerHTML = '<div class="mpic-h"><b></b><button type="button" class="mpic-x" aria-label="Đóng hình khẩu hình">×</button></div><div class="mpic-b"></div>';
  document.body.append(card);
  const title = card.querySelector('b'), body = card.querySelector('.mpic-b'), closeBtn = card.querySelector('.mpic-x');
  let anchor = null;

  const idOf = s => { const m = window.IPA_AUDIO_ID || {}; return Object.hasOwn(m, s) ? m[s] : undefined; };
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(v, hi));

  // [class, src, alt] for each picture of one sound
  function pictures(id, s) {
    if (LIPS_GIF.has(id)) return [['gif', `IPA-Audio/lips/${id}.gif`, `Khẩu hình môi và miệng khi phát âm /${s}/`]];
    const list = [['mouth', `IPA-Audio/mouth/${id}.png`, `Khẩu hình miệng khi phát âm /${s}/`]];
    if (LIPS_PNG.has(id)) list.push(['lips', `IPA-Audio/lips/${id}.png`, `Khẩu hình môi khi phát âm /${s}/`]);
    return list;
  }

  // right of the sound if it fits, else left, else below/above (whichever has more room);
  // always kept inside the viewport
  function place() {
    const r = anchor.getBoundingClientRect(), w = card.offsetWidth, h = card.offsetHeight;
    let x = r.left + r.width / 2 - w / 2, y = r.top + r.height / 2 - h / 2;
    if (r.right + GAP + w <= innerWidth - EDGE) x = r.right + GAP;
    else if (r.left - GAP - w >= EDGE) x = r.left - GAP - w;
    else {
      const below = innerHeight - EDGE - r.bottom - GAP, above = r.top - GAP - EDGE;
      y = below >= h || below >= above ? r.bottom + GAP : r.top - GAP - h;
    }
    card.style.left = clamp(x, EDGE, innerWidth - w - EDGE) + 'px';
    card.style.top = clamp(y, EDGE, innerHeight - h - EDGE) + 'px';
  }

  function show(el, fromKeyboard) {
    const s = el.dataset.ph, id = idOf(s);
    if (id === undefined) return hide();
    anchor = el;
    title.textContent = `/${s}/`;
    card.setAttribute('aria-label', `Khẩu hình khi phát âm /${s}/`);
    body.replaceChildren(...pictures(id, s).map(([className, src, alt]) => {
      const img = Object.assign(new Image(), { className, src, alt });
      img.onerror = () => img.remove();   // a missing picture is left out, not shown broken
      return img;
    }));
    card.hidden = false;
    place();
    // keyboard users get focus inside the card; preventScroll because a scroll closes it
    if (fromKeyboard) closeBtn.focus({ preventScroll: true });
  }

  function hide() {
    if (card.hidden) return;
    const back = card.contains(document.activeElement) && anchor;
    card.hidden = true;
    anchor = null;
    if (back) back.focus({ preventScroll: true });   // focus returns to the sound button
  }

  // capture phase: runs before the deck's own click handler
  document.addEventListener('click', e => {
    const ph = e.target.closest('[data-ph]');
    if (ph) return show(ph, e.detail === 0);   // detail 0: activated by keyboard, not a pointer
    if (card.hidden || card.contains(e.target)) return;
    hide();
    // a click on empty slide space only closes the card; it must not also turn the slide
    // (so that one click is also hidden from any other document click listener)
    if (!e.target.closest('button,label,input,a,[data-say],[data-q]')) e.stopPropagation();
  }, true);
  closeBtn.addEventListener('click', hide);
  // while focus is in the card, keys act on the card, not on the deck's slide navigation
  document.addEventListener('keydown', e => {
    if (card.hidden) return;
    if (e.key === 'Escape') hide();
    else if (card.contains(e.target)) e.stopPropagation();
  }, true);
  document.addEventListener('scroll', hide, true);   // slide changed
  addEventListener('resize', hide);
})();
