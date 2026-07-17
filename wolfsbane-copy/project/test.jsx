
// tweaks-panel.jsx
// Reusable Tweaks shell + form-control helpers.
//
// Owns the host protocol (listens for __activate_edit_mode / __deactivate_edit_mode,
// posts __edit_mode_available / __edit_mode_set_keys / __edit_mode_dismissed) so
// individual prototypes don't re-roll it. Ships a consistent set of controls so you
// don't hand-draw <input type="range">, segmented radios, steppers, etc.
//
// Usage (in an HTML file that loads React + Babel):
//
//   const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
//     "primaryColor": "#D97757",
//     "palette": ["#D97757", "#29261b", "#f6f4ef"],
//     "fontSize": 16,
//     "density": "regular",
//     "dark": false
//   }/*EDITMODE-END*/;
//
//   function App() {
//     const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
//     return (
//       <div style={{ fontSize: t.fontSize, color: t.primaryColor }}>
//         Hello
//         <TweaksPanel>
//           <TweakSection label="Typography" />
//           <TweakSlider label="Font size" value={t.fontSize} min={10} max={32} unit="px"
//                        onChange={(v) => setTweak('fontSize', v)} />
//           <TweakRadio  label="Density" value={t.density}
//                        options={['compact', 'regular', 'comfy']}
//                        onChange={(v) => setTweak('density', v)} />
//           <TweakSection label="Theme" />
//           <TweakColor  label="Primary" value={t.primaryColor}
//                        options={['#D97757', '#2A6FDB', '#1F8A5B', '#7A5AE0']}
//                        onChange={(v) => setTweak('primaryColor', v)} />
//           <TweakColor  label="Palette" value={t.palette}
//                        options={[['#D97757', '#29261b', '#f6f4ef'],
//                                  ['#475569', '#0f172a', '#f1f5f9']]}
//                        onChange={(v) => setTweak('palette', v)} />
//           <TweakToggle label="Dark mode" value={t.dark}
//                        onChange={(v) => setTweak('dark', v)} />
//         </TweaksPanel>
//       </div>
//     );
//   }
//
// â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

const __TWEAKS_STYLE = `
  .twk-panel{position:fixed;right:16px;bottom:16px;z-index:2147483646;width:280px;
    max-height:calc(100vh - 32px);display:flex;flex-direction:column;
    transform:scale(var(--dc-inv-zoom,1));transform-origin:bottom right;
    background:rgba(250,249,247,.78);color:#29261b;
    -webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);
    border:.5px solid rgba(255,255,255,.6);border-radius:14px;
    box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 12px 40px rgba(0,0,0,.18);
    font:11.5px/1.4 ui-sans-serif,system-ui,-apple-system,sans-serif;overflow:hidden}
  .twk-hd{display:flex;align-items:center;justify-content:space-between;
    padding:10px 8px 10px 14px;cursor:move;user-select:none}
  .twk-hd b{font-size:12px;font-weight:600;letter-spacing:.01em}
  .twk-x{appearance:none;border:0;background:transparent;color:rgba(41,38,27,.55);
    width:22px;height:22px;border-radius:6px;cursor:default;font-size:13px;line-height:1}
  .twk-x:hover{background:rgba(0,0,0,.06);color:#29261b}
  .twk-body{padding:2px 14px 14px;display:flex;flex-direction:column;gap:10px;
    overflow-y:auto;overflow-x:hidden;min-height:0;
    scrollbar-width:thin;scrollbar-color:rgba(0,0,0,.15) transparent}
  .twk-body::-webkit-scrollbar{width:8px}
  .twk-body::-webkit-scrollbar-track{background:transparent;margin:2px}
  .twk-body::-webkit-scrollbar-thumb{background:rgba(0,0,0,.15);border-radius:4px;
    border:2px solid transparent;background-clip:content-box}
  .twk-body::-webkit-scrollbar-thumb:hover{background:rgba(0,0,0,.25);
    border:2px solid transparent;background-clip:content-box}
  .twk-row{display:flex;flex-direction:column;gap:5px}
  .twk-row-h{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}
  .twk-lbl{display:flex;justify-content:space-between;align-items:baseline;
    color:rgba(41,38,27,.72)}
  .twk-lbl>span:first-child{font-weight:500}
  .twk-val{color:rgba(41,38,27,.5);font-variant-numeric:tabular-nums}

  .twk-sect{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;
    color:rgba(41,38,27,.45);padding:10px 0 0}
  .twk-sect:first-child{padding-top:0}

  .twk-field{appearance:none;box-sizing:border-box;width:100%;min-width:0;height:26px;padding:0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;
    background:rgba(255,255,255,.6);color:inherit;font:inherit;outline:none}
  .twk-field:focus{border-color:rgba(0,0,0,.25);background:rgba(255,255,255,.85)}
  select.twk-field{padding-right:22px;
    background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'><path fill='rgba(0,0,0,.5)' d='M0 0h10L5 6z'/></svg>");
    background-repeat:no-repeat;background-position:right 8px center}

  .twk-slider{appearance:none;-webkit-appearance:none;width:100%;height:4px;margin:6px 0;
    border-radius:999px;background:rgba(0,0,0,.12);outline:none}
  .twk-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;
    width:14px;height:14px;border-radius:50%;background:#fff;
    border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}
  .twk-slider::-moz-range-thumb{width:14px;height:14px;border-radius:50%;
    background:#fff;border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}

  .twk-seg{position:relative;display:flex;padding:2px;border-radius:8px;
    background:rgba(0,0,0,.06);user-select:none}
  .twk-seg-thumb{position:absolute;top:2px;bottom:2px;border-radius:6px;
    background:rgba(255,255,255,.9);box-shadow:0 1px 2px rgba(0,0,0,.12);
    transition:left .15s cubic-bezier(.3,.7,.4,1),width .15s}
  .twk-seg.dragging .twk-seg-thumb{transition:none}
  .twk-seg button{appearance:none;position:relative;z-index:1;flex:1;border:0;
    background:transparent;color:inherit;font:inherit;font-weight:500;min-height:22px;
    border-radius:6px;cursor:default;padding:4px 6px;line-height:1.2;
    overflow-wrap:anywhere}

  .twk-toggle{position:relative;width:32px;height:18px;border:0;border-radius:999px;
    background:rgba(0,0,0,.15);transition:background .15s;cursor:default;padding:0}
  .twk-toggle[data-on="1"]{background:#34c759}
  .twk-toggle i{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;
    background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s}
  .twk-toggle[data-on="1"] i{transform:translateX(14px)}

  .twk-num{display:flex;align-items:center;box-sizing:border-box;min-width:0;height:26px;padding:0 0 0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;background:rgba(255,255,255,.6)}
  .twk-num-lbl{font-weight:500;color:rgba(41,38,27,.6);cursor:ew-resize;
    user-select:none;padding-right:8px}
  .twk-num input{flex:1;min-width:0;height:100%;border:0;background:transparent;
    font:inherit;font-variant-numeric:tabular-nums;text-align:right;padding:0 8px 0 0;
    outline:none;color:inherit;-moz-appearance:textfield}
  .twk-num input::-webkit-inner-spin-button,.twk-num input::-webkit-outer-spin-button{
    -webkit-appearance:none;margin:0}
  .twk-num-unit{padding-right:8px;color:rgba(41,38,27,.45)}

  .twk-btn{appearance:none;height:26px;padding:0 12px;border:0;border-radius:7px;
    background:rgba(0,0,0,.78);color:#fff;font:inherit;font-weight:500;cursor:default}
  .twk-btn:hover{background:rgba(0,0,0,.88)}
  .twk-btn.secondary{background:rgba(0,0,0,.06);color:inherit}
  .twk-btn.secondary:hover{background:rgba(0,0,0,.1)}

  .twk-swatch{appearance:none;-webkit-appearance:none;width:56px;height:22px;
    border:.5px solid rgba(0,0,0,.1);border-radius:6px;padding:0;cursor:default;
    background:transparent;flex-shrink:0}
  .twk-swatch::-webkit-color-swatch-wrapper{padding:0}
  .twk-swatch::-webkit-color-swatch{border:0;border-radius:5.5px}
  .twk-swatch::-moz-color-swatch{border:0;border-radius:5.5px}

  .twk-chips{display:flex;gap:6px}
  .twk-chip{position:relative;appearance:none;flex:1;min-width:0;height:46px;
    padding:0;border:0;border-radius:6px;overflow:hidden;cursor:default;
    box-shadow:0 0 0 .5px rgba(0,0,0,.12),0 1px 2px rgba(0,0,0,.06);
    transition:transform .12s cubic-bezier(.3,.7,.4,1),box-shadow .12s}
  .twk-chip:hover{transform:translateY(-1px);
    box-shadow:0 0 0 .5px rgba(0,0,0,.18),0 4px 10px rgba(0,0,0,.12)}
  .twk-chip[data-on="1"]{box-shadow:0 0 0 1.5px rgba(0,0,0,.85),
    0 2px 6px rgba(0,0,0,.15)}
  .twk-chip>span{position:absolute;top:0;bottom:0;right:0;width:34%;
    display:flex;flex-direction:column;box-shadow:-1px 0 0 rgba(0,0,0,.1)}
  .twk-chip>span>i{flex:1;box-shadow:0 -1px 0 rgba(0,0,0,.1)}
  .twk-chip>span>i:first-child{box-shadow:none}
  .twk-chip svg{position:absolute;top:6px;left:6px;width:13px;height:13px;
    filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}
`;

// â”€â”€ useTweaks â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// Single source of truth for tweak values. setTweak persists via the host
// (__edit_mode_set_keys â†’ host rewrites the EDITMODE block on disk).
function useTweaks(defaults) {
  const [values, setValues] = React.useState(defaults);
  // Accepts either setTweak('key', value) or setTweak({ key: value, ... }) so a
  // useState-style call doesn't write a "[object Object]" key into the persisted
  // JSON block.
  const setTweak = React.useCallback((keyOrEdits, val) => {
    const edits = typeof keyOrEdits === 'object' && keyOrEdits !== null
      ? keyOrEdits : { [keyOrEdits]: val };
    setValues((prev) => ({ ...prev, ...edits }));
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits }, '*');
    // Same-window signal so in-page listeners (deck-stage rail thumbnails)
    // can react â€” the parent message only reaches the host, not peers.
    window.dispatchEvent(new CustomEvent('tweakchange', { detail: edits }));
  }, []);
  return [values, setTweak];
}

// â”€â”€ TweaksPanel â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// Floating shell. Registers the protocol listener BEFORE announcing
// availability â€” if the announce ran first, the host's activate could land
// before our handler exists and the toolbar toggle would silently no-op.
// The close button posts __edit_mode_dismissed so the host's toolbar toggle
// flips off in lockstep; the host echoes __deactivate_edit_mode back which
// is what actually hides the panel.
function TweaksPanel({ title = 'Tweaks', noDeckControls = false, children }) {
  const [open, setOpen] = React.useState(false);
  const dragRef = React.useRef(null);
  // Auto-inject a rail toggle when a <deck-stage> is on the page. The
  // toggle drives the deck's per-viewer _railVisible via window message;
  // state is mirrored from the same localStorage key the deck reads so
  // the control reflects reality across reloads. The mechanism is the
  // message â€” authors who want custom placement can post it directly
  // and pass noDeckControls to suppress this one.
  const hasDeckStage = React.useMemo(
    () => typeof document !== 'undefined' && !!document.querySelector('deck-stage'),
    [],
  );
  // deck-stage enables its rail in connectedCallback, but this panel can
  // mount before that element has upgraded. The initial read catches the
  // common case; the listener covers mounting first. (Older deck-stage.js
  // copies still wait for the host's __omelette_rail_enabled postMessage â€”
  // same listener handles those.)
  const [railEnabled, setRailEnabled] = React.useState(
    () => hasDeckStage && !!document.querySelector('deck-stage')?._railEnabled,
  );
  React.useEffect(() => {
    if (!hasDeckStage || railEnabled) return undefined;
    const onMsg = (e) => {
      if (e.data && e.data.type === '__omelette_rail_enabled') setRailEnabled(true);
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, [hasDeckStage, railEnabled]);
  const [railVisible, setRailVisible] = React.useState(() => {
    try { return localStorage.getItem('deck-stage.railVisible') !== '0'; } catch (e) { return true; }
  });
  const toggleRail = (on) => {
    setRailVisible(on);
    window.postMessage({ type: '__deck_rail_visible', on }, '*');
  };
  const offsetRef = React.useRef({ x: 16, y: 16 });
  const PAD = 16;

  const clampToViewport = React.useCallback(() => {
    const panel = dragRef.current;
    if (!panel) return;
    const w = panel.offsetWidth, h = panel.offsetHeight;
    const maxRight = Math.max(PAD, window.innerWidth - w - PAD);
    const maxBottom = Math.max(PAD, window.innerHeight - h - PAD);
    offsetRef.current = {
      x: Math.min(maxRight, Math.max(PAD, offsetRef.current.x)),
      y: Math.min(maxBottom, Math.max(PAD, offsetRef.current.y)),
    };
    panel.style.right = offsetRef.current.x + 'px';
    panel.style.bottom = offsetRef.current.y + 'px';
  }, []);

  React.useEffect(() => {
    if (!open) return;
    clampToViewport();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', clampToViewport);
      return () => window.removeEventListener('resize', clampToViewport);
    }
    const ro = new ResizeObserver(clampToViewport);
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, [open, clampToViewport]);

  React.useEffect(() => {
    const onMsg = (e) => {
      const t = e?.data?.type;
      if (t === '__activate_edit_mode') setOpen(true);
      else if (t === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);

  const dismiss = () => {
    setOpen(false);
    window.parent.postMessage({ type: '__edit_mode_dismissed' }, '*');
  };

  const onDragStart = (e) => {
    const panel = dragRef.current;
    if (!panel) return;
    const r = panel.getBoundingClientRect();
    const sx = e.clientX, sy = e.clientY;
    const startRight = window.innerWidth - r.right;
    const startBottom = window.innerHeight - r.bottom;
    const move = (ev) => {
      offsetRef.current = {
        x: startRight - (ev.clientX - sx),
        y: startBottom - (ev.clientY - sy),
      };
      clampToViewport();
    };
    const up = () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  };

  if (!open) return null;
  return (
    <>
      <style>{__TWEAKS_STYLE}</style>
      <div ref={dragRef} className="twk-panel" data-noncommentable=""
           style={{ right: offsetRef.current.x, bottom: offsetRef.current.y }}>
        <div className="twk-hd" onMouseDown={onDragStart}>
          <b>{title}</b>
          <button className="twk-x" aria-label="Close tweaks"
                  onMouseDown={(e) => e.stopPropagation()}
                  onClick={dismiss}>âœ•</button>
        </div>
        <div className="twk-body">
          {children}
          {hasDeckStage && railEnabled && !noDeckControls && (
            <TweakSection label="Deck">
              <TweakToggle label="Thumbnail rail" value={railVisible} onChange={toggleRail} />
            </TweakSection>
          )}
        </div>
      </div>
    </>
  );
}

// â”€â”€ Layout helpers â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

function TweakSection({ label, children }) {
  return (
    <>
      <div className="twk-sect">{label}</div>
      {children}
    </>
  );
}

function TweakRow({ label, value, children, inline = false }) {
  return (
    <div className={inline ? 'twk-row twk-row-h' : 'twk-row'}>
      <div className="twk-lbl">
        <span>{label}</span>
        {value != null && <span className="twk-val">{value}</span>}
      </div>
      {children}
    </div>
  );
}

// â”€â”€ Controls â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

function TweakSlider({ label, value, min = 0, max = 100, step = 1, unit = '', onChange }) {
  return (
    <TweakRow label={label} value={`${value}${unit}`}>
      <input type="range" className="twk-slider" min={min} max={max} step={step}
             value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </TweakRow>
  );
}

function TweakToggle({ label, value, onChange }) {
  return (
    <div className="twk-row twk-row-h">
      <div className="twk-lbl"><span>{label}</span></div>
      <button type="button" className="twk-toggle" data-on={value ? '1' : '0'}
              role="switch" aria-checked={!!value}
              onClick={() => onChange(!value)}><i /></button>
    </div>
  );
}

function TweakRadio({ label, value, options, onChange }) {
  const trackRef = React.useRef(null);
  const [dragging, setDragging] = React.useState(false);
  // The active value is read by pointer-move handlers attached for the lifetime
  // of a drag â€” ref it so a stale closure doesn't fire onChange for every move.
  const valueRef = React.useRef(value);
  valueRef.current = value;

  // Segments wrap mid-word once per-segment width runs out. The track is
  // ~248px (280 panel âˆ’ 28 body pad âˆ’ 4 seg pad), each button loses 12px
  // to its own padding, and 11.5px system-ui averages ~6.3px/char â€” so 2
  // options fit ~16 chars each, 3 fit ~10. Past that (or >3 options), fall
  // back to a dropdown rather than wrap.
  const labelLen = (o) => String(typeof o === 'object' ? o.label : o).length;
  const maxLen = options.reduce((m, o) => Math.max(m, labelLen(o)), 0);
  const fitsAsSegments = maxLen <= ({ 2: 16, 3: 10 }[options.length] ?? 0);
  if (!fitsAsSegments) {
    // <select> emits strings â€” map back to the original option value so the
    // fallback stays type-preserving (numbers, booleans) like the segment path.
    const resolve = (s) => {
      const m = options.find((o) => String(typeof o === 'object' ? o.value : o) === s);
      return m === undefined ? s : typeof m === 'object' ? m.value : m;
    };
    return <TweakSelect label={label} value={value} options={options}
                        onChange={(s) => onChange(resolve(s))} />;
  }
  const opts = options.map((o) => (typeof o === 'object' ? o : { value: o, label: o }));
  const idx = Math.max(0, opts.findIndex((o) => o.value === value));
  const n = opts.length;

  const segAt = (clientX) => {
    const r = trackRef.current.getBoundingClientRect();
    const inner = r.width - 4;
    const i = Math.floor(((clientX - r.left - 2) / inner) * n);
    return opts[Math.max(0, Math.min(n - 1, i))].value;
  };

  const onPointerDown = (e) => {
    setDragging(true);
    const v0 = segAt(e.clientX);
    if (v0 !== valueRef.current) onChange(v0);
    const move = (ev) => {
      if (!trackRef.current) return;
      const v = segAt(ev.clientX);
      if (v !== valueRef.current) onChange(v);
    };
    const up = () => {
      setDragging(false);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  return (
    <TweakRow label={label}>
      <div ref={trackRef} role="radiogroup" onPointerDown={onPointerDown}
           className={dragging ? 'twk-seg dragging' : 'twk-seg'}>
        <div className="twk-seg-thumb"
             style={{ left: `calc(2px + ${idx} * (100% - 4px) / ${n})`,
                      width: `calc((100% - 4px) / ${n})` }} />
        {opts.map((o) => (
          <button key={o.value} type="button" role="radio" aria-checked={o.value === value}>
            {o.label}
          </button>
        ))}
      </div>
    </TweakRow>
  );
}

function TweakSelect({ label, value, options, onChange }) {
  return (
    <TweakRow label={label}>
      <select className="twk-field" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => {
          const v = typeof o === 'object' ? o.value : o;
          const l = typeof o === 'object' ? o.label : o;
          return <option key={v} value={v}>{l}</option>;
        })}
      </select>
    </TweakRow>
  );
}

function TweakText({ label, value, placeholder, onChange }) {
  return (
    <TweakRow label={label}>
      <input className="twk-field" type="text" value={value} placeholder={placeholder}
             onChange={(e) => onChange(e.target.value)} />
    </TweakRow>
  );
}

function TweakNumber({ label, value, min, max, step = 1, unit = '', onChange }) {
  const clamp = (n) => {
    if (min != null && n < min) return min;
    if (max != null && n > max) return max;
    return n;
  };
  const startRef = React.useRef({ x: 0, val: 0 });
  const onScrubStart = (e) => {
    e.preventDefault();
    startRef.current = { x: e.clientX, val: value };
    const decimals = (String(step).split('.')[1] || '').length;
    const move = (ev) => {
      const dx = ev.clientX - startRef.current.x;
      const raw = startRef.current.val + dx * step;
      const snapped = Math.round(raw / step) * step;
      onChange(clamp(Number(snapped.toFixed(decimals))));
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return (
    <div className="twk-num">
      <span className="twk-num-lbl" onPointerDown={onScrubStart}>{label}</span>
      <input type="number" value={value} min={min} max={max} step={step}
             onChange={(e) => onChange(clamp(Number(e.target.value)))} />
      {unit && <span className="twk-num-unit">{unit}</span>}
    </div>
  );
}

// Relative-luminance contrast pick â€” checkmarks drawn over a swatch need to
// read on both #111 and #fafafa without per-option configuration. Hex input
// only (#rgb / #rrggbb); named or rgb()/hsl() colors fall through to "light".
function __twkIsLight(hex) {
  const h = String(hex).replace('#', '');
  const x = h.length === 3 ? h.replace(/./g, (c) => c + c) : h.padEnd(6, '0');
  const n = parseInt(x.slice(0, 6), 16);
  if (Number.isNaN(n)) return true;
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return r * 299 + g * 587 + b * 114 > 148000;
}

const __TwkCheck = ({ light }) => (
  <svg viewBox="0 0 14 14" aria-hidden="true">
    <path d="M3 7.2 5.8 10 11 4.2" fill="none" strokeWidth="2.2"
          strokeLinecap="round" strokeLinejoin="round"
          stroke={light ? 'rgba(0,0,0,.78)' : '#fff'} />
  </svg>
);

// TweakColor â€” curated color/palette picker. Each option is either a single
// hex string or an array of 1-5 hex strings; the card adapts â€” a lone color
// renders solid, a palette renders colors[0] as the hero (left ~2/3) with the
// rest stacked in a sharp column on the right. onChange emits the
// option in the shape it was passed (string stays string, array stays array).
// Without options it falls back to the native color input for back-compat.
function TweakColor({ label, value, options, onChange }) {
  if (!options || !options.length) {
    return (
      <div className="twk-row twk-row-h">
        <div className="twk-lbl"><span>{label}</span></div>
        <input type="color" className="twk-swatch" value={value}
               onChange={(e) => onChange(e.target.value)} />
      </div>
    );
  }
  // Native <input type=color> emits lowercase hex per the HTML spec, so
  // compare case-insensitively. String() guards JSON.stringify(undefined),
  // which returns the primitive undefined (no .toLowerCase).
  const key = (o) => String(JSON.stringify(o)).toLowerCase();
  const cur = key(value);
  return (
    <TweakRow label={label}>
      <div className="twk-chips" role="radiogroup">
        {options.map((o, i) => {
          const colors = Array.isArray(o) ? o : [o];
          const [hero, ...rest] = colors;
          const sup = rest.slice(0, 4);
          const on = key(o) === cur;
          return (
            <button key={i} type="button" className="twk-chip" role="radio"
                    aria-checked={on} data-on={on ? '1' : '0'}
                    aria-label={colors.join(', ')} title={colors.join(' Â· ')}
                    style={{ background: hero }}
                    onClick={() => onChange(o)}>
              {sup.length > 0 && (
                <span>
                  {sup.map((c, j) => <i key={j} style={{ background: c }} />)}
                </span>
              )}
              {on && <__TwkCheck light={__twkIsLight(hero)} />}
            </button>
          );
        })}
      </div>
    </TweakRow>
  );
}

function TweakButton({ label, onClick, secondary = false }) {
  return (
    <button type="button" className={secondary ? 'twk-btn secondary' : 'twk-btn'}
            onClick={onClick}>{label}</button>
  );
}

Object.assign(window, {
  useTweaks, TweaksPanel, TweakSection, TweakRow,
  TweakSlider, TweakToggle, TweakRadio, TweakSelect,
  TweakText, TweakNumber, TweakColor, TweakButton,
});

/* global React, ReactDOM */
const { useEffect, useState, useRef } = React;

const FAST_ACT_PRODUCTS = [
  { 
    id: 'Ambulance Kit', 
    name: 'Ambulance Kit', 
    images: ['assets/suppliers/fastact_gallery/Ambulance Kit/Ambulance kit.png', 'assets/suppliers/fastact_gallery/Ambulance Kit/Screen Shot 2022-10-05 at 11.32.30 AM.png', 'assets/suppliers/fastact_gallery/Ambulance Kit/Screen Shot 2022-10-05 at 11.36.50 AM.png'], 
    description: 'Comprehensive FAST-ACT ambulance kit designed for first responders. Quickly neutralizes toxic spills and airborne hazards in emergency vehicles.' 
  },
  { 
    id: 'Bulk Pail', 
    name: 'Bulk Pail', 
    images: ['assets/suppliers/fastact_gallery/Bulk Pail/Bringing out Fast-Act.jpeg', 'assets/suppliers/fastact_gallery/Bulk Pail/Bulk Pail.png', 'assets/suppliers/fastact_gallery/Bulk Pail/FD8.JPG', 'assets/suppliers/fastact_gallery/Bulk Pail/HM12.JPG'], 
    description: 'High-capacity FAST-ACT decontamination powder in a durable bulk pail. Ideal for large-scale hazard neutralization and industrial spills.' 
  },
  { 
    id: 'Civilian Humanitarian Kit (CHK)', 
    name: 'Civilian Humanitarian Kit (CHK)', 
    images: ['assets/suppliers/fastact_gallery/Civilian Humanitarian Kit (CHK)/CHK.png'], 
    description: 'A rapid deployment safety kit for civilian and humanitarian missions. Provides immediate protection against chemical threats.' 
  },
  { 
    id: 'Decon Mitt', 
    name: 'Decon Mitt', 
    images: ['assets/suppliers/fastact_gallery/Decon Mitt/Decon Mitt.png', 'assets/suppliers/fastact_gallery/Decon Mitt/Dieter - Decon Mitts.mp4', 'assets/suppliers/fastact_gallery/Decon Mitt/HM9.JPG', 'assets/suppliers/fastact_gallery/Decon Mitt/IMG_6670.HEIC', 'assets/suppliers/fastact_gallery/Decon Mitt/MicrosoftTeams-image (11).png', 'assets/suppliers/fastact_gallery/Decon Mitt/PD15.JPG', 'assets/suppliers/fastact_gallery/Decon Mitt/PD18.JPG', 'assets/suppliers/fastact_gallery/Decon Mitt/PD19.JPG', 'assets/suppliers/fastact_gallery/Decon Mitt/Product+page+layout+FA.1700062313322 (1).docx'], 
    description: 'A specialized, easy-to-use mitt pre-loaded with FAST-ACT powder. Safely wipe away and neutralize liquid and vapor hazards from surfaces.' 
  },
  { 
    id: 'Decon Powder', 
    name: 'Decon Powder', 
    images: ['assets/suppliers/fastact_gallery/Decon Powder/Decon Powder.png'], 
    description: 'Advanced chemical neutralization powder. Fast-acting formula designed for immediate deployment against unknown toxic spills.' 
  },
  { 
    id: 'Decon Wipes', 
    name: 'Decon Wipes', 
    images: ['assets/suppliers/fastact_gallery/Decon Wipes/Decon Wipes 1.png', 'assets/suppliers/fastact_gallery/Decon Wipes/Decon Wipes 2.png', 'assets/suppliers/fastact_gallery/Decon Wipes/Dieter - All Hazard Wipes.mp4', 'assets/suppliers/fastact_gallery/Decon Wipes/FAST-ACT 3-Packet Wipes.png', 'assets/suppliers/fastact_gallery/Decon Wipes/Image-7-1.jpeg', 'assets/suppliers/fastact_gallery/Decon Wipes/MicrosoftTeams-image (39).png', 'assets/suppliers/fastact_gallery/Decon Wipes/MicrosoftTeams-image-32-scaled.jpg', 'assets/suppliers/fastact_gallery/Decon Wipes/MicrosoftTeams-image-45-scaled.jpg'], 
    description: 'Convenient, individually packaged wipes treated with FAST-ACT. Perfect for rapid spot-decontamination of gear and skin-adjacent equipment.' 
  },
  { 
    id: 'Defend Kit', 
    name: 'Defend Kit', 
    images: ['assets/suppliers/fastact_gallery/Defend Kit/defend-kit-Product-Image-2.png'], 
    description: 'An all-in-one personal defense kit. Combines critical FAST-ACT components to ensure safety in hazardous environments.' 
  },
  { 
    id: 'FAST-ACT RDK', 
    name: 'FAST-ACT RDK', 
    images: ['assets/suppliers/fastact_gallery/FAST-ACT RDK/FA RDK .png'], 
    description: 'The ultimate Rapid Deployment Kit. Contains everything needed for immediate, on-the-go hazard containment and neutralization.' 
  },
  { 
    id: 'Individual Decontamination Kit', 
    name: 'Individual Decontamination Kit', 
    images: ['assets/suppliers/fastact_gallery/Individual Decontamination Kit/Individual Decontamination Kit.png', 'assets/suppliers/fastact_gallery/Individual Decontamination Kit/PD17.JPG'], 
    description: 'Compact, personal decontamination kit designed to be carried easily by operators for immediate self-decontamination.' 
  },
  { 
    id: 'Lithium hazard response station', 
    name: 'Lithium hazard response station', 
    images: ['assets/suppliers/fastact_gallery/Lithium hazard response station/EV kit.png', 'assets/suppliers/fastact_gallery/Lithium hazard response station/EV-kit-image-1_Page_1-scaled.jpg', 'assets/suppliers/fastact_gallery/Lithium hazard response station/EV-kit-image-1_Page_2-scaled.jpg', 'assets/suppliers/fastact_gallery/Lithium hazard response station/EV-Kit-images-part-2_Page_2-scaled.jpg', 'assets/suppliers/fastact_gallery/Lithium hazard response station/EV-Kit-images-part-2_Page_3-scaled.jpg'], 
    description: 'A specialized response station tailored for lithium battery fires and hazards, leveraging FAST-ACT technology.' 
  },
  { 
    id: 'Microfiber Towel Pack', 
    name: 'Microfiber Towel Pack', 
    images: ['assets/suppliers/fastact_gallery/Microfiber Towel Pack/Microfiber Towel Pack.png', 'assets/suppliers/fastact_gallery/Microfiber Towel Pack/toweluse.png'], 
    description: 'Highly absorbent microfiber towels designed for efficient hazard cleanup when used alongside FAST-ACT powder.' 
  },
  { 
    id: 'ODK', 
    name: 'ODK', 
    images: ['assets/suppliers/fastact_gallery/ODK/FD14.JPG', 'assets/suppliers/fastact_gallery/ODK/FD32.JPG', 'assets/suppliers/fastact_gallery/ODK/FD33.JPG', 'assets/suppliers/fastact_gallery/ODK/PD11.JPG', 'assets/suppliers/fastact_gallery/ODK/PD3.JPG', 'assets/suppliers/fastact_gallery/ODK/PD5.JPG', 'assets/suppliers/fastact_gallery/ODK/PD9.JPG'], 
    description: 'Operational Decontamination Kit. A versatile, mission-ready solution for neutralizing a wide array of chemical agents.' 
  },
  { 
    id: 'Police Responder Kit', 
    name: 'Police Responder Kit', 
    images: ['assets/suppliers/fastact_gallery/Police Responder Kit/Police Responder Kit.png'], 
    description: 'Tailored specifically for law enforcement. Compact and powerful decontamination tools for first-on-scene officers.' 
  },
  { 
    id: 'Powder Bottle Pack', 
    name: 'Powder Bottle Pack', 
    images: ['assets/suppliers/fastact_gallery/Powder Bottle Pack/Dieter - Powder Bottle Pack.mp4', 'assets/suppliers/fastact_gallery/Powder Bottle Pack/Powder Bottle Pack 1.png', 'assets/suppliers/fastact_gallery/Powder Bottle Pack/Powder Bottle Pack 2.png', 'assets/suppliers/fastact_gallery/Powder Bottle Pack/Powder Bottle.png'], 
    description: 'Portable bottles filled with FAST-ACT powder. Allows for precise application over liquid spills and contaminated surfaces.' 
  },
  { 
    id: 'Pressurized Cylinders (1kg, 2kg, 4kg, 400G)', 
    name: 'Pressurized Cylinders (1kg, 2kg, 4kg, 400G)', 
    images: ['assets/suppliers/fastact_gallery/Pressurized Cylinders (1kg, 2kg, 4kg, 400G)/1KG 2KG 4KG Cylinders.png', 'assets/suppliers/fastact_gallery/Pressurized Cylinders (1kg, 2kg, 4kg, 400G)/1KG Cylinder.png', 'assets/suppliers/fastact_gallery/Pressurized Cylinders (1kg, 2kg, 4kg, 400G)/2KG Cylinder.png', 'assets/suppliers/fastact_gallery/Pressurized Cylinders (1kg, 2kg, 4kg, 400G)/400G Pressurised Cylinder.png', 'assets/suppliers/fastact_gallery/Pressurized Cylinders (1kg, 2kg, 4kg, 400G)/4KG Cylinder.png', 'assets/suppliers/fastact_gallery/Pressurized Cylinders (1kg, 2kg, 4kg, 400G)/Car Decontamination - FA.MOV', 'assets/suppliers/fastact_gallery/Pressurized Cylinders (1kg, 2kg, 4kg, 400G)/Dieter - Pressurized Cylinder.mp4', 'assets/suppliers/fastact_gallery/Pressurized Cylinders (1kg, 2kg, 4kg, 400G)/FD20.JPG', 'assets/suppliers/fastact_gallery/Pressurized Cylinders (1kg, 2kg, 4kg, 400G)/HM2.JPG', 'assets/suppliers/fastact_gallery/Pressurized Cylinders (1kg, 2kg, 4kg, 400G)/IMG_2303.jpg', 'assets/suppliers/fastact_gallery/Pressurized Cylinders (1kg, 2kg, 4kg, 400G)/IMG_6596.HEIC', 'assets/suppliers/fastact_gallery/Pressurized Cylinders (1kg, 2kg, 4kg, 400G)/IMG_6659.HEIC', 'assets/suppliers/fastact_gallery/Pressurized Cylinders (1kg, 2kg, 4kg, 400G)/MicrosoftTeams-image (48).png', 'assets/suppliers/fastact_gallery/Pressurized Cylinders (1kg, 2kg, 4kg, 400G)/Tent Decon - FA- Pressurized Cylinder'], 
    description: 'Pressurized delivery systems for FAST-ACT. Instantly knocks down vapor clouds and neutralizes chemical threats at a distance.' 
  },
  { 
    id: 'Scots Bag II', 
    name: 'Scots Bag II', 
    images: ['assets/suppliers/fastact_gallery/Scots Bag II/Image.jpeg', 'assets/suppliers/fastact_gallery/Scots Bag II/Image[16].jpeg', 'assets/suppliers/fastact_gallery/Scots Bag II/Image[29].jpeg', 'assets/suppliers/fastact_gallery/Scots Bag II/Image[41].jpeg', 'assets/suppliers/fastact_gallery/Scots Bag II/Image[53].jpeg', 'assets/suppliers/fastact_gallery/Scots Bag II/Image[5].jpeg', 'assets/suppliers/fastact_gallery/Scots Bag II/Image[71].jpeg', 'assets/suppliers/fastact_gallery/Scots Bag II/Image[73].jpeg', 'assets/suppliers/fastact_gallery/Scots Bag II/Image[97].jpeg', 'assets/suppliers/fastact_gallery/Scots Bag II/IMG_2060.HEIC', 'assets/suppliers/fastact_gallery/Scots Bag II/Scots Bag II.png'], 
    description: 'A ruggedized deployment bag carrying essential FAST-ACT gear. Designed for durability and quick access during emergencies.' 
  },
  { 
    id: 'SCOTS Kit', 
    name: 'SCOTS Kit', 
    images: ['assets/suppliers/fastact_gallery/SCOTS Kit/MicrosoftTeams-image (13).png', 'assets/suppliers/fastact_gallery/SCOTS Kit/SCOTS Kit.png'], 
    description: 'Standardized Chemical Operational Tactical Solution. A specialized kit for high-risk tactical deployments.' 
  },
  { 
    id: 'Shaker Bottle', 
    name: 'Shaker Bottle', 
    images: ['assets/suppliers/fastact_gallery/Shaker Bottle/FA_FNA_1.jpg', 'assets/suppliers/fastact_gallery/Shaker Bottle/FA_FNA_2.jpg', 'assets/suppliers/fastact_gallery/Shaker Bottle/FD4.JPG', 'assets/suppliers/fastact_gallery/Shaker Bottle/HM12.JPG', 'assets/suppliers/fastact_gallery/Shaker Bottle/HM7.JPG', 'assets/suppliers/fastact_gallery/Shaker Bottle/MicrosoftTeams-image (22).png', 'assets/suppliers/fastact_gallery/Shaker Bottle/Shaker Bottle.png', 'assets/suppliers/fastact_gallery/Shaker Bottle/wall station 1.jpg', 'assets/suppliers/fastact_gallery/Shaker Bottle/wall station 2.jpg', 'assets/suppliers/fastact_gallery/Shaker Bottle/wall station 3.jpg'], 
    description: 'Ergonomic shaker bottle for even distribution of FAST-ACT powder over contaminated areas.' 
  },
  { 
    id: 'Speeds Kit', 
    name: 'Speeds Kit', 
    images: ['assets/suppliers/fastact_gallery/Speeds Kit/1702384391638.jpeg', 'assets/suppliers/fastact_gallery/Speeds Kit/MicrosoftTeams-image (10).png', 'assets/suppliers/fastact_gallery/Speeds Kit/MicrosoftTeams-image (15).png', 'assets/suppliers/fastact_gallery/Speeds Kit/MicrosoftTeams-image (18).png', 'assets/suppliers/fastact_gallery/Speeds Kit/MicrosoftTeams-image (20).png', 'assets/suppliers/fastact_gallery/Speeds Kit/Speeds Kit bags.png', 'assets/suppliers/fastact_gallery/Speeds Kit/Speeds Kit Case.png'], 
    description: 'A lightweight, high-speed response kit. Provides critical decontamination capabilities without weighing down operators.' 
  },
  { 
    id: 'Wipe Bucket', 
    name: 'Wipe Bucket', 
    images: ['assets/suppliers/fastact_gallery/Wipe Bucket/FAST-ACT-Wipe-Bucket-Dispenser.png', 'assets/suppliers/fastact_gallery/Wipe Bucket/FAST-ACT-Wipes-Liquid-Decon.png', 'assets/suppliers/fastact_gallery/Wipe Bucket/oie_jS9XBnMM7ATu.png', 'assets/suppliers/fastact_gallery/Wipe Bucket/Wipe Bucket.png'], 
    description: 'A high-capacity bucket of FAST-ACT wipes. Ensures a steady supply of decontamination wipes for large teams or facilities.' 
  }
];

/* ============================================================ */
/* Icons â€” minimal geometric line icons (24x24 viewbox)         */
/* ============================================================ */

const Icon = ({ children, size = 24, stroke = 1.4, color = "currentColor", style }) =>
<svg viewBox="0 0 24 24" width={size} height={size} fill="none"
stroke={color} strokeWidth={stroke} strokeLinecap="square" strokeLinejoin="miter"
style={style}>
    {children}
  </svg>;


const IconCBRN = (p) =>
<Icon {...p}>
    {/* hex shield with trefoil triangles */}
    <path d="M12 2 L21 7 L21 17 L12 22 L3 17 L3 7 Z" />
    <circle cx="12" cy="12.5" r="1.6" />
    <path d="M12 10.9 V8.2" />
    <path d="M13.4 13.3 L15.7 14.6" />
    <path d="M10.6 13.3 L8.3 14.6" />
  </Icon>;

const IconTactical = (p) =>
<Icon {...p}>
    <path d="M3 6 H21 V18 H3 Z" />
    <path d="M3 10 H21" />
    <path d="M9 6 V18" />
    <path d="M15 6 V18" />
    <circle cx="12" cy="14" r="1.2" />
  </Icon>;

const IconComms = (p) =>
<Icon {...p}>
    <circle cx="12" cy="12" r="2.2" />
    <path d="M6.5 6.5 A8 8 0 0 0 6.5 17.5" />
    <path d="M17.5 6.5 A8 8 0 0 1 17.5 17.5" />
    <path d="M9.5 9.5 A4 4 0 0 0 9.5 14.5" />
    <path d="M14.5 9.5 A4 4 0 0 1 14.5 14.5" />
  </Icon>;

const IconEngineering = (p) =>
<Icon {...p}>
    <path d="M3 20 L9 14 L13 18 L21 10" />
    <path d="M15 10 H21 V16" />
    <path d="M3 4 H21" />
  </Icon>;

const IconSecurity = (p) =>
<Icon {...p}>
    <path d="M12 2 L20 5 V12 C20 17 12 22 12 22 C12 22 4 17 4 12 V5 Z" />
    <path d="M9 12 L11.5 14.5 L16 10" />
  </Icon>;

const IconShelter = (p) =>
<Icon {...p}>
    <path d="M3 19 L12 4 L21 19 Z" />
    <path d="M9 19 V13 H15 V19" />
    <path d="M12 13 V19" />
  </Icon>;

const IconBadge = (p) =>
<Icon {...p}>
    <circle cx="12" cy="9" r="5" />
    <path d="M8.5 13 L7 22 L12 19 L17 22 L15.5 13" />
  </Icon>;

const IconRadio = (p) =>
<Icon {...p}>
    <path d="M4 9 H20 V19 H4 Z" />
    <circle cx="9" cy="14" r="2" />
    <path d="M14 12 H18" />
    <path d="M14 15 H18" />
    <path d="M4 9 L10 4 L14 6" />
  </Icon>;

const IconHelmet = (p) =>
<Icon {...p}>
    <path d="M4 14 C4 9 8 5 12 5 C16 5 20 8 20 13 V16 H4 Z" />
    <path d="M4 16 H20" />
    <path d="M11 5 V8" />
  </Icon>;

const IconTank = (p) =>
<Icon {...p}>
    <path d="M3 16 H21 V19 H3 Z" />
    <path d="M5 13 H17 V16" />
    <path d="M17 11 L21 11 L21 14" />
    <path d="M9 13 V11 H13 V13" />
  </Icon>;

const IconBorder = (p) =>
<Icon {...p}>
    <path d="M3 20 L8 4 L13 20 L18 4 L21 13" />
  </Icon>;

const IconGov = (p) =>
<Icon {...p}>
    <path d="M2 20 H22" />
    <path d="M4 20 V10" />
    <path d="M8 20 V10" />
    <path d="M12 20 V10" />
    <path d="M16 20 V10" />
    <path d="M20 20 V10" />
    <path d="M2 10 H22" />
    <path d="M3 10 L12 4 L21 10" />
  </Icon>;

const IconFire = (p) =>
<Icon {...p}>
    <path d="M12 3 C13 7 17 9 17 14 A5 5 0 0 1 7 14 C7 11 9 10 9 8 C10 9 11 9 12 3 Z" />
  </Icon>;

const IconAlert = (p) =>
<Icon {...p}>
    <path d="M12 3 L22 20 H2 Z" />
    <path d="M12 10 V14" />
    <path d="M12 17 V17.5" />
  </Icon>;


/* Wolfsbane wordmark/mark â€” abstract geometric */
const WBMark = ({ size = 28, color = "var(--accent)" }) =>
<svg viewBox="0 0 32 32" width={size} height={size} fill="none">
    {/* angular W inside hex frame */}
    <path d="M16 2 L29 9 L29 23 L16 30 L3 23 L3 9 Z" stroke={color} strokeWidth="1.4" />
    <path d="M8 11 L11.5 21 L14.5 14 L17.5 21 L21 11" stroke="white" strokeWidth="1.6" strokeLinejoin="miter" strokeLinecap="square" />
    <circle cx="24" cy="8" r="1.4" fill={color} />
  </svg>;


/* ============================================================ */
/* Sections                                                      */
/* ============================================================ */

function Nav({ active, onJump }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);
  const links = [
  ["hero", "HOME"],
  ["suppliers", "SUPPLIERS"],
  ["why", "WHY CHOOSE US"],
  ["footer", "CONTACT"]];

  return (
    <nav className={`top ${scrolled ? "scrolled" : ""}`}>
      <a href="#hero" onClick={(e) => {e.preventDefault();onJump("hero");}}
      className="brand" style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
        <img src="assets/wolfsbane-logo-new.png" alt="WolfSbane â€” Military Equipment"
        style={{ height: 52, width: "auto", display: "block", objectFit: "contain", mixBlendMode: "screen" }} />
      </a>
      <div className="links">
        {links.map(([id, label]) =>
        <a key={id} href={id === "footer" ? "#" : `#${id}`}
        className={active === id ? "active" : ""}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (id === "capabilities") {
            window.location.href = "capabilities.html";
            return;
          }
          if (id === "footer") {
            const el = document.getElementById("footer");
            if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: "smooth" });
            return;
          }
          onJump(id);
        }}>{label}</a>
        )}
      </div>

      {/* Hamburger */}
      <button className="hamburger" aria-label="Menu" onClick={() => setMenuOpen(o => !o)}>
        <span className={`ham-line ${menuOpen ? 'open' : ''}`}></span>
        <span className={`ham-line ${menuOpen ? 'open' : ''}`}></span>
        <span className={`ham-line ${menuOpen ? 'open' : ''}`}></span>
      </button>
      {/* Mobile menu overlay */}
      {menuOpen && (
        <div className="mobile-menu" onClick={() => setMenuOpen(false)}>
          {links.map(([id, label]) =>
          <a key={id} href={id === "footer" ? "#" : `#${id}`}
          className={active === id ? "active" : ""}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setMenuOpen(false);
            if (id === "why-choose") {
              window.location.href = "why-choose-us.html";
              return;
            }
            if (id === "capabilities") {
              window.location.href = "capabilities.html";
              return;
            }
            if (id === "footer") {
              const el = document.getElementById("footer");
              if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: "smooth" });
              return;
            }
            onJump(id);
          }}>{label}</a>
          )}

        </div>
      )}
    </nav>);
}

function TelemetryOverlay() {
  const [nodes, setNodes] = React.useState([
    { id: 1, top: '18%', left: '6%', label: 'RAD_LVL', unit: 'ÂµSv/h', gen: () => (Math.random() * 0.8).toFixed(3), val: '' },
    { id: 2, top: '55%', left: '8%', label: 'CHEM_AIR', unit: 'PPM', gen: () => (Math.random() * 0.05).toFixed(4), val: '' },
    { id: 3, top: '82%', left: '5%', label: 'BIO_SCAN', unit: 'STAT', gen: () => 'CLEAR_' + Math.floor(Math.random() * 99), val: '' },
    { id: 4, top: '22%', right: '7%', label: 'FLTR_INT', unit: '%', gen: () => (98 + Math.random() * 1.5).toFixed(2), val: '' },
    { id: 5, top: '68%', right: '9%', label: 'O2_FLOW', unit: 'L/M', gen: () => (38 + Math.random() * 4).toFixed(1), val: '' },
  ]);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setNodes(prev => prev.map(n => ({
        ...n,
        val: n.gen()
      })));
    }, 70);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="telemetry-overlay" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 3 }}>
      {nodes.map(n => (
        <div key={n.id} style={{ 
          position: 'absolute', 
          top: n.top, 
          left: n.left, 
          right: n.right, 
          fontFamily: "'JetBrains Mono', monospace", 
          fontSize: '9px', 
          color: 'rgba(255, 255, 255, 0.25)',
          letterSpacing: '0.15em',
          display: 'flex',
          gap: '8px'
        }}>
          <span style={{ color: 'var(--accent)', opacity: 0.5 }}>{n.label}</span>
          <span style={{ minWidth: '40px', display: 'inline-block' }}>{n.val}</span>
          <span style={{ opacity: 0.3 }}>{n.unit}</span>
        </div>
      ))}
    </div>
  );
}

const heroCapabilitiesData = [
  { title: "Chemical\nDefense", desc: "Advanced CBRN defense solutions designed to enhance detection, protection, decontamination, and operational readiness." },
  { title: "Tactical\nEquipment", desc: "High-performance tactical equipment that enhances mission effectiveness, operational safety, and mobility for defense and security forces." },
  { title: "Communication\nSystems", desc: "Reliable, secure, efficient, and uninterrupted connectivity for military and security operations in all operational environments." },
  { title: "Field\nEngineering", desc: "Equipment and systems designed for mobility, infrastructure development, force protection, and operational sustainment." },
  { title: "Tents and\nShelters", desc: "Durable and rapidly deployable tents and shelter systems for safe accommodation, command, and medical facilities." },
  { title: "Vehicle\nIntegration", desc: "Professional integration of CBRN detection, monitoring, and protection systems into military vehicles and tactical platforms." },
  { title: "CBRN Live\nAgent Training", desc: "Specialized training programs preparing personnel to operate safely and effectively in realistic hazardous environments." },
  { title: "Laboratory\nEquipment", desc: "Advanced analytical instruments for CBRN, forensic, environmental, and research applications meeting international standards." },
  { title: "Emergency\nResponse", desc: "Specialized equipment enabling emergency teams to respond quickly to hazardous incidents and public safety emergencies." },
  { title: "Specialized\nTech", desc: "Innovative solutions in robotics, unmanned systems, surveillance, and automation enhancing operational effectiveness." }
];

function CBRNIcons() {
  const icons = [
    {
      label: 'CHEMICAL',
      svg: (
        <svg viewBox="0 0 100 100" fill="currentColor" style={{ width: '100%', height: '100%' }}>
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="7" fill="none" />
          <circle cx="50" cy="50" r="9" />
          <path d="M50 41 L 50 26 M42 55 L 32 61 M58 55 L 68 61" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
          <circle cx="50" cy="20" r="9" />
          <circle cx="25" cy="65" r="9" />
          <circle cx="75" cy="65" r="9" />
        </svg>
      )
    },
    {
      label: 'BIOLOGICAL',
      svg: (
        <svg viewBox="0 0 576 512" fill="currentColor" style={{ width: '90%', height: '90%' }}>
          <path d="M287.9 112c18.6 0 36.2 3.8 52.8 9.6 13.3-10.3 23.6-24.3 29.5-40.7-25.2-10.9-53-17-82.2-17-29.1 0-56.9 6-82.1 16.9 5.9 16.4 16.2 30.4 29.5 40.7 16.5-5.7 34-9.5 52.5-9.5zM163.6 438.7c12-11.8 20.4-26.4 24.5-42.4-32.9-26.4-54.8-65.3-58.9-109.6-8.5-2.8-17.2-4.6-26.4-4.6-7.6 0-15.2 1-22.5 3.1 4.1 62.8 35.8 118 83.3 153.5zm224.2-42.6c4.1 16 12.5 30.7 24.5 42.5 47.4-35.5 79.1-90.7 83-153.5-7.2-2-14.7-3-22.2-3-9.2 0-18 1.9-26.6 4.7-4.1 44.2-26 82.9-58.7 109.3zm113.5-205c-17.6-10.4-36.3-16.6-55.3-19.9 6-17.7 10-36.4 10-56.2 0-41-14.5-80.8-41-112.2-2.5-3-6.6-3.7-10-1.8-3.3 1.9-4.8 6-3.6 9.7 4.5 13.8 6.6 26.3 6.6 38.5 0 67.8-53.8 122.9-120 122.9S168 117 168 49.2c0-12.1 2.2-24.7 6.6-38.5 1.2-3.7-.3-7.8-3.6-9.7-3.4-1.9-7.5-1.2-10 1.8C134.6 34.2 120 74 120 115c0 19.8 3.9 38.5 10 56.2-18.9 3.3-37.7 9.5-55.3 19.9-34.6 20.5-61 53.3-74.3 92.4-1.3 3.7.2 7.7 3.5 9.8 3.3 2 7.5 1.3 10-1.6 9.4-10.8 19-19.1 29.2-25.1 57.3-33.9 130.8-13.7 163.9 45 33.1 58.7 13.4 134-43.9 167.9-10.2 6.1-22 10.4-35.8 13.4-3.7.8-6.4 4.2-6.4 8.1.1 4 2.7 7.3 6.5 8 39.7 7.8 80.6.8 115.2-19.7 18-10.6 32.9-24.5 45.3-40.1 12.4 15.6 27.3 29.5 45.3 40.1 34.6 20.5 75.5 27.5 115.2 19.7 3.8-.7 6.4-4 6.5-8 0-3.9-2.6-7.3-6.4-8.1-13.9-2.9-25.6-7.3-35.8-13.4-57.3-33.9-77-109.2-43.9-167.9s106.6-78.9 163.9-45c10.2 6.1 19.8 14.3 29.2 25.1 2.5 2.9 6.7 3.6 10 1.6s4.8-6.1 3.5-9.8c-13.1-39.1-39.5-72-74.1-92.4zm-213.4 129c-26.5 0-48-21.5-48-48s21.5-48 48-48 48 21.5 48 48-21.5 48-48 48z"/>
        </svg>
      )
    },
    {
      label: 'RADIOLOGICAL',
      svg: (
        <svg viewBox="0 0 496 512" fill="currentColor" style={{ width: '85%', height: '85%' }}>
          <path d="M328.2 255.8h151.6c9.1 0 16.8-7.7 16.2-16.8-5.1-75.8-44.4-142.2-102.5-184.2-7.4-5.3-17.9-2.9-22.7 4.8L290.4 188c22.6 14.3 37.8 39.2 37.8 67.8zm-37.8 67.7c-12.3 7.7-26.8 12.4-42.4 12.4-15.6 0-30-4.7-42.4-12.4L125.2 452c-4.8 7.7-2.4 18.1 5.6 22.4C165.7 493.2 205.6 504 248 504s82.3-10.8 117.2-29.6c8-4.3 10.4-14.8 5.6-22.4l-80.4-128.5zM248 303.8c26.5 0 48-21.5 48-48s-21.5-48-48-48-48 21.5-48 48 21.5 48 48 48zm-231.8-48h151.6c0-28.6 15.2-53.5 37.8-67.7L125.2 59.7c-4.8-7.7-15.3-10.2-22.7-4.8C44.4 96.9 5.1 163.3 0 239.1c-.6 9 7.1 16.7 16.2 16.7z"/>
        </svg>
      )
    },
    {
      label: 'NUCLEAR',
      svg: (
        <svg viewBox="0 0 448 512" fill="currentColor" style={{ width: '85%', height: '85%' }}>
          <path d="M223.99908,224a32,32,0,1,0,32.00782,32A32.06431,32.06431,0,0,0,223.99908,224Zm214.172-96c-10.877-19.5-40.50979-50.75-116.27544-41.875C300.39168,34.875,267.63386,0,223.99908,0s-76.39066,34.875-97.89653,86.125C50.3369,77.375,20.706,108.5,9.82907,128-6.54984,157.375-5.17484,201.125,34.958,256-5.17484,310.875-6.54984,354.625,9.82907,384c29.13087,52.375,101.64652,43.625,116.27348,41.875C147.60842,477.125,180.36429,512,223.99908,512s76.3926-34.875,97.89652-86.125c14.62891,1.75,87.14456,10.5,116.27544-41.875C454.55,354.625,453.175,310.875,413.04017,256,453.175,201.125,454.55,157.375,438.171,128ZM63.33886,352c-4-7.25-.125-24.75,15.00391-48.25,6.87695,6.5,14.12891,12.875,21.88087,19.125,1.625,13.75,4,27.125,6.75,40.125C82.34472,363.875,67.09081,358.625,63.33886,352Zm36.88478-162.875c-7.752,6.25-15.00392,12.625-21.88087,19.125-15.12891-23.5-19.00392-41-15.00391-48.25,3.377-6.125,16.37891-11.5,37.88478-11.5,1.75,0,3.875.375,5.75.375C104.09864,162.25,101.84864,175.625,100.22364,189.125ZM223.99908,64c9.50195,0,22.25586,13.5,33.88282,37.25-11.252,3.75-22.50391,8-33.88282,12.875-11.377-4.875-22.62892-9.125-33.88283-12.875C201.74516,77.5,214.49712,64,223.99908,64Zm0,384c-9.502,0-22.25392-13.5-33.88283-37.25,11.25391-3.75,22.50587-8,33.88283-12.875C235.378,402.75,246.62994,407,257.8819,410.75,246.25494,434.5,233.501,448,223.99908,448Zm0-112a80,80,0,1,1,80-80A80.00023,80.00023,0,0,1,223.99908,336ZM384.6593,352c-3.625,6.625-19.00392,11.875-43.63479,11,2.752-13,5.127-26.375,6.752-40.125,7.75195-6.25,15.00391-12.625,21.87891-19.125C384.7843,327.25,388.6593,344.75,384.6593,352ZM369.65538,208.25c-6.875-6.5-14.127-12.875-21.87891-19.125-1.625-13.5-3.875-26.875-6.752-40.25,1.875,0,4.002-.375,5.752-.375,21.50391,0,34.50782,5.375,37.88283,11.5C388.6593,167.25,384.7843,184.75,369.65538,208.25Z"/>
        </svg>
      )
    }
  ];

  return (
    <div style={{ position: 'absolute', left: '50%', bottom: '40px', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '15px', pointerEvents: 'auto', zIndex: 20 }}>
      <div style={{ fontSize: '20px', fontFamily: "'MicrogrammaDBolExt', sans-serif", color: 'rgba(255,255,255,0.9)', letterSpacing: '6px', textShadow: '0 0 15px rgba(255,255,255,0.2)' }}>
        CBRN
      </div>
      <div style={{ display: 'flex', gap: '30px' }}>
        {icons.map((item, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' }}>
            <div style={{
              width: '56px', height: '56px',
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: 'rgba(20, 20, 24, 0.6)',
              border: '1px solid rgba(220,165,110,0.3)',
              color: 'var(--accent)',
              boxShadow: '0 0 15px rgba(220,165,110,0.1) inset, 0 8px 20px rgba(0,0,0,0.4)',
              transition: 'all 0.3s ease',
            }}>
              <div style={{ width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {item.svg}
              </div>
            </div>
            <span style={{ fontSize: '11px', fontFamily: "'JetBrains Mono', monospace", color: 'rgba(255,255,255,0.5)', letterSpacing: '1.5px', textTransform: 'uppercase' }}>
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Hero({ heroVariant }) {
  const [isUnlocked, setIsUnlocked] = React.useState(false);
  const isUnlockedRef = React.useRef(isUnlocked);
  isUnlockedRef.current = isUnlocked;
  const containerRef = React.useRef(null);
  const canvasRef = React.useRef(null);
  const contentRef = React.useRef(null);
  const dimOverlayRef = React.useRef(null);
  const capabilitiesContainerRef = React.useRef(null);
  const imagesRef = React.useRef([]);
  const currentFrameRef = React.useRef(-1);
  const scrollTimeoutRef = React.useRef(null);
  const totalFrames = 1198;

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // 1. Preload images
    const images = [];
    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      // Format number to 4 digits: frame_0001.webp
      const frameStr = String(i).padStart(4, '0');
      img.src = `assets/HighRender-sequence/frame_${frameStr}.webp`;
      img.onload = () => {
        // Draw the first frame immediately when it loads if nothing is drawn
        if (i === 1 && currentFrameRef.current === -1) {
          drawFrame(1);
        }
      };
      images.push(img);
    }
    imagesRef.current = images;

    const drawFrame = (frameFloat) => {
      if (!ctx || !canvas) return;
      
      const frame1Idx = Math.floor(frameFloat);
      let frame2Idx = Math.ceil(frameFloat);
      if (frame2Idx > totalFrames) frame2Idx = totalFrames;
      
      const img1 = imagesRef.current[frame1Idx - 1];
      const img2 = imagesRef.current[frame2Idx - 1];
      
      if (!img1 || !img1.complete || img1.naturalWidth === 0) return;

      const blend = frameFloat - frame1Idx;

      const canvasRatio = canvas.width / canvas.height;
      const imgRatio = img1.naturalWidth / img1.naturalHeight;
      let drawWidth, drawHeight, offsetX, offsetY;

      if (canvasRatio > imgRatio) {
        drawWidth = canvas.width;
        drawHeight = canvas.width / imgRatio;
        offsetX = 0;
        offsetY = (canvas.height - drawHeight) * 0.15; // object-position: 50% 15%
      } else {
        drawWidth = canvas.height * imgRatio;
        drawHeight = canvas.height;
        offsetX = (canvas.width - drawWidth) * 0.5;
        offsetY = 0;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw base frame
      ctx.globalAlpha = 1.0;
      ctx.drawImage(img1, offsetX, offsetY, drawWidth, drawHeight);
      
      // Draw next frame on top with opacity for smooth crossfade
      if (blend > 0.01 && img2 && img2.complete && img2.naturalWidth > 0) {
        ctx.globalAlpha = blend;
        ctx.drawImage(img2, offsetX, offsetY, drawWidth, drawHeight);
      }
      
      ctx.globalAlpha = 1.0;
      currentFrameRef.current = frameFloat;
    };

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      
      if (currentFrameRef.current !== -1) {
        drawFrame(currentFrameRef.current);
      } else {
        drawFrame(1);
      }
    };
    
    window.addEventListener('resize', handleResize);
    handleResize(); // Initial setup

    let targetFrame = 1;
    let smoothedTarget = 1;
    let currentFrameFloat = 1;
    let animationFrameId;

    const renderLoop = () => {
      // Adjusted lerp to 0.15 for a snappier, "60fps" responsive scroll feel
      smoothedTarget += (targetFrame - smoothedTarget) * 0.15;
      currentFrameFloat += (smoothedTarget - currentFrameFloat) * 0.15;
      
      if (Math.abs(currentFrameFloat - currentFrameRef.current) > 0.001) {
        drawFrame(currentFrameFloat);
      }
      animationFrameId = requestAnimationFrame(renderLoop);
    };

    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const scrollY = -rect.top;
      
      const videoPhaseDistance = window.innerHeight * 3; // 300vh for video
      const timelinePhaseDistance = window.innerHeight * 3; // 300vh for timeline
      
      window.isScrollingTimeline = true;
      if (capabilitiesContainerRef.current) {
         capabilitiesContainerRef.current.classList.remove('hide-inactive');
      }
      
      clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = setTimeout(() => {
        window.isScrollingTimeline = false;
        if (capabilitiesContainerRef.current) {
           capabilitiesContainerRef.current.classList.add('hide-inactive');
        }
        
        if (isUnlockedRef.current && scrollY > videoPhaseDistance && scrollY < videoPhaseDistance + timelinePhaseDistance) {
          const extraScroll = scrollY - videoPhaseDistance;
          const timelineProgress = extraScroll / timelinePhaseDistance;
          const totalItems = heroCapabilitiesData.length;
          const currentContinuousIndex = timelineProgress * (totalItems - 1);
          const targetIndex = Math.round(currentContinuousIndex);
          
          if (Math.abs(currentContinuousIndex - targetIndex) > 0.02) {
            const targetScrollY = videoPhaseDistance + (targetIndex / (totalItems - 1)) * timelinePhaseDistance;
            const containerAbsoluteTop = window.scrollY + rect.top;
            window.scrollTo({
              top: containerAbsoluteTop + targetScrollY,
              behavior: 'smooth'
            });
          }
        }
      }, 150);
      
      let progress = scrollY / videoPhaseDistance;
      
      if (progress < 0) progress = 0;
      if (progress > 1) progress = 1;

      if (contentRef.current) {
        if (dimOverlayRef.current) {
          // Fade from 0.75 down to 0 over the first 15% of the scroll
          let targetOpacity = 0.75 - (progress / 0.15) * 0.75;
          if (targetOpacity < 0) targetOpacity = 0;
          dimOverlayRef.current.style.opacity = targetOpacity.toFixed(3);
        }

        if (capabilitiesContainerRef.current) {
          if (isUnlockedRef.current) {
            let capOpacity = progress >= 0.99 ? 1 : 0;
            capabilitiesContainerRef.current.style.opacity = capOpacity;
            capabilitiesContainerRef.current.style.pointerEvents = progress >= 0.99 ? 'auto' : 'none';
            
            const extraScroll = scrollY - videoPhaseDistance;
            let timelineProgress = extraScroll / timelinePhaseDistance;
            if (timelineProgress < 0) timelineProgress = 0;
            if (timelineProgress > 1) timelineProgress = 1;
            
            const totalItems = heroCapabilitiesData.length;
            const currentContinuousIndex = timelineProgress * (totalItems - 1);
            
            for (let i = 0; i < totalItems; i++) {
              const slide = document.getElementById(`cap-slide-${i}`);
              if (slide) {
                const distance = i - currentContinuousIndex;
                
                if (Math.abs(distance) > 3) {
                  slide.style.opacity = 0;
                  slide.style.visibility = 'hidden';
                  continue;
                }
                
                slide.style.visibility = 'visible';
                const yOffset = distance * 160; 
                const scale = Math.max(0.75, 1 - Math.abs(distance) * 0.1);
                // Steeper opacity drop-off: only visible when very close (distance < 0.8)
                const opacity = Math.max(0, 1 - Math.abs(distance) * 1.25);
                const blur = Math.abs(distance) * 2;
                
                let xOffset = 0;
                // Widen the curve tracking to match the long, smooth bell curve in the WebP graphic
                const curveDepth = -65; 
                if (Math.abs(distance) <= 2.2) {
                  xOffset = curveDepth * ((Math.cos((Math.abs(distance) / 2.2) * Math.PI) + 1) / 2);
                }
                
                // The main slide (text) moves ONLY vertically
                slide.style.transform = `translateY(calc(-50% + ${yOffset}px)) scale(${scale})`;
                slide.style.opacity = opacity.toFixed(3);
                slide.style.filter = `blur(${blur.toFixed(1)}px)`;

                const isCenter = Math.abs(distance) < 0.5;
                if (isCenter) {
                  const lockedNum = document.getElementById('locked-cap-num');
                  if (lockedNum) {
                    lockedNum.innerText = (i + 1).toString().padStart(2, '0');
                  }
                  
                  // Trigger a light tick SFX when a new item enters the center
                  if (window.lastActiveItem !== i && progress > 0.1) {
                     window.lastActiveItem = i;
                     
                     if (!window.audioCtx) {
                        const AudioContext = window.AudioContext || window.webkitAudioContext;
                        if (AudioContext) window.audioCtx = new AudioContext();
                     }
                     if (window.audioCtx) {
                        if (window.audioCtx.state === 'suspended') window.audioCtx.resume();
                        const osc = window.audioCtx.createOscillator();
                        const gain = window.audioCtx.createGain();
                        
                        osc.type = 'sine';
                        // Constant, clean frequency for a mature UI sound (no pitch bend/laser effect)
                        osc.frequency.setValueAtTime(1200, window.audioCtx.currentTime);
                        
                        // Extremely brief envelope (15ms) for a subtle tactile click
                        gain.gain.setValueAtTime(0.03, window.audioCtx.currentTime);
                        gain.gain.exponentialRampToValueAtTime(0.001, window.audioCtx.currentTime + 0.015);
                        
                        osc.connect(gain);
                        gain.connect(window.audioCtx.destination);
                        
                        osc.start();
                        osc.stop(window.audioCtx.currentTime + 0.02);
                     }
                  }
                }
                const desc = slide.querySelector('.cap-desc');
                if (desc) {
                   desc.style.opacity = Math.max(0, 1 - Math.abs(distance) * 2).toFixed(3);
                }
                const title = slide.querySelector('h3');
                if (title) {
                  if (isCenter && progress >= 0.99) {
                    slide.classList.add('active-cap');
                    title.classList.add('hyper-text-glow');
                    title.style.color = '#ffffff';
                  } else {
                    slide.classList.remove('active-cap');
                    title.classList.remove('hyper-text-glow');
                    title.style.textShadow = 'none';
                    title.style.color = 'rgba(0,0,0,0.5)';
                  }
                }
              }
            }
          } else {
            capabilitiesContainerRef.current.style.opacity = 0;
            capabilitiesContainerRef.current.style.pointerEvents = 'none';
          }
        }

        let yOffset = 12 + (progress * 15); // Slower global push down
        contentRef.current.style.transform = `translateY(${yOffset}vh)`;

        // Helper: fades from 1 to 0 between a start and end progress
        const getOpacity = (start, end) => {
          if (progress <= start) return 1;
          if (progress >= end) return 0;
          return 1 - ((progress - start) / (end - start));
        };

        // Text disappears all together between 0.15 and 0.49
        // Applying this to the parent container ensures it overrides any lingering GSAP child animations
        contentRef.current.style.opacity = getOpacity(0.15, 0.49);

        // Trigger CSS animation when reaching lock point
        const interactiveGroup = containerRef.current.querySelector('.hero-interactive-group');
        if (interactiveGroup && !interactiveGroup.classList.contains('exiting')) {
          if (progress >= 0.51) {
            interactiveGroup.classList.add('appeared');
          } else {
            interactiveGroup.classList.remove('appeared');
          }
        }
        
        // Reset unlock state if scrolling back to the top
        if (progress < 0.1 && isUnlockedRef.current) {
          setIsUnlocked(false);
        }
      }

      targetFrame = Math.min(
        totalFrames, 
        Math.max(1, Math.floor(progress * totalFrames) + 1)
      );
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    
    // Trigger scroll check on mount and start loop
    handleScroll();
    renderLoop();
    
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  React.useEffect(() => {
    // Force the browser to start at the top of the page on refresh
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);

    if (typeof gsap === "undefined") return;
    const tl = gsap.timeline();
    tl.from(".hero-tag", { y: -20, opacity: 0, duration: 1, ease: "power3.out" }, 0.2);
    tl.from(".hero-h-line1", { scale: 1.2, opacity: 0, filter: "blur(10px)", duration: 1.5, ease: "power4.out" }, 0.4);
    tl.from(".hero-h-line2", { scale: 1.2, opacity: 0, filter: "blur(10px)", duration: 1.5, ease: "power4.out" }, 0.6);
    tl.from(".hero-lede", { y: 20, opacity: 0, duration: 1.2, ease: "power2.out" }, 1.2);
  }, []);

  return (
    <React.Fragment>
      {!isUnlocked && (
        <style>{`
          section:not(#hero), footer {
            display: none !important;
          }
        `}</style>
      )}
      <style>{`
        .hero-interactive-group {
           opacity: 0; 
           pointer-events: none;
        }
        
        .hero-interactive-group.appeared {
           animation: tacticalReveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
           pointer-events: auto;
        }
        
        .hero-interactive-group.exiting {
           animation: tacticalExit 0.3s ease-in-out forwards !important;
           pointer-events: none !important;
        }

        @keyframes tacticalReveal {
           0% { opacity: 0; transform: translate(-50%, -40%) scale(0.85); filter: blur(10px); }
           100% { opacity: 1; transform: translate(-50%, -50%) scale(1); filter: blur(0); }
        }

        @keyframes tacticalExit {
           0% { opacity: 1; transform: translate(-50%, -50%) scale(1); filter: blur(0); }
           100% { opacity: 0; transform: translate(-50%, -50%) scale(0.9); filter: blur(4px); }
        }

        @keyframes trimPath {
          0% { width: 0%; }
          100% { width: 100%; }
        }
        
        .hide-inactive > div > [id^="cap-slide-"]:not(.active-cap) {
           opacity: 0 !important;
           transition: opacity 0.5s ease;
        }
        
        @keyframes imageAppear {
          0% { opacity: 0; filter: blur(4px); transform: scale(0.95); }
          100% { opacity: 1; filter: blur(0); transform: scale(1); }
        }
        
        @keyframes shineSweep {
          0% { left: -150%; }
          100% { left: 150%; }
        }

        .active-cap .cap-line {
           animation: trimPath 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        
        .cap-img-container {
           opacity: 0;
           position: relative;
           overflow: hidden;
           border-radius: 4px;
        }
        
        .cap-img-container::after {
           content: '';
           position: absolute;
           top: 0; left: -150%; width: 50%; height: 100%;
           background: linear-gradient(to right, rgba(255,255,255,0) 0%, rgba(255,255,255,0.4) 50%, rgba(255,255,255,0) 100%);
           transform: skewX(-25deg);
        }

        .active-cap .cap-img-container {
           animation: imageAppear 0.4s ease forwards 0.5s;
        }
        
        .active-cap .cap-img-container::after {
           animation: shineSweep 0.8s ease-in-out forwards 0.7s;
        }

        .btn-explore-wrapper {
          position: relative;
          padding: 1.5px;
          border-radius: 14px;
          background: linear-gradient(135deg, #ff6a00 0%, #0B0B0D 40%, #0B0B0D 60%, #ff9900 100%);
          transition: all 0.3s ease;
        }
        
        .btn-explore-inner {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          background: #0B0B0D;
          padding: 14px 32px;
          border-radius: 12.5px;
          color: #fff;
          font-family: 'Inter', sans-serif;
          font-size: 17px;
          font-weight: 500;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .btn-explore-wrapper:hover {
          transform: scale(1.05);
        }

        .pulse-ring {
           position: absolute;
           top: 50%;
           left: 50%;
           transform: translate(-50%, -50%);
           width: 100%;
           height: 100%;
           border-radius: 16px;
           border: 1px solid rgba(220, 165, 110, 0.4);
           z-index: -1;
           animation: pulseOut 3s infinite cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .pulse-ring:nth-child(2) {
           animation-delay: 1.5s;
           border-color: rgba(180, 130, 80, 0.3);
        }

        @keyframes pulseOut {
           0% { width: 100%; height: 100%; opacity: 1; }
           100% { width: 130%; height: 180%; opacity: 0; }
        }
      `}</style>
      <div ref={containerRef} style={{ height: isUnlocked ? "700vh" : "253vh", position: "relative" }}>
        <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden" }}>
        <section className="hero corners" id="hero" data-screen-label="01 Hero" style={{ height: "100vh" }}>
          <div className="c-tr"></div>
          <div className="c-bl"></div>
          <div className="hero-bg">
            {heroVariant !== "flat" &&
            <canvas
              ref={canvasRef}
              className="hero-video"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 0, margin: "0px 0px -10px" }}
            />
            }
            <div ref={dimOverlayRef} className="hero-bg-overlay" style={{ opacity: 0.75 }}></div>
            
            {/* Left-side dark gradient overlay for HUD readability */}
            <div style={{ 
              position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
              background: 'linear-gradient(to right, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.6) 25%, transparent 60%)' 
            }}></div>
            
            <TelemetryOverlay />
          </div>
          <div className="hud"></div>

          <div ref={contentRef} className="hero-content" style={{ position: "relative", minHeight: "100vh", padding: "0px", margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", justifyContent: "center", width: "100%", transform: "translateY(12vh)" }}>
            <div className="hero-tag" style={{ marginBottom: 12 }}>
              <span className="pill" style={{ color: "rgba(255,255,255,0.85)", borderColor: "rgba(255,255,255,0.2)", background: "transparent" }}><span className="dot" style={{ background: "var(--accent)" }}></span>OPERATIONAL - UAE 24Â°N 54Â°E</span>
            </div>

            <h1 className="hero-h" style={{ fontWeight: "bold", maxWidth: "1100px", fontFamily: "MicrogrammaDBolExt, sans-serif", fontSize: "clamp(28px, 5vw, 58px)", lineHeight: "0.95", letterSpacing: "1px", display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}>
              <span className="hero-h-line1" style={{ display: "block", color: "#ffffff" }}>ALLIED DEFENSE &amp;</span>
              <span className="hero-h-line2" style={{ display: "block", color: "var(--accent-2)", marginTop: "-2px" }}>CBRN EQUIPMENT</span>
            </h1>

            <p className="lede hero-lede" style={{ marginTop: 32, maxWidth: "800px", padding: "0px", lineHeight: "1.6", color: "rgba(255,255,255,0.7)" }}>
              Trusted supplier of tactical, CBRN, communication, and military support
              equipment for defense forces, emergency response units, and security operations across the UAE.
            </p>
            
            <CBRNIcons />
            
          </div>

          <div className={`hero-interactive-group ${isUnlocked ? 'exiting' : ''}`} style={{ display: "flex", flexDirection: "column", alignItems: "center", position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "100%", zIndex: 10 }}>
            <div className="btn-explore-wrapper">
              <div className="pulse-ring"></div>
              <div className="pulse-ring"></div>
              <a 
                href="#capabilities"
                className="btn-explore-inner"
                onClick={(e) => {
                  e.preventDefault();
                  const group = e.currentTarget.closest('.hero-interactive-group');
                  if (group) group.classList.add('exiting');
                  
                  setIsUnlocked(true);
                  setTimeout(() => {
                    if (containerRef.current) {
                      const rect = containerRef.current.getBoundingClientRect();
                      const containerTopAbsolute = window.scrollY + rect.top;
                      const targetScroll = containerTopAbsolute + (window.innerHeight * 3);
                      
                      // Custom easeInOutCirc scroll animation
                      const startScroll = window.scrollY;
                      const distance = targetScroll - startScroll;
                      const duration = 1800;
                      let start = null;
                      
                      const step = (timestamp) => {
                        if (!start) start = timestamp;
                        const time = timestamp - start;
                        let progress = Math.min(time / duration, 1);
                        
                        // easeInOutCirc math formula matching the graph
                        const ease = progress < 0.5
                          ? (1 - Math.sqrt(1 - Math.pow(2 * progress, 2))) / 2
                          : (Math.sqrt(1 - Math.pow(-2 * progress + 2, 2)) + 1) / 2;
                          
                        window.scrollTo(0, startScroll + distance * ease);
                        
                        if (time < duration) {
                          window.requestAnimationFrame(step);
                        }
                      };
                      window.requestAnimationFrame(step);
                    }
                  }, 100);
                }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L13.5 9.5L21 11L13.5 12.5L12 20L10.5 12.5L3 11L10.5 9.5L12 2Z" fill="url(#paint0_linear)" style={{ filter: "drop-shadow(0 0 6px rgba(255,153,0,0.8))" }} />
                  <defs>
                    <linearGradient id="paint0_linear" x1="5" y1="11" x2="19" y2="11" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#ff9900" />
                      <stop offset="1" stopColor="#ff6a00" />
                    </linearGradient>
                  </defs>
                </svg>
                Explore Capabilities
              </a>
            </div>
          </div>

          <div 
            ref={capabilitiesContainerRef}
            style={{ 
              position: 'absolute', top: '50%', left: '8%', transform: 'translateY(-50%)',
              width: '600px', height: '600px', zIndex: 15,
              opacity: 0, pointerEvents: 'none', transition: 'opacity 0.4s ease',
              display: 'flex', flexDirection: 'column', justifyContent: 'center'
            }}
          >
            {/* The fixed glow/accent line on the left like in the video */}
            <div style={{ position: 'absolute', left: '-50px', top: '5%', bottom: '5%', width: '200px', pointerEvents: 'none', display: 'flex', alignItems: 'center' }}>
              <img 
                src="assets/Asset5.webp" 
                alt="Vertical Line HUD Graphic" 
                style={{ 
                  width: '100%', 
                  height: 'auto',
                  objectFit: 'contain',
                  mixBlendMode: 'screen'
                }} 
              />
            </div>

            <div style={{ position: 'relative', width: '100%', height: '100%' }}>
              {/* Static Number locked in the curve */}
              <div style={{
                position: 'absolute', top: '50%', left: '100px', transform: 'translate(-65px, -50%)',
                display: 'flex', alignItems: 'center', gap: '20px', zIndex: 10
              }}>
                <span style={{ width: '15px', height: '2px', background: 'var(--accent)' }}></span>
                <span id="locked-cap-num" className="hyper-number-glow" style={{ 
                  fontFamily: 'MicrogrammaDBolExt, sans-serif', fontSize: '20px', color: 'var(--accent)', 
                  letterSpacing: '3px'
                }}>01</span>
              </div>
              
              {heroCapabilitiesData.map((cap, idx) => (
                <div
                  key={idx}
                  id={`cap-slide-${idx}`}
                  style={{
                    position: 'absolute', top: '50%', left: '100px', transform: 'translateY(-50%)',
                    width: '100%', display: 'flex', alignItems: 'flex-start', gap: '30px',
                    willChange: 'transform, opacity, filter',
                    transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    opacity: 0, visibility: 'hidden'
                  }}
                >
                  {/* Invisible spacer for Number to maintain layout */}
                  <div className="cap-num" style={{ 
                    fontFamily: 'MicrogrammaDBolExt, sans-serif', fontSize: '20px', 
                    letterSpacing: '3px', display: 'flex', alignItems: 'center', gap: '20px',
                    visibility: 'hidden'
                  }}>
                    <span style={{ width: '15px', height: '2px' }}></span>
                    {(idx + 1).toString().padStart(2, '0')}
                  </div>
                  {/* Content */}
                  <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', paddingTop: '1px', flexShrink: 0, maxWidth: '400px' }}>
                      <h3 style={{ fontSize: 'clamp(24px, 2vw, 32px)', color: 'rgba(0,0,0,0.5)', marginBottom: '12px', fontFamily: 'MicrogrammaDBolExt, sans-serif', textTransform: 'uppercase', letterSpacing: '2px', transition: 'color 0.3s ease, text-shadow 0.3s ease', whiteSpace: 'pre-line' }}>
                        {cap.title}
                      </h3>
                      <p className="cap-desc" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '15px', lineHeight: '1.7', fontWeight: 300, margin: 0, paddingRight: '20px', willChange: 'opacity' }}>
                        {cap.desc}
                      </p>
                    </div>
                    
                    {/* Animated Trim-Path Line */}
                    <div className="cap-line-container" style={{ flex: 1, margin: '0 30px', height: '1px', background: 'rgba(255,255,255,0.05)', position: 'relative', overflow: 'hidden' }}>
                       <div className="cap-line" style={{ position: 'absolute', left: 0, top: 0, height: '100%', background: 'linear-gradient(90deg, rgba(220,165,110,0.2) 0%, var(--accent) 100%)', width: 0, boxShadow: '0 0 10px var(--accent)' }}></div>
                    </div>
                    
                    {/* Shining Image */}
                    <div className="cap-img-container" style={{ flexShrink: 0, width: '180px', height: '100px', border: '1px solid rgba(220,165,110,0.5)', boxShadow: '0 0 15px rgba(220,165,110,0.2)' }}>
                       <img src={`assets/cap-${idx + 1}.png`} alt={cap.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Locked ISO Certificates (Stays static under the active text while scrolling) */}
              <div style={{
                position: 'absolute',
                bottom: '20px',
                left: '50px',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                padding: '12px 20px',
                background: 'linear-gradient(90deg, rgba(20, 20, 24, 0.8) 0%, rgba(10, 10, 12, 0.4) 100%)',
                backdropFilter: 'blur(8px)',
                borderRadius: '4px',
                borderLeft: '2px solid var(--accent)',
                borderTop: '1px solid rgba(255,255,255,0.05)',
                borderRight: '1px solid rgba(255,255,255,0.05)',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                zIndex: 20
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', paddingRight: '5px' }}>
                  <span style={{ color: 'var(--accent)', fontSize: '10px', fontFamily: "'MicrogrammaDBolExt', sans-serif", letterSpacing: '2px' }}>CERTIFIED</span>
                  <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '9px', fontFamily: "'JetBrains Mono', monospace", letterSpacing: '1px' }}>ISO STANDARDS</span>
                </div>
                <div style={{ width: '1px', height: '35px', background: 'rgba(255,255,255,0.1)' }}></div>
                <div style={{ display: 'flex', gap: '15px' }}>
                  <img src="assets/iso-1.png" alt="ISO 1" style={{ height: '38px', objectFit: 'contain', filter: 'drop-shadow(0 0 4px rgba(255,255,255,0.2))' }} />
                  <img src="assets/iso-2.png" alt="ISO 2" style={{ height: '38px', objectFit: 'contain', filter: 'drop-shadow(0 0 4px rgba(255,255,255,0.2))' }} />
                </div>
              </div>
            </div>
          </div>


          <span className="scroll-line"></span>
        </section>
      </div>
    </div>
    </React.Fragment>
  );
}

function Trust() {
  return (
    <section id="trust" className="theme-light" data-screen-label="02 Trust" style={{ padding: '120px 20px' }}>
      <div className="wrap">
        <Counters />
      </div>
    </section>);

}

function Counters() {
  const items = [
  { n: "50", unit: "+", label: "Defense Categories Supplied" },
  { n: "UAE", label: "Based Operations & Logistics" },
  { n: "24/7", label: "Tactical & CBRN Specialist Support" },
  { n: "GÂ·STD", label: "Trusted Government Supply Network" }];

  // Initialize with final values so we always read correctly. Animate only the numeric ones.
  const [vals, setVals] = useState(items.map((it) => {
    const target = parseInt(it.n, 10);
    return Number.isFinite(target) && String(target) === it.n ? 0 : it.n;
  }));
  const ref = useRef(null);
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) return;
    const animate = () => {
      if (fired.current) return;
      fired.current = true;
      let frame = 0;
      const totalFrames = 36;
      const tick = () => {
        frame++;
        const progress = Math.min(1, frame / totalFrames);
        setVals(items.map((it) => {
          const target = parseInt(it.n, 10);
          if (Number.isFinite(target) && String(target) === it.n) {
            return Math.round(progress * target);
          }
          return it.n;
        }));
        if (frame < totalFrames) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          animate();
          obs.disconnect();
        }
      });
    }, { threshold: 0.2 });

    if (ref.current) {
      obs.observe(ref.current);
      // Fallback: if already on screen, fire immediately
      const rect = ref.current.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) animate();
    }
    // Hard safety: ensure final values render after 2s no matter what
    const t = setTimeout(() => {
      if (!fired.current) {
        setVals(items.map((it) => it.n));
        fired.current = true;
      }
    }, 2000);
    return () => {obs.disconnect();clearTimeout(t);};
  }, []);

  return (
    <div className="counter-row" ref={ref}>
      {items.map((it, i) =>
      <div key={i} className="counter" style={{ padding: "31px 28px 36px", borderWidth: "0px 1px 0px 0px" }}>
          <div className="n">
            {vals[i]}{it.unit && <span className="unit">{it.unit}</span>}
          </div>
          <div className="l">{it.label}</div>
        </div>
      )}
    </div>);

}

// Sound synthesis helper for the scroll snap effect
const playSynthLockSound = (freq) => {
  if (typeof window === 'undefined' || !window.AudioContext) return;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!window.audioCtx) window.audioCtx = new AudioContext();
    const ctx = window.audioCtx;
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'square';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq / 2, ctx.currentTime + 0.1);
    
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  } catch (err) {}
};

function Capabilities() {
  const caps = [
    { tag: "01", title: "FIELD ENGINEERING", desc: "Equipment and systems designed for mobility, infrastructure development, force protection, and operational sustainment." },
    { tag: "02", title: "INTELLIGENCE TECH", desc: "Collection and analysis of foreign science, technology, and advanced weapon systems." },
    { tag: "03", title: "DEFENSE & SECURITY", desc: "Advanced strategic expertise and technology masterfully designed from the ocean depths to outer space." },
    { tag: "04", title: "COMMUNICATION SYSTEMS", desc: "Encrypted network devices and radio technology designed for real-time tactical operations." },
    { tag: "05", title: "TENTS AND SHELTERS", desc: "Rapid deployable infrastructure for forward operating bases and field operations." },
    { tag: "06", title: "CBRN EQUIPMENT", desc: "Protective measures and specialized equipment against chemical, biological, radiological, and nuclear hazards." }
  ];

  const [activeIndex, setActiveIndex] = React.useState(0);
  const scrollRef = React.useRef(null);
  const observerRef = React.useRef(null);

  React.useEffect(() => {
    if (!scrollRef.current) return;
    
    const container = scrollRef.current;
    const items = container.querySelectorAll('.cap-snap-item');
    
    // Intersection observer to track the active snapped item
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const newIdx = parseInt(entry.target.getAttribute('data-idx'), 10);
          setActiveIndex((prevIdx) => {
            if (prevIdx !== newIdx) {
              playSynthLockSound(800 + (newIdx * 150)); // lock sound
            }
            return newIdx;
          });
        }
      });
    }, {
      root: container,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0
    });
    
    items.forEach(item => observerRef.current.observe(item));
    
    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, []);

  const m = window.Motion ? window.Motion.motion : new Proxy({}, { get: (_, prop) => (props) => { const { initial, animate, transition, ...rest } = props; return React.createElement(prop, rest); } });

  return (
    <section id="capabilities" style={{
      background: 'radial-gradient(ellipse at 80% 50%, rgba(179,146,85,0.15) 0%, transparent 60%), #0B0B0D',
      position: 'relative',
      height: '100vh',
      minHeight: '800px',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      fontFamily: "\'Inter\', sans-serif"
    }}>
      <style dangerouslySetInnerHTML={{__html: `
        .cap-scroll-container {
          height: 100vh;
          overflow-y: auto;
          scroll-snap-type: y mandatory;
          -ms-overflow-style: none;
          scrollbar-width: none;
          padding: 40vh 0;
          box-sizing: border-box;
          scroll-behavior: smooth;
        }
        .cap-scroll-container::-webkit-scrollbar {
          display: none;
        }
        .cap-snap-item {
          scroll-snap-align: center;
          height: auto;
          min-height: 150px;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          padding: 20px 0;
        }
      `}} />

      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        paddingLeft: '5%',
        paddingRight: '5%',
        position: 'relative'
      }}>
        
        {/* Left HUD Line & Number */}
        <div style={{
          flex: '0 0 200px',
          height: '400px',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          paddingRight: '30px'
        }}>
          {/* SVG Glow Curve */}
          <div style={{ position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)', height: '100%' }}>
            <svg width="40" height="400" viewBox="0 0 40 400" fill="none" style={{ filter: 'drop-shadow(0 0 8px rgba(179,146,85,0.8))' }}>
              <path d="M 38 0 Q 38 150 38 180 Q 38 200 5 200 Q 38 200 38 220 Q 38 250 38 400" stroke="rgba(179,146,85,1)" strokeWidth="1.5" fill="none" />
              <path d="M 5 200 L 15 195 L 15 205 Z" fill="rgba(179,146,85,1)" />
            </svg>
          </div>
          
          <div style={{
            fontFamily: "\'MicrogrammaDBolExt\', \'Bebas Neue\', monospace",
            color: 'rgba(179,146,85,1)',
            fontSize: '1.2rem',
            letterSpacing: '0.1em',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <span style={{ display: 'inline-block', width: '12px', height: '2px', background: 'rgba(179,146,85,1)' }}></span>
            {caps[activeIndex].tag}
          </div>
          <div style={{
            position: 'absolute',
            bottom: '20px',
            right: '40px',
            fontFamily: "\'JetBrains Mono\', monospace",
            color: 'rgba(255,255,255,0.3)',
            fontSize: '9px',
            letterSpacing: '0.1em'
          }}>
            CHEM_AIR 0.0333 PPM
          </div>
        </div>

        {/* Right Scroll List */}
        <div className="cap-scroll-container" ref={scrollRef} style={{ flex: '1', marginLeft: '40px' }}>
          {caps.map((c, i) => {
            const isActive = i === activeIndex;
            return (
              <div key={i} className="cap-snap-item" data-idx={i}>
                <m.div 
                  initial={false}
                  animate={{ 
                    opacity: isActive ? 1 : 0.15, 
                    scale: isActive ? 1 : 0.85,
                    filter: isActive ? 'blur(0px)' : 'blur(4px)',
                    x: isActive ? 0 : -20
                  }}
                  transition={{ ease: "easeInOut", duration: 0.4 }}
                  style={{
                    transformOrigin: 'left center',
                    willChange: 'opacity, transform, filter'
                  }}
                >
                  <h2 style={{
                    fontFamily: "\'MicrogrammaDBolExt\', \'Bebas Neue\', sans-serif",
                    fontSize: '3.5rem',
                    lineHeight: '1.1',
                    margin: 0,
                    textTransform: 'uppercase',
                    color: isActive ? '#FFFFFF' : '#a0a0a0',
                    textShadow: isActive ? '0 0 20px rgba(255,255,255,0.5)' : 'none'
                  }}>
                    {c.title}
                  </h2>
                  <m.div
                    initial={false}
                    animate={{ 
                      height: isActive ? 'auto' : 0, 
                      opacity: isActive ? 0.7 : 0,
                      marginTop: isActive ? '16px' : '0px'
                    }}
                    transition={{ ease: "easeInOut", duration: 0.4 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <p style={{
                      margin: 0,
                      fontSize: '1rem',
                      lineHeight: '1.5',
                      color: 'rgba(255,255,255,0.7)',
                      maxWidth: '600px'
                    }}>
                      {c.desc}
                    </p>
                  </m.div>
                </m.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================================================ */
/* Product catalog (module-scope so detail page can read it)    */
/* ============================================================ */

const PRODUCT_CATEGORIES = [
{
  name: "Uniforms & Accessories",
  short: "Uniforms",
  blurb: "Combat-rated apparel, sleeping systems, holsters and load-bearing accessories built for desert operations.",
  items: [
  { name: "Operator Polo Shirt", code: "WB-UN-411", img: "assets/products/uniforms-1.jpg", featured: true,
    desc: "Moisture-wicking operator polo built for sustained desert deployments. Reinforced shoulder seams and concealed mic-channel routing for use with shoulder-mounted comms.",
    specs: [["Fabric", "65/35 Polyester-Cotton"], ["Weight", "180 g/mÂ²"], ["Sizes", "S â€” 3XL"], ["Color", "Coyote / Black / Navy"], ["Origin", "EU-Manufactured"]] },
  { name: "Field Sleeping System", code: "WB-UN-412", img: "assets/products/uniforms-2.jpg",
    desc: "Multi-layer modular sleeping system rated for âˆ’20 Â°C to +15 Â°C. Includes outer bivy, mid-weight bag and inner liner â€” packable to 6L.",
    specs: [["Rating", "âˆ’20 Â°C â€” +15 Â°C"], ["Pack Vol.", "6 L"], ["Weight", "2.4 kg"], ["Sizes", "Regular / Long"], ["Color", "MultiCam / Coyote"]] },
  { name: "Tactical Fleece Jacket", code: "WB-UN-413", img: "assets/products/uniforms-3.jpg",
    desc: "Mid-layer tactical fleece with bonded windproof panel and pile-loop placement for unit/rank insignia.",
    specs: [["Fabric", "300 g/mÂ² Polartec"], ["Weight", "640 g"], ["Sizes", "S â€” 3XL"], ["Color", "Black / Coyote / Olive"]] },
  { name: "Duty Belt Accessory Kit", code: "WB-UN-414", img: "assets/products/uniforms-4.jpg",
    desc: "Complete duty-belt kit including utility pouches, baton holder, radio carrier, glove pouch and double-magazine pouch.",
    specs: [["Material", "Cordura 1000D"], ["Belt Width", "50 mm"], ["Items", "9 components"], ["Color", "Black / Coyote"]] },
  { name: "Two-Point Sling System", code: "WB-UN-415", img: "assets/products/uniforms-5.jpg",
    desc: "Quick-adjust two-point weapon sling with cam-buckle for one-handed length adjustment.",
    specs: [["Webbing", "25 mm milspec"], ["Hardware", "ITW Nexus"], ["Length", "Adj. 90â€”140 cm"], ["Color", "Black / Coyote"]] }]

},
{
  name: "Tacticals",
  short: "Tacticals",
  blurb: "Mission-ready combat gear â€” plate carriers, holsters, packs, magazine systems and operator-grade kit.",
  items: [
  { name: "Plate Carrier / Mk-IV", code: "WB-TC-201", img: "assets/products/tactical-1.jpg", featured: true,
    desc: "Low-profile plate carrier accepting NIJ Level IV plates. Quick-release cummerbund, drag handle, and modular MOLLE field across the front and back panels.",
    specs: [["Plate Type", "10Ã—12 SAPI / Shooters"], ["Carrier Weight", "1.2 kg"], ["Sizes", "M / L / XL"], ["MOLLE", "PALS Front + Back"], ["Color", "MultiCam / Black"]] },
  { name: "Modular Assault Pack", code: "WB-TC-202", img: "assets/products/tactical-2.jpg",
    desc: "35L three-day assault pack with hydration compatibility and removable hip belt.",
    specs: [["Capacity", "35 L"], ["Hydration", "3 L compatible"], ["Frame", "Internal stay"], ["Color", "MultiCam / Coyote"]] },
  { name: "Concealed Pistol Holster", code: "WB-TC-203", img: "assets/products/tactical-3.jpg",
    desc: "Adjustable retention holster with belt clip and paddle attachment options.",
    specs: [["Retention", "Adjustable Level II"], ["Material", "Kydex 0.080\""], ["Fit", "Glock / SIG / CZ"], ["Color", "Black"]] },
  { name: "Double Magazine Pouch", code: "WB-TC-204", img: "assets/products/tactical-4.jpg",
    desc: "Open-top double magazine pouch with adjustable bungee retention for fast reloads.",
    specs: [["Capacity", "2 Ã— M4/M16 mags"], ["Retention", "Bungee / Hook"], ["MOLLE", "Yes"], ["Color", "MultiCam / Black"]] },
  { name: "Tactical Web Belt", code: "WB-TC-205", img: "assets/products/tactical-7.jpg",
    desc: "Rigid two-piece web belt with quick-release Cobra-style buckle.",
    specs: [["Buckle", "Cobra-Type Quick-Release"], ["Width", "50 mm"], ["Sizes", "S â€” 3XL"], ["Color", "Black / Coyote"]] }]

},
{
  name: "Communications",
  short: "Comms",
  blurb: "Encrypted radio modules, headsets and field base stations for real-time operational coordination.",
  items: [
  { name: "Field Comms Kit / R-9", code: "WB-CM-301", img: "assets/products/comms-1.jpg", featured: true,
    desc: "Complete field communications kit with encrypted handheld transceiver, headset, push-to-talk module and antenna mast.",
    specs: [["Band", "VHF/UHF Dual"], ["Encryption", "AES-256"], ["Range", "8 km LOS"], ["Battery", "12 h continuous"], ["Items", "5 components"]] },
  { name: "Headset & Boom Mic", code: "WB-CM-302", img: "assets/products/comms-2.jpg",
    desc: "Single-ear tactical headset with boom microphone and inline push-to-talk.",
    specs: [["Mic", "Noise-cancelling boom"], ["Imp.", "32 Î©"], ["Connector", "U-174 / U-329"], ["Color", "Black"]] },
  { name: "Radio Adapter Module", code: "WB-CM-303", img: "assets/products/comms-3.jpg",
    desc: "Inline adapter for connecting tactical headsets to civilian and military radios.",
    specs: [["Compat.", "Motorola / Kenwood / Hytera"], ["Conn.", "U-174 input"], ["Color", "Black"]] },
  { name: "Tactical Speaker Mic", code: "WB-CM-304", img: "assets/products/comms-4.jpg",
    desc: "Lapel speaker microphone with reinforced cable and weather-sealed PTT.",
    specs: [["IP", "IP54"], ["Cable", "Coiled, reinforced"], ["Color", "Black"]] }]

},
{
  name: "Tents & Shelters",
  short: "Shelters",
  blurb: "Rapid-deploy command shelters, squad tents and modular field hospitals for operational environments.",
  items: [
  { name: "ISO-Frame Command Container", code: "WB-SH-401", img: "assets/products/shelters-1.jpg", featured: true,
    desc: "ISO-standard 20-foot command container, climate-controlled, with integrated power distribution, lighting and communications fit-out.",
    specs: [["Size", "20' ISO"], ["Setup", "Forklift / Crane"], ["Power", "Integrated 3 kW"], ["Climate", "âˆ’10 Â°C â€” +50 Â°C"], ["Lead Time", "8 â€” 12 wks"]] },
  { name: "Squad Deployment Tent", code: "WB-SH-402", img: "assets/products/shelters-2.jpg",
    desc: "12-person squad tent with integrated stove-jack and zipped vestibule.",
    specs: [["Capacity", "12 personnel"], ["Setup", "4 personnel Â· 15 min"], ["Pack Wt.", "38 kg"], ["Color", "Tan / Olive"]] },
  { name: "Modular Field Hospital", code: "WB-SH-403", img: "assets/products/shelters-3.jpg",
    desc: "Modular field hospital shelter system with surgical, triage and ward modules linked by inflatable corridors.",
    specs: [["Beds", "8 â€” 32 (modular)"], ["Setup", "60 â€” 120 min"], ["Modules", "Surgical / Triage / Ward"], ["Lead Time", "6 â€” 8 wks"]] },
  { name: "Operating Base Camp Kit", code: "WB-SH-404", img: "assets/products/shelters-4.jpg",
    desc: "Complete forward-operating base camp kit including squad tents, water purification, generators and field kitchen.",
    specs: [["Personnel", "30 â€” 50"], ["Setup", "4 â€” 6 hours"], ["Includes", "Tents Â· Power Â· Water Â· Kitchen"], ["Lead Time", "4 â€” 6 wks"]] }]

},
{
  name: "CBRN Equipment",
  short: "CBRN",
  blurb: "Chemical, biological, radiological and nuclear protective systems â€” respirators, gloves, detection and decon.",
  items: [
  { name: "Full-Face Respirator Series", code: "WB-CB-501", img: "assets/products/cbrn-7.jpg", featured: true,
    desc: "NATO STANAG 4631 full-face respirator with 40mm threaded filter port. Compatible with helmets, optics and binocular sights.",
    specs: [["Std", "STANAG 4631"], ["Filter", "40 mm NATO thread"], ["Sizes", "S / M / L"], ["Visor", "Polycarbonate, anti-fog"], ["Service Life", "20 yrs storage"]] },
  { name: "Pressure-Demand Mask", code: "WB-CB-502", img: "assets/products/cbrn-8.jpg",
    desc: "Pressure-demand respirator for use with breathing apparatus or external air supply.",
    specs: [["Mode", "Pressure-Demand"], ["Connection", "EN 148-3 / DIN 477"], ["Sizes", "S / M / L"]] },
  { name: "CBRN Glove System", code: "WB-CB-503", img: "assets/products/cbrn-1.jpg",
    desc: "Three-layer CBRN glove system â€” butyl outer, cotton liner, and inner moisture-management.",
    specs: [["Material", "Butyl + Cotton"], ["Std", "EN 14605"], ["Sizes", "S â€” XL"]] },
  { name: "Mobile Decon Shelter", code: "WB-CB-504", img: "assets/products/cbrn-5.jpg",
    desc: "Mobile decontamination shelter with multi-stage shower, contaminated runoff collection and warm-air drying.",
    specs: [["Capacity", "60 personnel/hr"], ["Setup", "20 min"], ["Stages", "4 (Pre/Wash/Rinse/Dry)"], ["Lead Time", "6 wks"]] },
  { name: "Chemical Detection Unit", code: "WB-CB-506", img: "assets/products/cbrn-2.jpg",
    desc: "Handheld chemical detection unit covering G/V-series nerve agents, blister agents and toxic industrial chemicals.",
    specs: [["Agents", "G/V/H/L Â· TICs"], ["Sample Time", "< 60 s"], ["Battery", "8 hrs continuous"]] }]

},
{
  name: "Anti-Riot Equipment",
  short: "Anti-Riot",
  blurb: "Crowd-control kits, riot helmets, body armor, batons and ballistic shields for civil-defense operations.",
  items: [
  { name: "Full Anti-Riot Suit", code: "WB-AR-601", img: "assets/products/riot-3.jpg", featured: true,
    desc: "Complete head-to-toe anti-riot suit with helmet, neck guard, chest and back protection, arm and leg armor.",
    specs: [["Std", "EN 1621 Level 2"], ["Sizes", "S â€” XL"], ["Weight", "8.4 kg complete"], ["Items", "9 components"]] },
  { name: "Riot Helmet & Baton Set", code: "WB-AR-602", img: "assets/products/riot-2.jpg",
    desc: "Riot helmet with anti-fog visor, neck guard and expandable baton.",
    specs: [["Helmet", "EN 397 + neck guard"], ["Visor", "Polycarbonate anti-fog"], ["Baton", "Expandable, 21\""]] },
  { name: "Ballistic Shield & Baton", code: "WB-AR-603", img: "assets/products/riot-1.jpg",
    desc: "Ballistic riot shield (NIJ IIIA) with viewport and integrated handle/forearm strap.",
    specs: [["Std", "NIJ IIIA"], ["Size", "60 Ã— 100 cm"], ["Weight", "5.8 kg"], ["Viewport", "Yes"]] },
  { name: "Body Armor Kit", code: "WB-AR-604", img: "assets/products/riot-4.jpg",
    desc: "Soft body armor with chest, back, neck and groin protection plates.",
    specs: [["Std", "NIJ IIIA"], ["Sizes", "M / L / XL"], ["Color", "Black"]] }]

}];


const PRODUCT_BY_CODE = Object.fromEntries(
  PRODUCT_CATEGORIES.flatMap((cat) =>
  cat.items.map((it) => [it.code, { ...it, category: cat }])
  )
);



function Industries() {
  const sectors = [
  { id: "S-01", name: "Defense Forces", Icon: IconBadge },
  { id: "S-02", name: "Civil Defense", Icon: IconFire },
  { id: "S-03", name: "Emergency Response", Icon: IconAlert },
  { id: "S-04", name: "Police Departments", Icon: IconSecurity },
  { id: "S-05", name: "Border Security", Icon: IconBorder },
  { id: "S-06", name: "CBRN Units", Icon: IconCBRN },
  { id: "S-07", name: "Engineering Corps", Icon: IconEngineering },
  { id: "S-08", name: "Government Agencies", Icon: IconGov }];

  return (
    <section id="industries" className="theme-light" data-screen-label="05 Industries">
      <div className="wrap">
        <div className="sec-header">
          <div>
            <div className="sec-tag">05 Â· Who We Serve</div>
            <h2 className="sec-h">Who We Serve</h2>
          </div>
        </div>

        <div className="industries">
          {sectors.map((s) =>
          <div className="industry" key={s.id}>
              <div className="ind-icon"><s.Icon size={32} stroke={1.3} /></div>
              <div className="ind-name">{s.name}</div>
              <div className="ind-id">{s.id} Â· Active Account</div>
            </div>
          )}
        </div>
      </div>
    </section>);

}

function About() {
  const [lang, setLang] = useState("ar");
  const [visible, setVisible] = useState(true);

  const enText = "We are a United Arab Emirates-based trading company specializing in the supply of advanced defense, security, and CBRN solutions. Through strategic partnerships with leading international manufacturers and technology providers, we serve as their trusted representative in the UAE, delivering world-class products and services to government and defense organizations. Our expertise extends across a wide range of sectors, supporting the operational requirements of the UAE Armed Forces, Navy, specialized CBRN and chemical defense units, Presidential Guard, Police, National Guard, Civil Defense, and other government entities responsible for national security, public safety, emergency response, and critical infrastructure protection. As the local bridge between global innovation and regional requirements, we provide comprehensive support throughout the procurement process from product representation and technical consultation to coordination, implementation, and after-sales assistance. Our commitment to excellence, integrity, and long-term partnerships enables us to deliver reliable solutions that strengthen preparedness, resilience, and mission success.";

  const arText = "Ù†Ø­Ù† Ø´Ø±ÙƒØ© ØªØ¬Ø§Ø±ÙŠØ© Ù…Ù‚Ø±Ù‡Ø§ ÙÙŠ Ø§Ù„Ø¥Ù…Ø§Ø±Ø§Øª Ø§Ù„Ø¹Ø±Ø¨ÙŠØ© Ø§Ù„Ù…ØªØ­Ø¯Ø© Ù…ØªØ®ØµØµØ© ÙÙŠ ØªÙˆÙÙŠØ± Ø­Ù„ÙˆÙ„ Ø§Ù„Ø¯ÙØ§Ø¹ ÙˆØ§Ù„Ø£Ù…Ù† ÙˆØ§Ù„Ø£Ø³Ù„Ø­Ø© Ø§Ù„ÙƒÙŠÙ…Ø§ÙˆÙŠØ© ÙˆØ§Ù„Ø¨ÙŠÙˆÙ„ÙˆØ¬ÙŠØ© ÙˆØ§Ù„Ø¥Ø´Ø¹Ø§Ø¹ÙŠØ© ÙˆØ§Ù„Ù†ÙˆÙˆÙŠØ© Ø§Ù„Ù…ØªÙ‚Ø¯Ù…Ø©. Ù…Ù† Ø®Ù„Ø§Ù„ Ø§Ù„Ø´Ø±Ø§ÙƒØ§Øª Ø§Ù„Ø§Ø³ØªØ±Ø§ØªÙŠØ¬ÙŠØ© Ù…Ø¹ Ø§Ù„Ø´Ø±ÙƒØ§Øª Ø§Ù„Ù…ØµÙ†Ø¹Ø© ÙˆØ§Ù„Ù…Ø²ÙˆØ¯ÙŠÙ† Ø§Ù„Ø±Ø§Ø¦Ø¯ÙŠÙ† Ø¹Ø§Ù„Ù…ÙŠØ§Ù‹ØŒ Ù†Ø®Ø¯Ù… ÙƒÙ…Ù…Ø«Ù„Ù‡Ù… Ø§Ù„Ù…ÙˆØ«ÙˆÙ‚ Ø¨Ù‡ ÙÙŠ Ø§Ù„Ø¥Ù…Ø§Ø±Ø§ØªØŒ ÙˆÙ†Ù‚Ø¯Ù… Ù…Ù†ØªØ¬Ø§Øª ÙˆØ®Ø¯Ù…Ø§Øª Ø¹Ø§Ù„Ù…ÙŠØ© Ø§Ù„Ø¬ÙˆØ¯Ø© Ù„Ù„Ù…Ù†Ø¸Ù…Ø§Øª Ø§Ù„Ø­ÙƒÙˆÙ…ÙŠØ© ÙˆØ§Ù„Ø¯ÙØ§Ø¹ÙŠØ©. ØªÙ…ØªØ¯ Ø®Ø¨Ø±ØªÙ†Ø§ Ø¹Ø¨Ø± Ù…Ø¬Ù…ÙˆØ¹Ø© ÙˆØ§Ø³Ø¹Ø© Ù…Ù† Ø§Ù„Ù‚Ø·Ø§Ø¹Ø§ØªØŒ ÙˆØªØ¯Ø¹Ù… Ø§Ù„Ù…ØªØ·Ù„Ø¨Ø§Øª Ø§Ù„ØªØ´ØºÙŠÙ„ÙŠØ© Ù„Ù„Ù‚ÙˆØ§Øª Ø§Ù„Ù…Ø³Ù„Ø­Ø© Ø§Ù„Ø¥Ù…Ø§Ø±Ø§ØªÙŠØ© ÙˆØ§Ù„Ø¨Ø­Ø±ÙŠØ© ÙˆØ§Ù„ÙˆØ­Ø¯Ø§Øª Ø§Ù„Ù…ØªØ®ØµØµØ© ÙÙŠ Ø§Ù„Ø£Ø³Ù„Ø­Ø© Ø§Ù„ÙƒÙŠÙ…Ø§ÙˆÙŠØ© ÙˆØ§Ù„Ø¨ÙŠÙˆÙ„ÙˆØ¬ÙŠØ© ÙˆØ§Ù„Ø¥Ø´Ø¹Ø§Ø¹ÙŠØ© ÙˆØ§Ù„Ù†ÙˆÙˆÙŠØ© ÙˆØ§Ù„Ø­Ø±Ø³ Ø§Ù„Ø±Ø¦Ø§Ø³ÙŠ ÙˆØ§Ù„Ø´Ø±Ø·Ø© ÙˆØ§Ù„Ø­Ø±Ø³ Ø§Ù„ÙˆØ·Ù†ÙŠ ÙˆØ§Ù„Ø­Ù…Ø§ÙŠØ© Ø§Ù„Ù…Ø¯Ù†ÙŠØ© ÙˆØ§Ù„Ù‡ÙŠØ¦Ø§Øª Ø§Ù„Ø­ÙƒÙˆÙ…ÙŠØ© Ø§Ù„Ø£Ø®Ø±Ù‰ Ø§Ù„Ù…Ø³Ø¤ÙˆÙ„Ø© Ø¹Ù† Ø§Ù„Ø£Ù…Ù† Ø§Ù„ÙˆØ·Ù†ÙŠ ÙˆØ§Ù„Ø³Ù„Ø§Ù…Ø© Ø§Ù„Ø¹Ø§Ù…Ø© ÙˆØ§Ù„Ø§Ø³ØªØ¬Ø§Ø¨Ø© Ù„Ù„Ø·ÙˆØ§Ø±Ø¦ ÙˆØ­Ù…Ø§ÙŠØ© Ø§Ù„Ø¨Ù†ÙŠØ© Ø§Ù„ØªØ­ØªÙŠØ© Ø§Ù„Ø­Ø±Ø¬Ø©. ÙƒØ¬Ø³Ø± Ù…Ø­Ù„ÙŠ ÙŠØ±Ø¨Ø· Ø¨ÙŠÙ† Ø§Ù„Ø§Ø¨ØªÙƒØ§Ø± Ø§Ù„Ø¹Ø§Ù„Ù…ÙŠ ÙˆØ§Ù„Ù…ØªØ·Ù„Ø¨Ø§Øª Ø§Ù„Ø¥Ù‚Ù„ÙŠÙ…ÙŠØ©ØŒ Ù†ÙˆÙØ± Ø§Ù„Ø¯Ø¹Ù… Ø§Ù„Ø´Ø§Ù…Ù„ Ø·ÙˆØ§Ù„ Ø¹Ù…Ù„ÙŠØ© Ø§Ù„Ø´Ø±Ø§Ø¡ Ù…Ù† ØªÙ…Ø«ÙŠÙ„ Ø§Ù„Ù…Ù†ØªØ¬ ÙˆØ§Ù„Ø§Ø³ØªØ´Ø§Ø±Ø§Øª Ø§Ù„ÙÙ†ÙŠØ© Ø¥Ù„Ù‰ Ø§Ù„ØªÙ†Ø³ÙŠÙ‚ ÙˆØ§Ù„ØªÙ†ÙÙŠØ° ÙˆØ§Ù„Ø®Ø¯Ù…Ø© Ø¨Ø¹Ø¯ Ø§Ù„Ø¨ÙŠØ¹. ÙŠÙ…ÙƒÙ†Ù†Ø§ Ù…Ù† Ø®Ù„Ø§Ù„ Ø§Ù„ØªØ²Ø§Ù…Ù†Ø§ Ø¨Ø§Ù„ØªÙ…ÙŠØ² ÙˆØ§Ù„Ù†Ø²Ø§Ù‡Ø© ÙˆØ§Ù„Ø´Ø±Ø§ÙƒØ§Øª Ø·ÙˆÙŠÙ„Ø© Ø§Ù„Ø£Ø¬Ù„ ØªÙ‚Ø¯ÙŠÙ… Ø­Ù„ÙˆÙ„ Ù…ÙˆØ«ÙˆÙ‚Ø© ØªØ¹Ø²Ø² Ø§Ù„Ø§Ø³ØªØ¹Ø¯Ø§Ø¯ ÙˆØ§Ù„Ù…Ø±ÙˆÙ†Ø© ÙˆÙ†Ø¬Ø§Ø­ Ø§Ù„Ù…Ù‡Ù…Ø©.";

  useEffect(() => {
    const cycle = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setLang(l => l === "ar" ? "en" : "ar");
        setVisible(true);
      }, 600);
    }, 12000);
  }, []);


  const renderContent = (isAr) => (
    <div style={{
      transition: "opacity 0.6s ease",
      opacity: (lang === (isAr ? "ar" : "en")) && visible ? 1 : 0,
      visibility: lang === (isAr ? "ar" : "en") ? "visible" : "hidden",
      gridArea: "1 / 1",
      width: "100%",
      pointerEvents: lang === (isAr ? "ar" : "en") ? "auto" : "none",
    }}>
      <h2 style={{ fontFamily: isAr ? "'Cairo','Noto Sans Arabic',sans-serif" : "Bebas Neue, sans-serif", fontSize: "clamp(36px, 4vw, 56px)", margin: "0 0 16px", color: "white", letterSpacing: isAr ? "0" : "0.03em", lineHeight: 1.1, textAlign: "center", direction: isAr ? "rtl" : "ltr" }}>
        {isAr ? "Ù…Ù† Ù†Ø­Ù†" : "ABOUT US"}
      </h2>
      <p style={{ fontSize: "15px", lineHeight: 1.8, color: "var(--fg-mute)", margin: 0, textAlign: "justify", direction: isAr ? "rtl" : "ltr", fontFamily: isAr ? "'Cairo', 'Noto Sans Arabic', sans-serif" : "inherit" }}>
        {isAr ? arText : enText}
      </p>
    </div>
  );

  return (
    <section id="about" data-screen-label="06 About" style={{ background: "#0f1014" }}>
      <div className="wrap">
        <div className="about-grid">
          {/* Fixed-height text container â€” both versions live here always */}
          <div style={{ display: "flex", flexDirection: "column", flex: "1 1 100%", maxWidth: "860px", margin: "0 auto", minWidth: 0, gap: "21px", padding: "0", justifyContent: "flex-start" }}>
            {/* Both language versions share the same CSS grid cell.
                 The grid sizes to the tallest child â€” no height shift ever. */}
            <div style={{ display: "grid" }}>
              {renderContent(true)}
              {renderContent(false)}
            </div>
          </div>
        </div>
      </div>
    </section>);

}



function VisionMission() {
  const [showAr, setShowAr] = useState(false);
  const vid2Ref = useRef(null);
  const sectionRef = useRef(null);
  const startedRef = useRef(false);

  // Manual nav only â€” no auto-advance
  function navigate() {
    setShowAr(v => !v);
  }

  // vid2 = loop (runs continuously underneath)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !startedRef.current) {
        startedRef.current = true;
        // Start vid2 (loop) immediately
        if (vid2Ref.current) { vid2Ref.current.currentTime = 0; vid2Ref.current.play().catch(() => {}); }
      }
    }, { threshold: 0.15 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // end of useEffect

  const content = {
    en: {
      dir: "ltr", align: "left"
    },
    ar: {
      dir: "rtl", align: "right"
    }
  };

  // Shared constants â€” identical for both layers so geometry never changes
  const vidBase = {
    position: "absolute", inset: 0,
    width: "100%", height: "100%",
    objectFit: "cover", zIndex: 0,
    transition: "opacity 1.2s ease"
  };

  // Layer base â€” carousel slide, covers card exactly
  const layerBase = {
    position: "absolute",
    top: 0, left: 0,
    width: "100%", height: "100%",
    boxSizing: "border-box",
    padding: "60px 70px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    transform: "translateZ(0)",
    backfaceVisibility: "hidden",
    willChange: "transform",
    transition: "transform 1.2s cubic-bezier(0.4,0,0.2,1)"
  };

  const colStyle = {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    padding: "0 20px",
    boxSizing: "border-box"
  };

  const enC = content.en;
  const arC = content.ar;

  return (
    <section ref={sectionRef} id="vision" data-screen-label="08 Vision & Mission"
      style={{ position: "relative", overflow: "hidden", background: "var(--bg-2)", padding: "0", minHeight: 560 }}>

      {/* Video â€” loops full bleed */}
      <video ref={vid2Ref} src="assets/Loop2.mp4" muted loop playsInline preload="auto"
        className="vision-video"
        style={{
          position: "absolute", inset: 0,
          width: "100%", height: "100%",
          objectFit: "cover", objectPosition: "center",
          zIndex: 0
        }}></video>

      {/* Dim overlay â€” darkens video slightly, keeps text readable */}
      <div className="vision-overlay" style={{
        position: "absolute", inset: 0, zIndex: 1,
        background: "rgba(0,0,0,0.35)"
      }} />

      {/* Content wrap â€” text sits above videos */}
      <div className="wrap" style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", height: 560 }}>

        {/* Language Toggle */}
        <div className="vm-lang-toggle" style={{ position: "absolute", top: 32, left: "50%", transform: "translateX(-50%)", zIndex: 10, display: "flex", gap: "12px", alignItems: "center" }}>
          <button onClick={() => setShowAr(false)} style={{ background: !showAr ? "var(--accent)" : "transparent", color: !showAr ? "#000" : "#fff", border: "1px solid var(--accent)", padding: "6px 22px", cursor: "pointer", fontFamily: "inherit", fontSize: 13, fontWeight: 600, borderRadius: "24px", transition: "all 0.3s", outline: "none" }}>EN</button>
          <div style={{ width: 1, height: 16, background: "rgba(255,255,255,0.3)" }} />
          <button onClick={() => setShowAr(true)} style={{ background: showAr ? "var(--accent)" : "transparent", color: showAr ? "#000" : "#fff", border: "1px solid var(--accent)", padding: "6px 22px", cursor: "pointer", fontFamily: "inherit", fontSize: 13, fontWeight: 600, borderRadius: "24px", transition: "all 0.3s", outline: "none" }}>AR</button>
        </div>

        {/* Text columns â€” vertically centered inside remaining card space */}
        <div style={{ position: "relative", flex: 1, overflow: "hidden", minHeight: 460 }}>

          {/* ENGLISH LAYER */}
          <div className={`vm-layer ${!showAr ? "active" : ""}`} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "var(--vm-direction)", alignItems: "center", justifyContent: "center", padding: "var(--vm-layer-padding, 0 160px)", height: "var(--vm-layer-height)", opacity: showAr ? 0 : 1, visibility: showAr ? "hidden" : "visible", transition: "opacity 0.6s ease" }}>
            {/* Left Column (Vision) */}
            <div style={{ flex: 1, width: "var(--vm-cell-width)", height: "var(--vm-cell-height)", padding: "var(--vm-cell-padding, 0 50px)", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <h2 style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", fontSize: 48, margin: "0 0 10px 0", letterSpacing: "2px", color: "var(--accent)", textAlign: "left" }}>OUR VISION</h2>
              <p style={{ fontSize: "15px", lineHeight: 1.5, color: "var(--fg-mute)", margin: 0, textAlign: "justify" }}>
                To be the leading partner for the United Arab Emirates in the field of defense and security solutions, and to be recognized for our outstanding ability to connect global innovation with national capabilities and build solid partnerships that enhance the readiness, resilience, and effectiveness of the armed forces, law enforcement agencies, public security, and emergency response teams. We aspire to contribute to building a safer and more stable future by providing reliable technologies and uncompromising exceptional services.
              </p>
            </div>

            {/* Divider */}
            <div style={{ width: "var(--vm-divider-width)", height: "var(--vm-divider-height)", background: "rgba(255,255,255,0.2)", margin: "var(--vm-divider-margin)", display: "var(--vm-divider-display)", alignSelf: "stretch" }}></div>

            {/* Right Column (Mission) */}
            <div style={{ flex: 1, width: "var(--vm-cell-width)", height: "var(--vm-cell-height)", padding: "var(--vm-cell-padding, 0 50px)", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <h2 style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", fontSize: 48, margin: "0 0 10px 0", letterSpacing: "2px", color: "var(--accent)", textAlign: "left" }}>OUR MISSION</h2>
              <p style={{ fontSize: "15px", lineHeight: 1.5, color: "var(--fg-mute)", margin: 0, textAlign: "justify" }}>
                To provide government and defense organizations in the United Arab Emirates with innovative, reliable, and mission-critical technologies by representing leading international manufacturers and delivering exceptional products, services, and technical expertise. We are committed to supporting the operational readiness and safety of the UAE's military, security, law enforcement, and emergency response sectors while upholding the highest standards of professionalism, compliance, and integrity.
              </p>
            </div>
          </div>

          {/* ARABIC LAYER */}
          <div className={`vm-layer ${showAr ? "active" : ""}`} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "var(--vm-direction)", alignItems: "center", justifyContent: "center", padding: "var(--vm-layer-padding, 0 160px)", height: "var(--vm-layer-height)", opacity: showAr ? 1 : 0, visibility: showAr ? "visible" : "hidden", transition: "opacity 0.6s ease", direction: "rtl" }}>
            {/* Right Column (Vision) - RTL means first flex item is on the right */}
            <div style={{ flex: 1, width: "var(--vm-cell-width)", height: "var(--vm-cell-height)", padding: "var(--vm-cell-padding, 0 50px)", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <h2 style={{ fontFamily: "'Cairo', sans-serif", fontSize: 42, margin: "0 0 10px 0", color: "var(--accent)", textAlign: "right", fontWeight: 700 }}>Ø±Ø¤ÙŠØªÙ†Ø§</h2>
              <p style={{ fontSize: "15px", lineHeight: 1.8, color: "var(--fg-mute)", margin: 0, textAlign: "justify", fontFamily: "'Cairo', sans-serif" }}>
                Ø£Ù† Ù†ÙƒÙˆÙ† Ø§Ù„Ø´Ø±ÙŠÙƒ Ø§Ù„Ø±Ø§Ø¦Ø¯ Ù„Ø¯ÙˆÙ„Ø© Ø§Ù„Ø¥Ù…Ø§Ø±Ø§Øª Ø§Ù„Ø¹Ø±Ø¨ÙŠØ© Ø§Ù„Ù…ØªØ­Ø¯Ø© ÙÙŠ Ù…Ø¬Ø§Ù„ Ø­Ù„ÙˆÙ„ Ø§Ù„Ø¯ÙØ§Ø¹ ÙˆØ§Ù„Ø£Ù…Ù†ØŒ ÙˆØ£Ù† Ù†ÙØ¹Ø±Ù Ø¨Ù‚Ø¯Ø±ØªÙ†Ø§ Ø§Ù„Ù…ØªÙ…ÙŠØ²Ø© Ø¹Ù„Ù‰ Ø±Ø¨Ø· Ø§Ù„Ø§Ø¨ØªÙƒØ§Ø± Ø§Ù„Ø¹Ø§Ù„Ù…ÙŠ Ø¨Ø§Ù„Ù‚Ø¯Ø±Ø§Øª Ø§Ù„ÙˆØ·Ù†ÙŠØ© ÙˆØ¨Ù†Ø§Ø¡ Ø´Ø±Ø§ÙƒØ§Øª Ø±Ø§Ø³Ø®Ø© ØªÙØ¹Ø²Ø² Ø¬Ø§Ù‡Ø²ÙŠØ© ÙˆÙ…Ø±ÙˆÙ†Ø© ÙˆÙØ¹Ø§Ù„ÙŠØ© Ø§Ù„Ù‚ÙˆØ§Øª Ø§Ù„Ù…Ø³Ù„Ø­Ø© ÙˆØ£Ø¬Ù‡Ø²Ø© Ø¥Ù†ÙØ§Ø° Ø§Ù„Ù‚Ø§Ù†ÙˆÙ† ÙˆØ§Ù„Ø£Ù…Ù† Ø§Ù„Ø¹Ø§Ù… ÙˆÙÙØ±Ù‚ Ø§Ù„Ø§Ø³ØªØ¬Ø§Ø¨Ø© Ù„Ù„Ø·ÙˆØ§Ø±Ø¦. Ù†Ø·Ù…Ø­ Ù„Ù„Ù…Ø³Ø§Ù‡Ù…Ø© ÙÙŠ Ø¨Ù†Ø§Ø¡ Ù…Ø³ØªÙ‚Ø¨Ù„ Ø£ÙƒØ«Ø± Ø£Ù…Ø§Ù†Ø§Ù‹ ÙˆØ§Ø³ØªÙ‚Ø±Ø§Ø±Ø§Ù‹ Ø¹Ø¨Ø± ØªÙ‚Ø¯ÙŠÙ… ØªÙ‚Ù†ÙŠØ§Øª Ù…ÙˆØ«ÙˆÙ‚Ø© ÙˆØ®Ø¯Ù…Ø§Øª Ù…ØªÙ…ÙŠØ²Ø© Ù„Ø§ ØªÙ‚Ø¨Ù„ Ø§Ù„Ù…Ø³Ø§ÙˆÙ…Ø©.
              </p>
            </div>

            {/* Divider */}
            <div style={{ width: "var(--vm-divider-width)", height: "var(--vm-divider-height)", background: "rgba(255,255,255,0.2)", margin: "var(--vm-divider-margin)", display: "var(--vm-divider-display)", alignSelf: "stretch" }}></div>

            {/* Left Column (Mission) */}
            <div style={{ flex: 1, width: "var(--vm-cell-width)", height: "var(--vm-cell-height)", padding: "var(--vm-cell-padding, 0 50px)", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <h2 style={{ fontFamily: "'Cairo', sans-serif", fontSize: 42, margin: "0 0 10px 0", color: "var(--accent)", textAlign: "right", fontWeight: 700 }}>ØºØ§ÙŠØªÙ†Ø§</h2>
              <p style={{ fontSize: "15px", lineHeight: 1.8, color: "var(--fg-mute)", margin: 0, textAlign: "justify", fontFamily: "'Cairo', sans-serif" }}>
                Ù†Ù‡Ø¯Ù Ø¥Ù„Ù‰ ØªØ²ÙˆÙŠØ¯ Ø§Ù„Ù…Ø¤Ø³Ø³Ø§Øª Ø§Ù„Ø­ÙƒÙˆÙ…ÙŠØ© ÙˆØ§Ù„Ø¯ÙØ§Ø¹ÙŠØ© ÙÙŠ Ø¯ÙˆÙ„Ø© Ø§Ù„Ø¥Ù…Ø§Ø±Ø§Øª Ø§Ù„Ø¹Ø±Ø¨ÙŠØ© Ø§Ù„Ù…ØªØ­Ø¯Ø© Ø¨ØªÙ‚Ù†ÙŠØ§Øª Ù…Ø¨ØªÙƒØ±Ø© ÙˆÙ…ÙˆØ«ÙˆÙ‚Ø© ÙˆØ­ÙŠÙˆÙŠØ©ØŒ ÙˆØ°Ù„Ùƒ Ù…Ù† Ø®Ù„Ø§Ù„ ØªÙ…Ø«ÙŠÙ„ ÙƒØ¨Ø±Ù‰ Ø´Ø±ÙƒØ§Øª Ø§Ù„ØªØµÙ†ÙŠØ¹ Ø§Ù„Ø¹Ø§Ù„Ù…ÙŠØ© ÙˆØªÙ‚Ø¯ÙŠÙ… Ù…Ù†ØªØ¬Ø§Øª ÙˆØ®Ø¯Ù…Ø§Øª ÙˆØ®Ø¨Ø±Ø§Øª ÙÙ†ÙŠØ© Ø§Ø³ØªØ«Ù†Ø§Ø¦ÙŠØ©. Ù†Ù„ØªØ²Ù… Ø¨Ø¯Ø¹Ù… Ø§Ù„Ø¬Ø§Ù‡Ø²ÙŠØ© Ø§Ù„Ø¹Ù…Ù„ÙŠØ§ØªÙŠØ© ÙˆØ§Ù„Ø³Ù„Ø§Ù…Ø© Ù„Ù‚Ø·Ø§Ø¹Ø§Øª Ø§Ù„Ø¬ÙŠØ´ ÙˆØ§Ù„Ø£Ù…Ù† ÙˆØ¥Ù†ÙØ§Ø° Ø§Ù„Ù‚Ø§Ù†ÙˆÙ† ÙˆØ§Ù„Ø§Ø³ØªØ¬Ø§Ø¨Ø© Ù„Ù„Ø·ÙˆØ§Ø±Ø¦ ÙÙŠ Ø¯ÙˆÙ„Ø© Ø§Ù„Ø¥Ù…Ø§Ø±Ø§ØªØŒ Ù…Ø¹ Ø§Ù„Ø­ÙØ§Ø¸ Ø¹Ù„Ù‰ Ø£Ø¹Ù„Ù‰ Ù…Ø¹Ø§ÙŠÙŠØ± Ø§Ù„Ù…Ù‡Ù†ÙŠØ© ÙˆØ§Ù„Ø§Ù…ØªØ«Ø§Ù„ ÙˆØ§Ù„Ù†Ø²Ø§Ù‡Ø©.
              </p>
            </div>
          </div>

        </div>{/* end text columns */}

      </div>{/* end wrap */}
    </section>);

}

function Contact() {
  const [lang, setLang] = useState("ar");
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setLang((l) => l === "ar" ? "en" : "ar");
        setVisible(true);
      }, 600);
    }, 12000);
  }, []);

  const arContent = {
    heading: "ÙƒÙ„Ù…Ø© Ø±Ø¦ÙŠØ³ Ù…Ø¬Ù„Ø³ Ø§Ù„Ø¥Ø¯Ø§Ø±Ø©",
    paras: [
    "Ù†Ø¹ÙŠØ´ ÙÙŠ Ø¹Ø§Ù„Ù… Ù…ØªØ³Ø§Ø±Ø¹ Ø°ÙŠ Ø¢ÙØ§Ù‚ Ù…Ù…ØªØ¯Ø©ØŒ ÙˆÙ…Ø³ØªÙ‚Ø¨Ù„Ù†Ø§ Ø¨Ø§Øª ÙŠØ¹ØªÙ…Ø¯ Ø¹Ù„Ù‰ Ø§Ù„ØªÙƒÙ†ÙˆÙ„ÙˆØ¬ÙŠØ§ Ø§Ù„Ù…ØªÙ‚Ø¯Ù…Ø© Ø£ÙƒØ«Ø± Ù…Ù† Ø£ÙŠ ÙˆÙ‚Øª Ù…Ø¶Ù‰ØŒ ÙˆÙ‡Ø°Ø§ Ø§Ù„Ø£Ù…Ø± ÙŠØ­ÙØ² Ù†Ø´ÙˆØ¡ ÙÙƒØ± Ø¬Ø¯ÙŠØ¯Ù ÙÙŠ Ø§Ù„Ø£Ø¹Ù…Ø§Ù„ ÙˆØ§Ù„Ø´Ø±Ø§ÙƒØ§ØªØŒ Ù„Ø°Ù„Ùƒ ÙÙŠ Ø´Ø±ÙƒØ© ÙˆÙˆÙ„Ù Ø³Ø¨Ø§Ù† Ù†Ù„ØªØ²Ù… Ø¨Ø¯Ø¹Ù… Ù‚Ø·Ø§Ø¹ Ø§Ù„Ø¯ÙØ§Ø¹ ÙˆØ§Ù„Ø£Ù…Ù† ÙÙŠ Ø¯ÙˆÙ„Ø© Ø§Ù„Ø¥Ù…Ø§Ø±Ø§Øª Ø§Ù„Ø¹Ø±Ø¨ÙŠØ© Ø§Ù„Ù…ØªØ­Ø¯Ø© Ø¹Ø¨Ø± ØªÙˆÙÙŠØ± Ù…Ù†ØªØ¬Ø§Øª Ù…Ø¹ØªÙ…Ø¯Ø© ÙˆØ®Ø¯Ù…Ø§Øª Ø¬Ø¯ÙŠØ±Ø© Ø¨Ø§Ù„Ø«Ù‚Ø© ÙˆØ´Ø±Ø§ÙƒØ§Øª Ù‚ÙˆÙŠØ©. Ù‡Ø¯ÙÙ†Ø§ Ù‡Ùˆ Ø±Ø¨Ø· ÙƒØ¨Ø±Ù‰ Ø´Ø±ÙƒØ§Øª Ø§Ù„ØªØµÙ†ÙŠØ¹ Ø§Ù„Ø¹Ø§Ù„Ù…ÙŠØ© Ø¨Ø§Ù„Ø¬Ù‡Ø§Øª Ø§Ù„Ø­ÙƒÙˆÙ…ÙŠØ© ÙˆØ§Ù„Ø¹Ø³ÙƒØ±ÙŠØ© Ù„Ø¶Ù…Ø§Ù† Ø­ØµÙˆÙ„Ù‡Ø§ Ø¹Ù„Ù‰ Ø­Ù„ÙˆÙ„ Ø¹Ø§Ù„ÙŠØ© Ø§Ù„Ø¬ÙˆØ¯Ø© ØªÙ„Ø¨ÙŠ Ø§Ø­ØªÙŠØ§Ø¬Ø§ØªÙ‡Ø§ Ø§Ù„ØªØ´ØºÙŠÙ„ÙŠØ©.",
    "Ù†Ø¤Ù…Ù† Ø¨Ø£Ù† Ø§Ù„Ù†Ø¬Ø§Ø­ ÙŠÙØ¨Ù†Ù‰ Ø¹Ù„Ù‰ Ø§Ù„Ø«Ù‚Ø© ÙˆØ§Ù„Ù†Ø²Ø§Ù‡Ø© ÙˆØ§Ù„Ø¹Ù„Ø§Ù‚Ø§Øª Ø·ÙˆÙŠÙ„Ø© Ø§Ù„Ø£Ù…Ø¯. ÙˆÙ„Ø°Ù„ÙƒØŒ Ù†Ø¹Ù…Ù„ Ø¹Ù† ÙƒØ«Ø¨ Ù…Ø¹ Ø´Ø±ÙƒØ§Ø¦Ù†Ø§ ÙˆØ¹Ù…Ù„Ø§Ø¦Ù†Ø§ Ù„ØªÙ‚Ø¯ÙŠÙ… Ø£ÙØ¶Ù„ Ø§Ù„ØªÙ‚Ù†ÙŠØ§Øª ÙˆØ§Ù„Ø®Ø¯Ù…Ø§ØªØŒ Ù„Ø§ Ø³ÙŠÙ…Ø§ ÙÙŠ Ù…Ø¬Ø§Ù„ Ø§Ù„Ø¯ÙØ§Ø¹ Ø¶Ø¯ Ø§Ù„Ø£Ø³Ù„Ø­Ø© Ø§Ù„ÙƒÙŠÙ…ÙŠØ§Ø¦ÙŠØ© ÙˆØ§Ù„Ø¨ÙŠÙˆÙ„ÙˆØ¬ÙŠØ© ÙˆØ§Ù„Ø¥Ø´Ø¹Ø§Ø¹ÙŠØ© ÙˆØ§Ù„Ù†ÙˆÙˆÙŠØ©ØŒ ÙˆØºÙŠØ±Ù‡Ø§ Ù…Ù† Ø­Ù„ÙˆÙ„ Ø§Ù„Ø£Ù…Ù† Ø§Ù„Ù…ØªØ®ØµØµØ©.",
    "Ù…Ø¹ Ø§Ø³ØªÙ…Ø±Ø§Ø± Ù†Ù…Ùˆ Ø´Ø±ÙƒØªÙ†Ø§ØŒ Ù†Ø¨Ù‚Ù‰ Ù…Ù„ØªØ²Ù…ÙŠÙ† Ø¨Ø§Ù„ØªÙ…ÙŠØ² ÙˆØ§Ù„Ø§Ø­ØªØ±Ø§ÙÙŠØ© ÙˆØ¥Ø±Ø¶Ø§Ø¡ Ø§Ù„Ø¹Ù…Ù„Ø§Ø¡. ÙˆÙ†ÙØ®Ø± Ø¨Ù…Ø³Ø§Ù‡Ù…ØªÙ†Ø§ ÙÙŠ ØªØ¹Ø²ÙŠØ² Ø£Ù…Ù† ÙˆØ³Ù„Ø§Ù…Ø© Ø¯ÙˆÙ„Ø© Ø§Ù„Ø¥Ù…Ø§Ø±Ø§Øª Ø§Ù„Ø¹Ø±Ø¨ÙŠØ© Ø§Ù„Ù…ØªØ­Ø¯Ø© Ø¹Ø¨Ø± Ø¯Ø¹Ù… Ù‚Ø·Ø§Ø¹Ø§Øª Ø§Ù„Ø¯ÙØ§Ø¹ ÙˆØ¥Ù†ÙØ§Ø° Ø§Ù„Ù‚Ø§Ù†ÙˆÙ† ÙˆØ§Ù„Ø§Ø³ØªØ¬Ø§Ø¨Ø© Ù„Ù„Ø·ÙˆØ§Ø±Ø¦.",
    "Ø£ÙˆØ¯ Ø£Ù† Ø£ØªÙ‚Ø¯Ù… Ø¨Ø§Ù„Ø´ÙƒØ± Ù„Ø¹Ù…Ù„Ø§Ø¦Ù†Ø§ ÙˆØ´Ø±ÙƒØ§Ø¦Ù†Ø§ ÙˆÙØ±ÙŠÙ‚Ù†Ø§ Ø§Ù„Ù…ØªÙØ§Ù†ÙŠ Ø¹Ù„Ù‰ Ø«Ù‚ØªÙ‡Ù… ÙˆØ¯Ø¹Ù…Ù‡Ù… Ø§Ù„Ù…Ø³ØªÙ…Ø±. Ù…Ø¹Ù‹Ø§ØŒ Ø³Ù†ÙˆØ§ØµÙ„ Ø¨Ù†Ø§Ø¡ Ø´Ø±Ø§ÙƒØ§Øª Ù‚ÙˆÙŠØ© ÙˆØ®Ù„Ù‚ Ù…Ø³ØªÙ‚Ø¨Ù„ Ø£ÙƒØ«Ø± Ø£Ù…Ø§Ù†Ù‹Ø§\u00A0ÙˆØ§Ø³ØªÙ‚Ø±Ø§Ø±Ù‹Ø§.",
    "Ù†Ø´ÙƒØ±ÙƒÙ… Ø¹Ù„Ù‰ Ø²ÙŠØ§Ø±Ø© Ù…ÙˆÙ‚Ø¹Ù†Ø§ Ø§Ù„Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠØŒ ÙˆÙ†ØªØ·Ù„Ø¹ Ø¥Ù„Ù‰ Ø§Ù„Ø¹Ù…Ù„ Ù…Ø¹ÙƒÙ…."],
    dir: "rtl",
    font: "'Cairo', 'Noto Sans Arabic', sans-serif"
  };

  const enContent = {
    heading: "Chairman's Message",
    paras: [
    "We live in a fast-paced world with extended horizons, our future is more dependent now on advanced technology than any other time in the past, and this demands the emergence of progressive businesses and partnerships. At Wolf Sbane, we are committed to supporting the defense and security sector in the United Arab Emirates by providing reliable products, trusted services, and strong partnerships. Our goal is to connect leading international manufacturers with government and military organizations, ensuring they have access to high-quality solutions that meet their operational needs.",
    "We believe that success is built on trust, integrity, and long-term relationships. That is why we work closely with our partners and clients to deliver the best technologies and services, especially in the field of Chemical, Biological, Radiological, and Nuclear (CBRN) defense and other specialized security solutions.",
    "As our company continues to grow, we remain focused on excellence, professionalism, and customer satisfaction. We are proud to contribute to the safety, preparedness, and security of the UAE by supporting its defense, law enforcement, and emergency response sectors.",
    "I would like to thank our clients, partners, and dedicated team for their continued trust and support. Together, we will continue to build strong partnerships and create a safer and more secure future.",
    "Thank you for visiting our website, and we look forward to working with you."],
    dir: "ltr",
    font: "inherit"
  };


  const renderLang = (c, isActive) => (
    <div style={{
      transition: "opacity 0.6s ease",
      opacity: isActive && visible ? 1 : 0,
      visibility: isActive ? "visible" : "hidden",
      gridArea: "1 / 1",
      width: "100%",
      pointerEvents: isActive ? "auto" : "none",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center"
    }} dir={c.dir}>
      <h2 style={{
        fontSize: "clamp(26px, 3vw, 38px)",
        fontWeight: 700,
        color: "#0a0a0a",
        lineHeight: 1.4,
        fontFamily: c.font,
        textAlign: "center", margin: "12px 0px 12px"
      }}>{c.heading}</h2>
      <div style={{ width: 48, height: 2, background: "var(--accent)", margin: "0 auto 16px" }}></div>
      <div style={{ width: "100%", padding: "0" }}>
        {c.paras.map((para, i) =>
        <p key={i} style={{
          lineHeight: 1.8,
          color: "rgba(10,10,10,0.75)",
          fontFamily: c.font,
          fontSize: 15,
          maxWidth: "100%",
          margin: "0 0 8px",
          textAlign: "justify"
        }}>{para}</p>
        )}
      </div>
    </div>
  );

  return (
    <section id="contact" data-screen-label="09 Chairman" style={{ position: "relative", background: "#ffffff", color: "#0a0a0a", borderTop: "none", overflow: "hidden" }}>
      {/* UAE Flag watermark background */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: "url('assets/uae-flag.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        opacity: 0.12, // Subtle watermark to keep text highly readable
        zIndex: 0,
        pointerEvents: "none"
      }} />
      <div style={{ position: "relative", zIndex: 1, maxWidth: "860px", margin: "0 auto", padding: "0", textAlign: "center" }}>



        {/* Both language versions share the same CSS grid cell (grid-area: 1/1).
             The grid wrapper auto-sizes to the tallest child at all times.
             The inactive version is invisible but still occupies full grid row height.
             This guarantees zero height shift when switching languages. */}
        <div style={{ display: "grid" }}>
          {renderLang(arContent, lang === "ar")}
          {renderLang(enContent, lang === "en")}
        </div>

      </div>
    </section>);

}

/* simplified UAE-region map */
/* â”€â”€ EXHIBITIONS CAROUSEL â”€â”€ */
function Exhibitions() {
  const trackRef   = useRef(null);
  const wrapperRef = useRef(null);   // native touch target
  const animRef    = useRef(null);
  const momentumRef = useRef(null);
  const isDragging = useRef(false);
  const posRef     = useRef(0);
  const SPEED      = 0.55;

  // Mouse-drag refs
  const [hovIdx, setHovIdx] = React.useState(null);
  const dragStartX    = useRef(0);
  const dragStartScroll = useRef(0);

  // Touch-drag refs
  const touchStartX   = useRef(0);
  const touchStartY   = useRef(0);
  const touchStartPos = useRef(0);
  const touchLastX    = useRef(0);
  const touchVel      = useRef(0);
  const lastTouchTime = useRef(0);
  const lockAxis      = useRef(null); // "h" | "v" | null â€” locked after first 8px

  const ITEMS = [
    { abbr: "IDEX",       name: "International Defence Exhibition and Conference",          date: "FEB 2025", location: "ABU DHABI, UAE", photo: "uploads/IDEX_exhibition_1.jpg",                      logo: "uploads/IDEX_logo.png" },
    { abbr: "IDEX",       name: "International Defence Exhibition and Conference",          date: "FEB 2023", location: "ABU DHABI, UAE", photo: "uploads/IDEX_exhibition_2.jpg",                      logo: "uploads/IDEX_logo.png" },
    { abbr: "IDEX",       name: "International Defence Exhibition and Conference",          date: "FEB 2021", location: "ABU DHABI, UAE", photo: "uploads/IDEX_exhibition_3.jpg",                      logo: "uploads/IDEX_logo.png" },
    { abbr: "EUROSATORY", name: "Eurosatory",                                              date: "JUN 2026", location: "PARIS, FRANCE",  photo: "uploads/Eurosatory_exhibition_3-b8887955.jpg",      logo: "uploads/Eurosatory_logo.png" },
    { abbr: "EUROSATORY", name: "Eurosatory",                                              date: "JUN 2024", location: "PARIS, FRANCE",  photo: "uploads/Eurosatory_exhibition_2.jpg",               logo: "uploads/Eurosatory_logo.png" },
    { abbr: "DSEI",       name: "Defence and Security Equipment International",             date: "SEP 2025", location: "EXCEL LONDON",   photo: "uploads/DSEI_exhibition_1.jpg",                     logo: "uploads/DSEI_logo.png" },
    { abbr: "DSEI",       name: "Defence and Security Equipment International",             date: "SEP 2023", location: "EXCEL LONDON",   photo: "uploads/DSEI_exhibition_2.jpg",                     logo: "uploads/DSEI_logo.png" },
    { abbr: "DSEI",       name: "Defence and Security Equipment International",             date: "MAR 2023", location: "CHIBA, JAPAN",   photo: "uploads/International%20(DSEI).jpg",                logo: "uploads/DSEI_logo.png" },
    { abbr: "ISNR",       name: "Intl. Exhibition for National Security & Resilience",      date: "MAY 2024", location: "ABU DHABI, UAE", photo: "uploads/ISNR1.jpg",                                  logo: "uploads/ISNR_logo.png" },
    { abbr: "ISNR",       name: "Intl. Exhibition for National Security & Resilience",      date: "OCT 2022", location: "ABU DHABI, UAE", photo: "uploads/ISNR2.jpg",                                  logo: "uploads/ISNR_logo.png" },
    { abbr: "ADIPEC",     name: "Abu Dhabi Intl. Petroleum Exhibition & Conference",        date: "OCT 2023", location: "ABU DHABI, UAE", photo: "uploads/ADIPEC_exhibition_1.jpg",                   logo: "uploads/ADIPEC_logo.jpg" },
    { abbr: "ADIPEC",     name: "Abu Dhabi Intl. Petroleum Exhibition & Conference",        date: "OCT 2022", location: "ABU DHABI, UAE", photo: "uploads/ADIPEC_exhibition_2.jpg",                   logo: "uploads/ADIPEC_logo.jpg" },
    { abbr: "ARABLAB",    name: "ARABLAB LIVE",                                             date: "OCT 2022", location: "DUBAI, UAE",     photo: "uploads/ARABLAB_exhibition_1.jpg",                  logo: "uploads/ARABLAB_logo.png" },
    { abbr: "INTERSEC",   name: "INTERSEC",                                                date: "JAN 2023", location: "DUBAI, UAE",     photo: "uploads/Intersec_exhibition_1.jpg",                 logo: "uploads/INTERSEC.jpg" },
    { abbr: "UMEX",       name: "Unmanned Systems Simulation Training (UMEX â€“ SIMTEX)",    date: "FEB 2022", location: "ABU DHABI, UAE", photo: "uploads/TRAINING%20(UMEX%20-%20SIMTEX).png",        logo: "uploads/UMEX_logo.png" },
  ];

  const allItems = [...ITEMS, ...ITEMS];

  /* â”€â”€ Auto-scroll animation loop â”€â”€ */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    function tick() {
      if (!isDragging.current) {
        posRef.current += SPEED;
        const half = track.scrollWidth / 2;
        if (posRef.current >= half) posRef.current -= half;
        track.style.transform = `translateX(${-posRef.current}px)`;
      }
      animRef.current = requestAnimationFrame(tick);
    }
    animRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  /* â”€â”€ Native touch listeners â€” { passive: false } so we can call preventDefault â”€â”€ */
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    function handleTouchStart(e) {
      cancelAnimationFrame(momentumRef.current);
      isDragging.current  = true;
      lockAxis.current    = null;
      const t = e.touches[0];
      touchStartX.current   = t.clientX;
      touchStartY.current   = t.clientY;
      touchLastX.current    = t.clientX;
      touchStartPos.current = posRef.current;
      touchVel.current      = 0;
      lastTouchTime.current = Date.now();
    }

    function handleTouchMove(e) {
      if (!isDragging.current || !trackRef.current) return;
      const t  = e.touches[0];
      const dx = t.clientX - touchStartX.current;   // +ve = finger moved right
      const dy = t.clientY - touchStartY.current;

      // Lock axis after first 8px of movement
      if (!lockAxis.current && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
        lockAxis.current = Math.abs(dx) >= Math.abs(dy) ? "h" : "v";
      }

      // Vertical swipe â†’ let page scroll normally
      if (lockAxis.current !== "h") return;

      // Horizontal swipe â†’ block page scroll, move carousel
      e.preventDefault();

      const half = trackRef.current.scrollWidth / 2;
      let p = touchStartPos.current - dx; // finger right â†’ p decreases â†’ track moves right
      if (p < 0) p += half;
      if (p >= half) p -= half;
      posRef.current = p;
      trackRef.current.style.transform = `translateX(${-p}px)`;

      // Capture velocity for momentum glide on release
      const now = Date.now();
      const dt  = Math.max(now - lastTouchTime.current, 1);
      touchVel.current      = -(t.clientX - touchLastX.current) / dt * 16; // px/frame
      touchLastX.current    = t.clientX;
      lastTouchTime.current = now;
    }

    function handleTouchEnd() {
      isDragging.current = false;
      lockAxis.current   = null;
      // Momentum glide: decelerates until < 0.3 px/frame
      let vel = touchVel.current;
      function glide() {
        if (Math.abs(vel) < 0.3 || !trackRef.current) return;
        vel *= 0.91;
        const half = trackRef.current.scrollWidth / 2;
        let p = posRef.current + vel;
        if (p < 0) p += half;
        if (p >= half) p -= half;
        posRef.current = p;
        trackRef.current.style.transform = `translateX(${-p}px)`;
        momentumRef.current = requestAnimationFrame(glide);
      }
      momentumRef.current = requestAnimationFrame(glide);
    }

    el.addEventListener("touchstart",  handleTouchStart, { passive: true  });
    el.addEventListener("touchmove",   handleTouchMove,  { passive: false }); // non-passive to call preventDefault
    el.addEventListener("touchend",    handleTouchEnd,   { passive: true  });
    el.addEventListener("touchcancel", handleTouchEnd,   { passive: true  });

    return () => {
      el.removeEventListener("touchstart",  handleTouchStart);
      el.removeEventListener("touchmove",   handleTouchMove);
      el.removeEventListener("touchend",    handleTouchEnd);
      el.removeEventListener("touchcancel", handleTouchEnd);
      cancelAnimationFrame(momentumRef.current);
    };
  }, []);

  /* â”€â”€ Mouse drag (desktop) â”€â”€ */
  const onMouseDown = (e) => {
    cancelAnimationFrame(momentumRef.current);
    isDragging.current      = true;
    dragStartX.current      = e.clientX;
    dragStartScroll.current = posRef.current;
  };
  const onMouseMove = (e) => {
    if (!isDragging.current) return;
    const dx   = dragStartX.current - e.clientX;
    const half = trackRef.current.scrollWidth / 2;
    let p = dragStartScroll.current + dx;
    if (p < 0) p += half;
    if (p >= half) p -= half;
    posRef.current = p;
    trackRef.current.style.transform = `translateX(${-p}px)`;
  };
  const onMouseUp = () => { isDragging.current = false; };

  return (
    <section id="exhibitions" data-screen-label="09 Exhibitions"
      style={{ background: "#F6F7F8", overflow: "hidden", marginBottom: 0 }}>
      <div className="wrap" style={{ marginBottom: 44 }}>
        <div className="sec-tag" style={{ color: "rgba(0,0,0,0.4)", marginBottom: 12 }}>Previous Events</div>
        <h2 style={{ fontFamily: "Bebas Neue, sans-serif", fontSize: "clamp(38px, 5vw, 68px)",
          color: "#111", margin: "4px 0 0", letterSpacing: "0.03em", lineHeight: 1 }}>
          EXHIBITIONS &amp; EVENTS
        </h2>
      </div>

      {/* Touch events handled by native listeners (passive:false) in useEffect above.
          Mouse events handled via React props below. */}
      <div
        ref={wrapperRef}
        style={{
          overflow: "hidden", cursor: "grab", userSelect: "none", padding: "4px 0 8px",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          maskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)"
        }}
        onMouseDown={onMouseDown} onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}   onMouseLeave={onMouseUp}>
        <div ref={trackRef}
          style={{ display: "flex", gap: "24px", width: "max-content", willChange: "transform", padding: "8px 4px 24px" }}>
          {allItems.map((item, i) => (
            <div key={i}
              onMouseEnter={() => setHovIdx(i)}
              onMouseLeave={() => setHovIdx(null)}
              style={{
                width: 320, height: 280, flexShrink: 0,
                background: "#fff",
                borderRadius: 18,
                overflow: "hidden",
                position: "relative",
                boxShadow: hovIdx === i
                  ? "0 8px 32px rgba(0,0,0,0.13)"
                  : "0 4px 20px rgba(0,0,0,0.06)",
                transform: hovIdx === i ? "translateY(-4px)" : "translateY(0)",
                transition: "box-shadow 300ms ease, transform 300ms ease",
                cursor: "grab"
              }}>
              {/* Photo â€” rounded top only */}
              <div style={{ height: 190, overflow: "hidden", borderRadius: "18px 18px 0 0" }}>
                <div style={{
                  height: "100%",
                  backgroundImage: `url('${item.photo}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  transform: hovIdx === i ? "scale(1.05)" : "scale(1)",
                  transition: "transform 300ms ease"
                }} />
              </div>
              {/* Info strip */}
              <div style={{
                padding: "13px 18px 14px",
                background: "#fff",
                display: "flex", flexDirection: "column", gap: 5
              }}>
                <div style={{
                  fontSize: 11, fontWeight: 500,
                  color: "rgba(0,0,0,0.35)",
                  letterSpacing: "0.03em",
                  fontFamily: "Inter, Manrope, system-ui, sans-serif"
                }}>{item.date} &middot; {item.location}</div>
                <img src={item.logo} alt={item.abbr}
                  style={{ height: 24, maxWidth: 130, objectFit: "contain", objectPosition: "left center", display: "block" }} />
                <div style={{
                  fontSize: 13, fontWeight: 600,
                  color: "#214E43",
                  lineHeight: 1.3,
                  fontFamily: "Inter, Manrope, system-ui, sans-serif",
                  whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"
                }}>{item.name}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>);
}

function SVGMap() {
  return (
    <svg viewBox="0 0 600 450" width="100%" height="100%" preserveAspectRatio="xMidYMid slice"
    style={{ display: "block" }}>
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
        </pattern>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.6" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="600" height="450" fill="#0a0c10" />
      <rect width="600" height="450" fill="url(#grid)" style={{ opacity: "-0.39" }} />

      {/* abstract gulf coastline */}
      <path d="M50 80 Q160 60 240 120 T420 180 Q500 200 560 280 L570 400 L40 400 Z"
      fill="#11151b" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      <path d="M50 80 Q160 60 240 120 T420 180 Q500 200 560 280"
      fill="none" stroke="var(--accent)" strokeOpacity="0.5" strokeWidth="1" strokeDasharray="3 4" />

      {/* pulse marker */}
      <circle cx="345" cy="220" r="60" fill="url(#glow)" />
      <circle cx="345" cy="220" r="4" fill="var(--accent)" />
      <circle cx="345" cy="220" r="10" fill="none" stroke="var(--accent)" strokeWidth="1">
        <animate attributeName="r" from="6" to="40" dur="2.4s" repeatCount="indefinite" />
        <animate attributeName="opacity" from="1" to="0" dur="2.4s" repeatCount="indefinite" />
      </circle>

      {/* small markers */}
      <g fill="rgba(255,255,255,0.5)">
        <circle cx="200" cy="150" r="2" />
        <circle cx="430" cy="240" r="2" />
        <circle cx="290" cy="310" r="2" />
      </g>

      {/* labels */}
      <g fontFamily="JetBrains Mono, monospace" fontSize="9" fill="rgba(232,236,239,0.55)" letterSpacing="2">
        <text x="350" y="210">ABU DHABI Â· HQ</text>
        <text x="205" y="143">QATAR</text>
        <text x="295" y="305">EMPTY QUARTER</text>
        <text x="435" y="233">OMAN COAST</text>
        <text x="40" y="430">LAT 24.4539Â° N  Â·  LON 54.3773Â° E</text>
        <text x="460" y="430">SCALE 1 : 1,250,000</text>
      </g>

      {/* HUD frame */}
      <rect x="8" y="8" width="584" height="434" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      <g stroke="var(--accent)" strokeWidth="1.2">
        <path d="M16 16 L36 16 M16 16 L16 36" />
        <path d="M584 16 L564 16 M584 16 L584 36" />
        <path d="M16 434 L36 434 M16 434 L16 414" />
        <path d="M584 434 L564 434 M584 434 L584 414" />
      </g>
    </svg>);

}

const capabilitiesData = {
  "Chemical Defense": {
    title: "Chemical Defense",
    text: "We provide advanced Chemical, Biological, Radiological, and Nuclear (CBRN) defense solutions designed to enhance detection, protection, decontamination, and operational readiness. Our products and services support military, security, and emergency response organizations in safeguarding personnel and critical assets against CBRN threats."
  },
  "Tactical Equipment": {
    title: "Tactical Equipment",
    text: "We supply high-performance tactical equipment that enhances mission effectiveness, operational safety, and mobility. Our portfolio includes mission-ready solutions designed to meet the demanding requirements of defense, law enforcement, and specialized security forces."
  },
  "Communication Systems": {
    title: "Communication Systems",
    text: "Reliable communication is essential to mission success. We provide advanced communication systems that enable secure, efficient, and uninterrupted connectivity for military and security operations, ensuring effective coordination in all operational environments."
  },
  "Field Engineering": {
    title: "Field Engineering",
    text: "Our field engineering solutions support military operations with equipment and systems designed for mobility, infrastructure development, force protection, and operational sustainment. We work with leading manufacturers to deliver reliable engineering capabilities for diverse mission requirements."
  },
  "Tents & Shelters": {
    title: "Tents and Shelters",
    text: "We offer durable and rapidly deployable tents and shelter systems designed for military, emergency response, and field operations. Our solutions provide safe, reliable, and adaptable accommodation, command, medical, and storage facilities in challenging environments."
  }
};


/* ============================================================ */
/* Why Choose Us                                                 */
/* ============================================================ */

function WhyChooseUs() {
  React.useEffect(() => {
      const CARD_W = 300, GAP = 52, STEP_W = 352, NUM = 8, LOOP = 8 * 352;

  function VW() { return document.getElementById('carousel-root').offsetWidth; }

  const track    = document.getElementById('cs-track');
  const allCards = Array.from(track.querySelectorAll('.cs-card'));

  allCards.forEach(card => {
    const sh = document.createElement('img');
    sh.src = 'assets/card-shadow.webp';
    sh.className = 'cs-shadow-img';
    track.appendChild(sh);
    card._sh = sh;
  });

  function startOffset() { return CARD_W / 2 - VW() / 2; }
  let liveOffset = startOffset();

  function applyStyles(off) {
    const cx = VW() / 2;
    allCards.forEach((card, i) => {
      let wc = i * STEP_W + CARD_W / 2 - off;
      const delta = wc - cx;
      wc -= Math.round(delta / LOOP) * LOOP;

      const dist  = wc - cx;
      const tv    = dist / STEP_W;
      const absT  = Math.abs(tv);

      const scale   = Math.max(0.50, 1 - absT * 0.17);
      const rotY    = Math.max(-50, Math.min(50, tv * 28));
      const edge    = Math.max(0, 1 - Math.max(0, absT - 1.4) * 5);
      const opacity = Math.max(0, (1 - absT * 0.21)) * edge;
      const blurPx  = Math.min(5, absT * 1.7);
      const tz      = Math.max(-200, -absT * 90);

      card.style.left      = (wc - CARD_W / 2) + 'px';
      card.style.transform = 'translateZ('+tz+'px) rotateY('+rotY+'deg) scale('+scale+')';
      card.style.opacity   = opacity;
      card.style.filter    = blurPx > 0.2 ? 'blur('+blurPx+'px)' : '';
      card.style.zIndex    = Math.round(10 - absT * 3);
      card.style.boxShadow = 'none';

      const ct = Math.max(0, Math.min(1, (absT - 0.5) / 0.7));
      const c3 = 1 - ct * ct * (3 - 2 * ct);
      // Interpolate directly between page-bg (#EBEBEB) and card-center (#111111)
      // so there is never a semi-transparent gray over the light background.
      const bgR = 235, bgG = 235, bgB = 235;
      const cr  = Math.round(bgR + (17  - bgR) * c3);
      const cg  = Math.round(bgG + (17  - bgG) * c3);
      const cb  = Math.round(bgB + (17  - bgB) * c3);
      card.style.background  = (c3 < 0.01) ? 'transparent' : 'rgb('+cr+','+cg+','+cb+')';
      card.style.borderColor = 'rgba(0,0,0,' + (0.07 * (1 - c3)) + ')';
      card.classList.toggle('is-center', absT < 0.5);

      const titleEl = card.querySelector('.cs-title');
      const bodyEl  = card.querySelector('.cs-body');
      const numEl   = card.querySelector('.cs-num');
      // Center=white text, sides=dark text (transparent bg over light gradient)
      if (titleEl) titleEl.style.color = c3 > 0.5 ? 'rgb('+Math.round(255*c3)+','+Math.round(255*c3)+','+Math.round(255*c3)+')' : '#111111';
      if (bodyEl)  bodyEl.style.color  = c3 > 0.5 ? 'rgba(255,255,255,'+(0.5+c3*0.05)+')' : 'rgba(0,0,0,0.5)';
      if (numEl)   numEl.style.color   = c3 > 0.5 ? 'rgba(255,255,255,'+(0.2+c3*0.05)+')' : 'rgba(0,0,0,0.2)';

      const sh = card._sh;
      if (sh) {
        const shW = 260 * scale;
        sh.style.left    = (wc - shW / 2) + 'px';
        sh.style.top     = (460 * scale + (track.offsetHeight / 2 - 460 / 2) + 8) + 'px';
        sh.style.width   = shW + 'px';
        sh.style.height  = (34 * scale) + 'px';
        sh.style.opacity = opacity * (absT < 0.5 ? 1 : 0.4);
      }
    });
  }

  function snap(off) {
    const cx = VW() / 2;
    return Math.round((off + cx - CARD_W / 2) / STEP_W) * STEP_W + CARD_W / 2 - cx;
  }

  // Track centered card â†’ update number
  const numDisplay = document.getElementById('card-num');
  function updateCardNum() {
    if (!numDisplay) return;
    const centered = allCards.find(c => c.classList.contains('is-center'));
    if (centered) numDisplay.textContent = String(allCards.indexOf(centered) + 1).padStart(2, '0');
  }

  let vel = 0, rafId = null;
  function tick() {
    liveOffset += vel;
    vel *= 0.88;
    if (Math.abs(vel) < 1.5) {
      vel = 0;
      const s = snap(liveOffset);
      const d = s - liveOffset;
      liveOffset += d * 0.1;
      if (Math.abs(d) < 0.15) { liveOffset = s; applyStyles(liveOffset); rafId = null; return; }
    }
    applyStyles(liveOffset);
    updateCardNum();
    rafId = requestAnimationFrame(tick);
  }

  // Only intercept the wheel when the cursor is over the central 3-card band
  function overCardBand(e) {
    const root = document.getElementById('carousel-root');
    const rect = root.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const cx = rect.width / 2;
    const halfBand = STEP_W * 1.5;   // ~3 cards wide
    return Math.abs(x - cx) <= halfBand;
  }

  document.getElementById('carousel-root').addEventListener('wheel', function(e) {
    if (!overCardBand(e)) return;   // let the page scroll normally outside the cards
    e.preventDefault();
    vel += e.deltaY * 0.26;
    vel = Math.max(-52, Math.min(52, vel));
    if (!rafId) rafId = requestAnimationFrame(tick);
  }, { passive: false });

  let touchX = null, touchY = null, touchLocked = null, lastDx = 0;
  const touchRoot = document.getElementById('carousel-root');

  touchRoot.addEventListener('touchstart', function(e) {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    vel = 0; lastDx = 0; touchLocked = null;
    touchX = e.touches[0].clientX;
    touchY = e.touches[0].clientY;
  }, { passive: true });

  touchRoot.addEventListener('touchmove', function(e) {
    if (touchX === null) return;
    const curX = e.touches[0].clientX;
    const curY = e.touches[0].clientY;
    const dx = touchX - curX;
    const dy = touchY - curY;

    if (touchLocked === null) {
      if (Math.abs(dx) > 5) touchLocked = 'h';
      else if (Math.abs(dy) > 5) touchLocked = 'v';
      else return;
    }
    if (touchLocked !== 'h') return;

    e.preventDefault();
    lastDx = dx;
    liveOffset += dx;
    touchX = curX;
    applyStyles(liveOffset);
    updateCardNum();
  }, { passive: false });

  touchRoot.addEventListener('touchend', function() {
    touchX = null; touchY = null;
    if (touchLocked === 'h') {
      vel = lastDx * 0.75;
      vel = Math.max(-40, Math.min(40, vel));
      rafId = requestAnimationFrame(tick);
    }
    touchLocked = null;
  }, { passive: true });

  window.addEventListener('resize', function() {
    liveOffset = snap(liveOffset + startOffset());
    applyStyles(liveOffset);
  });

  applyStyles(liveOffset);
  // update number on init
  updateCardNum();
    return () => {
       // cleanup if necessary
    };
  }, []);

  return (
    <section id="why" data-screen-label="04 Why Choose Us">
      <div style={{ position: "relative", background: "url('uploads/pasted-1782695667404-0.png') center top / cover no-repeat", backgroundColor: "#EBEBEB" }}>
  {/* Grid overlay */}
  <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0, backgroundImage: `linear-gradient(rgba(100,140,170,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(100,140,170,0.25) 1px, transparent 1px), url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72'%3E%3Cline x1='36' y1='28' x2='36' y2='44' stroke='rgba(80,130,160,0.4)' strokeWidth='1.5'/%3E%3Cline x1='28' y1='36' x2='44' y2='36' stroke='rgba(80,130,160,0.4)' strokeWidth='1.5'/%3E%3C/svg%3E")`, backgroundSize: "72px 72px, 72px 72px, 72px 72px", backgroundPosition: "0 0" }}></div>
{/* INTRO STRIP */}
<div className="intro-strip">
  <div className="intro-strip-inner" data-comment-anchor="9e90a1f9dc-div">
    <div style={{ textAlign: "right" }}>
      <h2 className="sec-h" style={{ lineHeight: 0.92, letterSpacing: "0.01em" }}>WHY<br/>CHOOSE US</h2>
    </div>
    <div className="intro-divider"></div>
    <div>
      <p className="body-text">
        With over 15 years of experience in the UAE defense and security market, Wolf Sbane has established itself as a trusted partner for government, military, law enforcement, and emergency response organizations. We combine local market expertise with a strong network of leading international manufacturers to deliver reliable solutions that meet the highest operational standards.
      </p>
    </div>
  </div>
</div>

{/* CAROUSEL SECTION */}
<section className="carousel-section">
  <div className="carousel-section-head"></div>

  <div id="carousel-root">
    <div id="cs-bg"></div>
    <div id="cs-pillow"></div>
    <div id="cs-track" style={{ perspective: "1400px", perspectiveOrigin: "50% 46%" }}>

      {/* Card 1 */}
      <div className="cs-card" id="cc1">
        <div className="cs-card-inner">
          <span className="cs-num">01</span>
          <div className="cs-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div>
          <div className="cs-title">Proven Industry Experience</div>
          <div className="cs-divider"></div>
          <div className="cs-body">More than 15 years of experience serving the UAE defense, security, and public safety sectors, with a deep understanding of local requirements and procurement processes.</div>
        </div>
      </div>

      {/* Card 2 */}
      <div className="cs-card" id="cc2">
        <div className="cs-card-inner">
          <span className="cs-num">02</span>
          <div className="cs-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></div>
          <div className="cs-title">Global Partnerships</div>
          <div className="cs-divider"></div>
          <div className="cs-body">We represent and collaborate with leading manufacturers and technology providers from around the world, bringing advanced and proven solutions to the UAE market.</div>
        </div>
      </div>

      {/* Card 3 */}
      <div className="cs-card" id="cc3">
        <div className="cs-card-inner">
          <span className="cs-num">03</span>
          <div className="cs-icon"><svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
          <div className="cs-title">Specialized CBRN Expertise</div>
          <div className="cs-divider"></div>
          <div className="cs-body">Strong focus on Chemical, Biological, Radiological, and Nuclear (CBRN) defense solutions, supporting organizations responsible for preparedness, protection, and response.</div>
        </div>
      </div>

      {/* Card 4 */}
      <div className="cs-card" id="cc4">
        <div className="cs-card-inner">
          <span className="cs-num">04</span>
          <div className="cs-icon"><svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></div>
          <div className="cs-title">Trusted Local Representative</div>
          <div className="cs-divider"></div>
          <div className="cs-body">We act as the bridge between international manufacturers and end users, providing local support, market knowledge, and effective communication throughout every stage.</div>
        </div>
      </div>

      {/* Card 5 */}
      <div className="cs-card" id="cc5">
        <div className="cs-card-inner">
          <span className="cs-num">05</span>
          <div className="cs-icon"><svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></div>
          <div className="cs-title">Commitment to Quality</div>
          <div className="cs-divider"></div>
          <div className="cs-body">We are dedicated to delivering high-quality products and services that meet the demanding requirements of defense and security operations.</div>
        </div>
      </div>

      {/* Card 6 */}
      <div className="cs-card" id="cc6">
        <div className="cs-card-inner">
          <span className="cs-num">06</span>
          <div className="cs-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg></div>
          <div className="cs-title">Customer-Focused Approach</div>
          <div className="cs-divider"></div>
          <div className="cs-body">We work closely with our clients to understand their operational needs and provide tailored solutions that deliver long-term value and performance.</div>
        </div>
      </div>

      {/* Card 7 */}
      <div className="cs-card" id="cc7">
        <div className="cs-card-inner">
          <span className="cs-num">07</span>
          <div className="cs-icon"><svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></div>
          <div className="cs-title">Reliability &amp; Integrity</div>
          <div className="cs-divider"></div>
          <div className="cs-body">Our business is built on trust, professionalism, transparency, and long-term relationships with both our partners and customers.</div>
        </div>
      </div>

      {/* Card 8 */}
      <div className="cs-card" id="cc8">
        <div className="cs-card-inner">
          <span className="cs-num">08</span>
          <div className="cs-icon"><svg viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg></div>
          <div className="cs-title">Supporting National Security</div>
          <div className="cs-divider"></div>
          <div className="cs-body">We are proud to contribute to the safety, security, and operational readiness of organizations responsible for protecting the United Arab Emirates and its people.</div>
        </div>
      </div>

    
      
    </div>{/* /cs-track */}
  </div>{/* /carousel-root */}
  <div className="cs-hint">scroll to explore</div>
</section>
</div>{/* /BG WRAPPER */}

    </section>
  );
}

function Footer() {
  const [activeCap, setActiveCap] = React.useState(null);

  return (
    <>
      <footer className="foot" id="footer">
        <div className="foot-grid">
          <div style={{ display: "inline-block", verticalAlign: "top", maxWidth: 265 }}>
            <div className="brand" style={{ marginBottom: 18 }}>
              <img src="assets/wolfsbane-logo-new.png" alt="WolfSbane"
              style={{ width: "100%", height: "auto", display: "block", objectFit: "contain", mixBlendMode: "screen", marginLeft: -7 }} />
            </div>
            <p style={{ color: "var(--fg-mute)", fontSize: 13, lineHeight: 1.6, width: "100%", margin: 0, textAlign: "left", wordBreak: "break-word" }}>
              UAE-based defense equipment supplier. Tactical, CBRN, communication,
              and military support equipment for those who operate at the edge.
            </p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="why-choose-us.html">Why WolfSbane</a></li>
              <li><a href="#footer">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>9th Floor, Office No. 902, Bldg. No. 6<br />Al Nahyan-E25, Abu Dhabi, UAE</li>
              <li><a href="mailto:info@wolfsbane.ae">info@wolfsbane.ae</a></li>
              <li>+971 2 677 9991</li>
            </ul>
            <a href="https://maps.app.goo.gl/2Ug5XCJnb61bKFUJA" target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 14,
                fontSize: 11, fontFamily: "JetBrains Mono, monospace", letterSpacing: "0.1em",
                color: "var(--accent)", textDecoration: "none", opacity: 0.85,
                transition: "opacity 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.opacity = 1}
              onMouseLeave={e => e.currentTarget.style.opacity = 0.85}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                <circle cx="12" cy="9" r="2.5"/>
              </svg>
              VIEW ON MAP
            </a>
          </div>
          <div>
            <div className="foot-map" style={{ marginTop: 0, width: "100%", height: 120 }}>
              <iframe
                src="https://maps.google.com/maps?q=24.46349,54.38602&z=15&output=embed"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Wolfsbane HQ Location"
              />
            </div>
          </div>
        </div>
        <div className="copy">
          <span>Â© 2026 WOLFSBANE DEFâ€“SUP Â· ALL RIGHTS RESERVED</span>
          <span>BUILD 24.05 Â· UAE</span>
        </div>
      </footer>

      {activeCap && capabilitiesData[activeCap] && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center",
          background: "rgba(0,0,0,0.85)", backdropFilter: "blur(6px)"
        }} onClick={() => setActiveCap(null)}>
          <div style={{
            background: "var(--panel)", border: "1px solid rgba(255,255,255,0.1)", padding: "40px", maxWidth: "600px", width: "90%",
            position: "relative", borderRadius: "8px", boxShadow: "0 20px 40px rgba(0,0,0,0.5)"
          }} onClick={e => e.stopPropagation()}>
            <button onClick={() => setActiveCap(null)} style={{
              position: "absolute", top: "20px", right: "20px", background: "none", border: "none", color: "var(--fg-mute)",
              cursor: "pointer", fontSize: "28px", lineHeight: 1
            }}>&times;</button>
            <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "11px", color: "var(--accent)", letterSpacing: "0.22em", textTransform: "uppercase", marginBottom: "16px" }}>
              Capability Detail
            </div>
            <h3 style={{ fontFamily: "Bebas Neue, sans-serif", fontSize: "42px", color: "white", margin: "0 0 16px", letterSpacing: "0.03em" }}>
              {capabilitiesData[activeCap].title}
            </h3>
            <p style={{ color: "var(--fg-mute)", fontSize: "15px", lineHeight: 1.7, margin: 0, textAlign: "justify" }}>
              {capabilitiesData[activeCap].text}
            </p>
          </div>
        </div>
      )}
    </>
  );
}

/* ============================================================ */
/* Tweaks Panel                                                  */
/* ============================================================ */

function WBTweaks({ onHeroVariantChange }) {
  const [t, setTweak] = useTweaks(window.WB_TWEAK_DEFAULTS);

  // Apply accent (map base -> highlight)
  useEffect(() => {
    const map = {
      "#B39255": "#D4AF78", // gold / ochre (system)
      "#c8362d": "#f0463c", // tactical red
      "#3ca2d9": "#52c2ef", // ice
      "#7a8a3c": "#a3b855", // olive
      "#d97a3c": "#f0954e" // ember
    };
    const a = t.accent || "#B39255";
    const a2 = map[a] || a;
    document.documentElement.style.setProperty("--accent", a);
    document.documentElement.style.setProperty("--accent-2", a2);
    document.documentElement.style.setProperty("--hud", a);
  }, [t.accent]);

  useEffect(() => {
    document.body.setAttribute("data-density", t.density);
  }, [t.density]);

  useEffect(() => {
    onHeroVariantChange && onHeroVariantChange(t.heroVariant);
  }, [t.heroVariant]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Accent">
        <TweakColor
          label="Palette"
          value={t.accent}
          options={["#B39255", "#c8362d", "#3ca2d9", "#7a8a3c"]}
          onChange={(v) => setTweak("accent", v)} />
        
      </TweakSection>

      <TweakSection label="Layout">
        <TweakRadio
          label="Density"
          value={t.density}
          options={["compact", "standard", "spacious"]}
          onChange={(v) => setTweak("density", v)} />
        
      </TweakSection>

      <TweakSection label="Hero">
        <TweakRadio
          label="Background"
          value={t.heroVariant}
          options={["cinematic", "flat"]}
          onChange={(v) => setTweak("heroVariant", v)} />
        
      </TweakSection>
    </TweaksPanel>);

}

function openProduct(code) {
  window.location.hash = `#product=${code}`;
  window.scrollTo({ top: 0, behavior: "instant" });
}

function closeProduct() {
  history.pushState("", document.title, window.location.pathname + window.location.search);
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}

function useHashRoute() {
  const parse = () => {
    const h = window.location.hash || "";
    const productMatch = h.match(/#product=(.+)/);
    if (productMatch) return { kind: "product", code: decodeURIComponent(productMatch[1]) };
    const catalogMatch = h.match(/#catalog=(.+)/);
    if (catalogMatch) return { kind: "catalog", name: decodeURIComponent(catalogMatch[1]) };
    if (h === "#suppliers") return { kind: "suppliers" };
    return { kind: "home" };
  };
  const [route, setRoute] = useState(parse);
  useEffect(() => {
    const onHash = () => setRoute(parse());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return route;
}

// kept for back-compat with any code that imports it
function useProductRoute() {
  const r = useHashRoute();
  return r.kind === "product" ? r.code : null;
}

function ProductDetail({ code }) {
  const product = PRODUCT_BY_CODE[code];
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [code]);

  if (!product) {
    return (
      <main style={{ minHeight: "100vh", paddingTop: 140, color: "white", textAlign: "center" }}>
        <h2 className="sec-h">Product not found.</h2>
        <button className="btn" onClick={closeProduct} style={{ marginTop: 24 }}>
          â† Back to Catalogue
        </button>
      </main>);

  }

  const related = product.category.items.filter((it) => it.code !== product.code);

  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh", paddingTop: 90 }}>
      {/* Breadcrumb / back */}
      <div style={{
        maxWidth: 1400, margin: "0 auto",
        padding: "32px 56px 24px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        borderBottom: "1px solid var(--line)", flexWrap: "wrap", gap: 16
      }}>
        <div style={{
          fontFamily: "JetBrains Mono, monospace", fontSize: 11,
          color: "var(--fg-mute)", letterSpacing: "0.22em", textTransform: "uppercase"
        }}>
          <a href="#" onClick={(e) => {e.preventDefault();closeProduct();}}
          style={{ color: "var(--fg-mute)", textDecoration: "none" }}>
            Home
          </a>
          <span style={{ margin: "0 12px", color: "var(--fg-dim)" }}>/</span>
          <a href="#" onClick={(e) => {e.preventDefault();closeProduct();setTimeout(() => {
              const el = document.getElementById("products");
              if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 8, behavior: "smooth" });
            }, 60);}} style={{ color: "var(--fg-mute)", textDecoration: "none" }}>
            Products
          </a>
          <span style={{ margin: "0 12px", color: "var(--fg-dim)" }}>/</span>
          <span style={{ color: "var(--accent)" }}>{product.category.short}</span>
          <span style={{ margin: "0 12px", color: "var(--fg-dim)" }}>/</span>
          <span style={{ color: "white" }}>{product.code}</span>
        </div>
        <button onClick={closeProduct} className="btn" style={{ padding: "10px 16px" }}>
          â† Back
        </button>
      </div>

      {/* Main row */}
      <section style={{
        maxWidth: 1400, margin: "0 auto",
        padding: "56px 56px 80px",
        display: "grid",
        gridTemplateColumns: "minmax(0, 1.2fr) minmax(0, 1fr)",
        gap: 56,
        alignItems: "start"
      }} className="product-detail-row">

        {/* Image column */}
        <div>
          <div style={{
            position: "relative",
            aspectRatio: "4/3",
            background: "#15181d",
            border: "1px solid var(--line)",
            overflow: "hidden"
          }}>
            <img src={product.img} alt={product.name}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />

            {/* corner brackets */}
            <span style={{ position: "absolute", top: 14, left: 14, width: 18, height: 18, borderTop: "1.5px solid var(--accent)", borderLeft: "1.5px solid var(--accent)" }}></span>
            <span style={{ position: "absolute", top: 14, right: 14, width: 18, height: 18, borderTop: "1.5px solid var(--accent)", borderRight: "1.5px solid var(--accent)" }}></span>
            <span style={{ position: "absolute", bottom: 14, left: 14, width: 18, height: 18, borderBottom: "1.5px solid var(--accent)", borderLeft: "1.5px solid var(--accent)" }}></span>
            <span style={{ position: "absolute", bottom: 14, right: 14, width: 18, height: 18, borderBottom: "1.5px solid var(--accent)", borderRight: "1.5px solid var(--accent)" }}></span>

            {/* code chip */}
            <div style={{
              position: "absolute", top: 18, left: 50,
              fontFamily: "JetBrains Mono, monospace", fontSize: 10,
              background: "rgba(11,11,13,0.7)",
              color: "var(--accent)",
              padding: "5px 10px",
              letterSpacing: "0.22em"
            }}>{product.code}</div>
          </div>

          {/* thumbnail strip (single image â€” placeholder for future gallery) */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginTop: 14 }}>
            {[0, 1, 2, 3].map((i) =>
            <div key={i} style={{
              aspectRatio: "1/1",
              background: "#15181d",
              border: i === 0 ? "1px solid var(--accent)" : "1px solid var(--line)",
              overflow: "hidden",
              opacity: i === 0 ? 1 : 0.45,
              cursor: i === 0 ? "default" : "pointer"
            }}>
                <img src={product.img} alt=""
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
            )}
          </div>
        </div>

        {/* Info column */}
        <div>
          <div className="sec-tag" style={{ marginBottom: 14 }}>
            {product.category.short} Â· {product.code}
          </div>
          <h1 className="display" style={{
            fontSize: "clamp(40px, 5vw, 72px)", color: "white",
            margin: 0, lineHeight: 0.96, letterSpacing: "0.02em",
            textWrap: "balance"
          }}>{product.name}</h1>

          <p style={{
            marginTop: 18, color: "var(--fg-mute)",
            fontSize: 15, lineHeight: 1.6, textWrap: "pretty"
          }}>{product.desc || product.category.blurb}</p>

          {/* spec table */}
          {product.specs &&
          <div style={{
            marginTop: 32,
            border: "1px solid var(--line)"
          }}>
              <div style={{
              padding: "12px 18px",
              background: "var(--bg-2)",
              fontFamily: "JetBrains Mono, monospace",
              fontSize: 10, color: "var(--accent)",
              letterSpacing: "0.26em", textTransform: "uppercase"
            }}>Specification</div>
              {product.specs.map(([k, v], i) =>
            <div key={k} style={{
              display: "grid",
              gridTemplateColumns: "180px 1fr",
              padding: "14px 18px",
              borderTop: "1px solid var(--line)",
              fontSize: 14
            }}>
                  <span style={{
                fontFamily: "JetBrains Mono, monospace",
                fontSize: 11, color: "var(--fg-mute)",
                letterSpacing: "0.2em", textTransform: "uppercase",
                alignSelf: "center"
              }}>{k}</span>
                  <span style={{ color: "white" }}>{v}</span>
                </div>
            )}
            </div>
          }

          {/* CTAs */}
          <div style={{ display: "flex", gap: 12, marginTop: 28, flexWrap: "wrap" }}>
            <button className="btn">Download Spec Sheet</button>
          </div>

          {/* meta strip */}
          <div style={{
            marginTop: 28,
            display: "flex", gap: 16, flexWrap: "wrap",
            fontFamily: "JetBrains Mono, monospace",
            fontSize: 10, color: "var(--fg-mute)",
            letterSpacing: "0.22em", textTransform: "uppercase"
          }}>
            <span className="pill"><span className="dot"></span>In Stock</span>
            <span className="pill"><span className="dot"></span>Lead 2â€“4 wks</span>
            <span className="pill"><span className="dot"></span>UAE MOD Approved</span>
          </div>
        </div>
      </section>

      {/* Related â€” same category, excluding current */}
      <section style={{
        maxWidth: 1400, margin: "0 auto",
        padding: "56px 56px 100px",
        borderTop: "1px solid var(--line)"
      }}>
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "end",
          marginBottom: 32, flexWrap: "wrap", gap: 16
        }}>
          <div>
            <div className="sec-tag">More from Â· {product.category.short}</div>
            <h2 className="sec-h" style={{ marginTop: 12, marginBottom: 0, fontSize: "clamp(28px, 3.4vw, 44px)" }}>
              Related Equipment.
            </h2>
          </div>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 14
        }} className="related-grid">
          {related.map((it) =>
          <article key={it.code}
          onClick={() => openProduct(it.code)}
          style={{
            position: "relative",
            aspectRatio: "4/5",
            background: "#15181d",
            border: "1px solid var(--line)",
            overflow: "hidden",
            cursor: "pointer",
            transition: "border-color .2s ease, transform .2s ease"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "var(--accent)";
            e.currentTarget.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "var(--line)";
            e.currentTarget.style.transform = "translateY(0)";
          }}>
              <img src={it.img} alt={it.name}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(180deg, rgba(11,11,13,0) 50%, rgba(11,11,13,0.9) 100%)"
            }}></div>
              <div style={{
              position: "absolute", top: 12, left: 12,
              fontFamily: "JetBrains Mono, monospace", fontSize: 9,
              color: "var(--accent)",
              background: "rgba(11,11,13,0.6)",
              padding: "3px 7px",
              letterSpacing: "0.22em"
            }}>{it.code}</div>
              <div style={{
              position: "absolute", bottom: 14, left: 14, right: 14,
              color: "white",
              fontFamily: "Inter, sans-serif",
              fontWeight: 500, fontSize: 13,
              letterSpacing: "0.01em",
              display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8
            }}>
                <span>{it.name}</span>
                <span style={{ color: "var(--accent)" }}>â†’</span>
              </div>
            </article>
          )}
        </div>
      </section>
    </main>);

}

/* ============================================================ */
/* Suppliers page                                                */
/* ============================================================ */

const SUPPLIER_DIRECTORY = [
{
  region: "EU Â· UK",
  items: [
  { name: "Avon Protection", country: "United Kingdom", role: "CBRN respirators & filtration", cat: "CBRN", est: "1885", logo: "" },
  { name: "Survitec Group", country: "United Kingdom", role: "Survival & inflatable systems", cat: "Shelters", est: "1840", logo: "" },
  { name: "Crye Precision", country: "USA / EU distribution", role: "Tactical apparel & plate carriers", cat: "Tacticals", est: "1999", logo: "" },
  { name: "MSA Safety", country: "Germany / USA", role: "Respiratory protection & detection", cat: "CBRN", est: "1914", logo: "" },
  { name: "Beretta Defense Tech.", country: "Italy", role: "Small arms & integrated systems", cat: "Tacticals", est: "1526", logo: "" },
  { name: "Aimpoint", country: "Sweden", role: "Optronics & red-dot sights", cat: "Tacticals", est: "1974", logo: "" },
  { name: "ChemProtect CZ", country: "Czech Republic", role: "NATO-certified nerve agent antidotes â€” Melorix, DoublePen OA/PA and SinglePen autoinjectors for CBRN first response.", cat: "CBRN", est: "2010", logo: "assets/suppliers/chemprotect-logo.png", url: "https://www.chemprotect.cz" },
  { name: "Oritest", country: "Czech Republic", role: "CWA & TIC detection tubes, papers, decontamination kits (PDK / OR-3 / ODS-5) and CR-agent riot-control sprays.", cat: "CBRN", est: "1993", logo: "assets/suppliers/oritest-logo.png", url: "https://www.oritest.cz/en/products/" }]

},
{
  region: "USA Â· North America",
  items: [
  { name: "L3Harris Technologies", country: "United States", role: "Tactical radios & encryption", cat: "Comms", est: "1895", logo: "" },
  { name: "Motorola Solutions", country: "United States", role: "Mission-critical communications", cat: "Comms", est: "1928", logo: "" },
  { name: "Point Blank Enterprises", country: "United States", role: "Body armor & ballistic protection", cat: "Tacticals", est: "1973", logo: "" },
  { name: "FLIR Systems", country: "United States", role: "Thermal & detection systems", cat: "CBRN", est: "1978", logo: "" },
  { name: "5.11 Tactical", country: "United States", role: "Professional uniforms & duty gear", cat: "Uniforms", est: "2003", logo: "" },
  { name: "FAST-ACT", country: "United States", role: "Dry decontamination systems â€” pressurized cylinders, decon mitts, wipes, bulk powder and operational kits for CBRN, HazMat and first-responder deployments.", cat: "CBRN", est: "2001", logo: "assets/suppliers/fastact-logo.png", url: "#catalog=FAST-ACT" }]

},
{
  region: "Asia-Pacific",
  items: [
  { name: "ST Engineering", country: "Singapore", role: "Defense systems integration", cat: "Comms", est: "1967", logo: "" },
  { name: "Hanwha Defense", country: "South Korea", role: "Combat vehicles & weapons", cat: "Tacticals", est: "1952", logo: "" },
  { name: "Kazan Optical-Mechanical", country: "Asia-Pacific", role: "Optics & precision instruments", cat: "Tacticals", est: "1940", logo: "" }]

},
{
  region: "UAE Â· Regional",
  items: [
  { name: "EDGE Group", country: "United Arab Emirates", role: "Integrated defense ecosystem", cat: "Defense", est: "2019", logo: "" },
  { name: "International Golden Group", country: "United Arab Emirates", role: "Defense logistics & equipment", cat: "Defense", est: "1995", logo: "" },
  { name: "Caracal International", country: "United Arab Emirates", role: "Small arms manufacturing", cat: "Tacticals", est: "2007", logo: "" }]

}];


/* â”€â”€ World Map Overlay Animations â”€â”€ */
const WorldMapBg = () => {
  const toSVG = (lon, lat) => ({ x: (lon + 180) / 360 * 100, y: (90 - lat) / 180 * 50 });
  // Only 3 hubs â€” smaller, subtler
  const hubs = [
  { lon: 54.4, lat: 24.5, delay: 0 },
  { lon: 14.4, lat: 50.1, delay: 1.4 },
  { lon: -77.0, lat: 38.9, delay: 2.8 }];

  const uae = toSVG(54.4, 24.5);
  // Randomly scattered micro texture dots
  const micro = [
  { x: 22, y: 17 }, { x: 35, y: 21 }, { x: 49, y: 13 }, { x: 62, y: 20 }, { x: 74, y: 25 },
  { x: 57, y: 32 }, { x: 43, y: 36 }, { x: 83, y: 27 }, { x: 91, y: 21 }, { x: 77, y: 39 },
  { x: 28, y: 40 }, { x: 55, y: 44 }, { x: 68, y: 42 }, { x: 18, y: 29 }, { x: 88, y: 33 }];

  return (
    <svg viewBox="0 0 100 50" preserveAspectRatio="xMidYMid slice"
    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 2 }}>
      <defs><style>{`
        @keyframes wb-ring{0%{r:0.28;stroke-opacity:0.85}100%{r:1.8;stroke-opacity:0}}
        @keyframes wb-micro{0%,100%{opacity:0.06}50%{opacity:0.32}}
      `}</style></defs>
      {/* micro texture dots */}
      {micro.map((d, i) =>
      <circle key={i} cx={d.x} cy={d.y} r={0.12} fill="#D4A843"
      style={{ animation: `wb-micro ${2.4 + i % 4 * 0.5}s ease-in-out infinite ${(i * 0.41).toFixed(1)}s` }} />
      )}
      {/* connection lines from UAE */}
      {hubs.filter((_, i) => i > 0).map((h, i) => {
        const p = toSVG(h.lon, h.lat);
        return <line key={i} x1={uae.x} y1={uae.y} x2={p.x} y2={p.y}
        stroke="#D4A843" strokeWidth={0.1} strokeDasharray="0.4 0.7" opacity={0.3} />;
      })}
      {/* hub pulses â€” small rings */}
      {hubs.map((h, i) => {
        const p = toSVG(h.lon, h.lat);
        return <g key={i}>
          <circle cx={p.x} cy={p.y} r={0.28} fill="none" stroke="#D4A843" strokeWidth={0.1}
          style={{ animation: `wb-ring 2.8s ease-out infinite ${h.delay}s` }} />
          <circle cx={p.x} cy={p.y} r={0.28} fill="none" stroke="#D4A843" strokeWidth={0.07}
          style={{ animation: `wb-ring 2.8s ease-out infinite ${h.delay + 0.9}s` }} />
          <circle cx={p.x} cy={p.y} r={0.22} fill="#D4A843" opacity={0.95} />
        </g>;
      })}
    </svg>);

};

function Suppliers() {
  return (
    <main style={{ background: "#0a0700", minHeight: "100vh", paddingTop: 0 }}>
      {/* Top header */}
      <section style={{
        position: "relative",
        padding: "90px 56px 72px",
        borderBottom: "1px solid #1a1200",
        overflow: "hidden",
        background: "#0a0700",
        backgroundImage: "url('assets/supplier-map.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center center"
      }}>
        {/* dark overlay so text is readable */}
        <div style={{ position: "absolute", inset: 0, background: "rgba(5,3,0,0.38)", zIndex: 1, pointerEvents: "none" }}></div>
        <WorldMapBg />

        <div style={{ maxWidth: 1400, margin: "0 auto", position: "relative", zIndex: 2 }}>
          <div className="sec-tag" style={{ color: "var(--accent)" }}>Global Network Â· Vetted Partners</div>
          <h1 className="display" style={{
            fontSize: "clamp(48px, 7vw, 112px)",
            color: "#ffffff", margin: "16px 0 18px",
            letterSpacing: "0.02em", lineHeight: 0.94,
            textWrap: "balance"
          }}>Our International<br />Supplier Network.</h1>
          <p className="lede" style={{ maxWidth: "60ch", color: "rgba(255,255,255,0.65)" }}>
            WolfSbane maintains direct procurement relationships with internationally
            recognized defense manufacturers and technology providers across Europe,
            North America, Asia-Pacific and the UAE â€” ensuring authenticated provenance,
            consistent quality and fast turnaround on operational orders.
          </p>

          {/* Stat strip */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            border: "1px solid rgba(255,153,0,0.25)",
            marginTop: 48,
            background: "rgba(0,0,0,0.55)",
            backdropFilter: "blur(8px)"
          }} className="supplier-stats">
            {[
            ["25", "Global Suppliers"],
            ["15", "Countries Represented"],
            ["30", "Equipment Categories"],
            ["ISO", "9001:2015 Compliant"]].
            map(([n, l], i) =>
            <div key={l} style={{
              padding: "28px 24px",
              borderRight: i < 3 ? "1px solid rgba(255,153,0,0.2)" : "0"
            }}>
                <div className="display" style={{
                fontSize: 56,
                letterSpacing: "0.02em", lineHeight: 1,
                color: "#F0EEEA"
              }}>{n}</div>
                <div style={{
                marginTop: 10,
                fontFamily: "JetBrains Mono, monospace",
                fontSize: 11, color: "rgba(255,255,255,0.5)",
                letterSpacing: "0.2em", textTransform: "uppercase"
              }}>{l}</div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Single flat supplier grid */}
      <section style={{
        padding: "72px 56px",
        borderBottom: "1px solid #D8DADD",
        background: "#F4F5F6"
      }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 14
          }} className="supplier-grid">
            {(() => {
              const all = SUPPLIER_DIRECTORY.flatMap((r) => r.items);
              const featured = all.filter((s) => s.logo);
              const rest = all.filter((s) => !s.logo);
              return [...featured, ...rest].slice(0, 8);
            })().map((s, i) =>
            <article key={s.name}
            onClick={(e) => { if (!s.url) return; if (s.url.startsWith("#")) { window.location.hash = s.url; } else { window.open(s.url, "_blank", "noopener,noreferrer"); } }}
            style={{
              position: "relative",
              padding: "26px 26px 22px",
              background: "#FFFFFF",
              border: "1px solid #D8DADD",
              borderRadius: 8,
              minHeight: 220,
              display: "flex", flexDirection: "column",
              cursor: s.url ? "pointer" : "default",
              transition: "border-color .2s ease, box-shadow .2s ease",
              textDecoration: "none"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--accent)";
              e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "#D8DADD";
              e.currentTarget.style.boxShadow = "none";
            }}>
                <div style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                marginBottom: 18
              }}>
                  <span style={{
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: 10, color: "var(--accent)",
                  letterSpacing: "0.24em"
                }}>SUP Â· {String(i + 1).padStart(2, "0")}</span>
                  <span style={{
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: 10, color: "var(--fg-dim)",
                  letterSpacing: "0.18em"
                }}>EST. {s.est}</span>
                </div>

                {/* logo placeholder */}
                <div style={{
                width: "100%", height: 88,
                background: "#6B7280",
                border: s.logo ? "none" : "1px dashed #D8DADD",
                borderRadius: 4,
                display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: 18,
                overflow: "hidden"
              }} data-supplier-logo={s.name}>
                  {s.logo ?
                <img src={s.logo} alt={`${s.name} logo`}
                style={{ maxWidth: "82%", maxHeight: "74%", objectFit: "contain", display: "block" }} /> :


                <span style={{
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: 10, color: "#9097A0",
                  letterSpacing: "0.24em", textTransform: "uppercase"
                }}>Logo</span>
                }
                </div>

                <h3 style={{
                fontFamily: "Bebas Neue, sans-serif",
                fontSize: 26, color: "#0B0B0D", margin: 0,
                letterSpacing: "0.02em", lineHeight: 1.05
              }}>{s.name}</h3>
                <div style={{
                marginTop: 6,
                fontFamily: "JetBrains Mono, monospace",
                fontSize: 11, color: "#9097A0",
                letterSpacing: "0.18em", textTransform: "uppercase"
              }}>{s.country}</div>

                <p style={{
                marginTop: 14, marginBottom: 18,
                color: "#5A6068", fontSize: 13, lineHeight: 1.55,
                flex: 1
              }}>{s.role}</p>

                <div style={{
                paddingTop: 14,
                borderTop: "1px solid #E5E7EB",
                display: "flex", justifyContent: "space-between", alignItems: "center"
              }}>
                  <span className="pill" style={{ fontSize: 9 }}>
                    <span className="dot"></span>{s.cat}
                  </span>
                  {s.url ?
                <a href={s.url} target={s.url.startsWith("#") ? "_self" : "_blank"} rel="noopener noreferrer" style={{
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: 11, color: "var(--accent)",
                  letterSpacing: "0.22em", textDecoration: "none"
                }}>VISIT â†’</a> :

                <span style={{
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: 11, color: "var(--accent)",
                  letterSpacing: "0.22em"
                }}>VERIFIED â†’</span>
                }
                </div>
              </article>
            )}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section style={{
        padding: "100px 56px",
        background: "var(--bg-2)",
        borderBottom: "1px solid var(--line)"
      }}>
        <div style={{
          maxWidth: 1100, margin: "0 auto", textAlign: "center"
        }}>
          <div className="sec-tag" style={{ justifyContent: "center", display: "inline-flex" }}>
            Procurement Inquiries
          </div>
          <h2 className="display" style={{
            fontSize: "clamp(36px, 5vw, 72px)",
            color: "white", margin: "18px 0 16px",
            letterSpacing: "0.02em", lineHeight: 0.96,
            textWrap: "balance"
          }}>Need a Supplier We Don't List?</h2>
          <p className="lede" style={{
            maxWidth: "60ch", margin: "0 auto 28px"
          }}>
            Our procurement network extends beyond this public directory. If you have
            a specific manufacturer, equipment specification or sourcing requirement,
            our account officers can locate and qualify it.
          </p>
          <div style={{ display: "inline-flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            <a href="#" onClick={(e) => {
              e.preventDefault();
              window.location.hash = "";
              setTimeout(() => {
                const el = document.getElementById("contact");
                if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 8, behavior: "smooth" });
              }, 100);
            }} className="btn primary">
              Open Procurement Channel <span className="arrow">â†’</span>
            </a>
            <a href="#" onClick={(e) => {e.preventDefault();window.location.hash = "";window.scrollTo({ top: 0, behavior: "instant" });}} className="btn">
              â† Back to Home
            </a>
          </div>
        </div>
      </section>
    </main>);

}

/* ============================================================ */
/* Supplier Catalog                                              */
/* ============================================================ */

function ProductDetailsModal({ product, onClose }) {
  const [currentIdx, setCurrentIdx] = useState(0);

  // Reset index when product changes
  useEffect(() => {
    setCurrentIdx(0);
  }, [product]);

  const [touchStart, setTouchStart] = useState(null);

  if (!product) return null;

  const validImages = (product.images || [product.image]).filter(img => /\.(png|jpe?g|gif|webp)$/i.test(img));
  const images = validImages.length > 0 ? validImages : [product.image];
  const hasMultiple = images.length > 1;

  const nextImg = (e) => {
    if (e) e.stopPropagation();
    setCurrentIdx(i => (i + 1) % images.length);
  };
  const prevImg = (e) => {
    if (e) e.stopPropagation();
    setCurrentIdx(i => (i - 1 + images.length) % images.length);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") nextImg();
    if (e.key === "ArrowLeft") prevImg();
    if (e.key === "Escape") onClose();
  };

  const handleTouchStart = (e) => setTouchStart(e.touches[0].clientX);
  const handleTouchEnd = (e) => {
    if (!touchStart) return;
    const touchEnd = e.changedTouches[0].clientX;
    if (touchStart - touchEnd > 50) nextImg();
    if (touchStart - touchEnd < -50) prevImg();
    setTouchStart(null);
  };

  return (
    <div style={{
      position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: "rgba(0,0,0,0.8)", zIndex: 9999,
      display: "flex", justifyContent: "center", alignItems: "center",
      padding: 24, backdropFilter: "blur(4px)"
    }} onClick={onClose} onKeyDown={handleKeyDown} tabIndex={0} ref={el => el && el.focus()}>
      <div style={{
        backgroundColor: "#111214", border: "1px solid #30343D",
        borderRadius: 8, maxWidth: 600, width: "100%", padding: 24,
        position: "relative"
      }} onClick={e => e.stopPropagation()}
      onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        <button onClick={onClose} style={{
          position: "absolute", top: 12, right: 12,
          background: "none", border: "none", color: "#9097A0",
          fontSize: 24, cursor: "pointer", zIndex: 10
        }}>Ã—</button>

        <div style={{ textAlign: "center", marginBottom: 20, position: "relative", height: 300, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {images.map((img, i) => (
            <img key={i} src={img} alt={product.name} style={{
              maxWidth: "100%", maxHeight: "100%", objectFit: "contain", borderRadius: 4,
              position: "absolute", transition: "opacity 0.3s ease",
              opacity: currentIdx === i ? 1 : 0, pointerEvents: currentIdx === i ? "auto" : "none"
            }} />
          ))}

          {hasMultiple && (
            <>
              <button onClick={prevImg} style={{
                position: "absolute", left: -10, top: "50%", transform: "translateY(-50%)",
                background: "rgba(0,0,0,0.5)", border: "1px solid rgba(255,255,255,0.1)", color: "white", padding: "12px",
                cursor: "pointer", borderRadius: "50%", fontSize: 18, zIndex: 2, display: "flex", alignItems: "center", justifyContent: "center"
              }}>â€¹</button>
              <button onClick={nextImg} style={{
                position: "absolute", right: -10, top: "50%", transform: "translateY(-50%)",
                background: "rgba(0,0,0,0.5)", border: "1px solid rgba(255,255,255,0.1)", color: "white", padding: "12px",
                cursor: "pointer", borderRadius: "50%", fontSize: 18, zIndex: 2, display: "flex", alignItems: "center", justifyContent: "center"
              }}>â€º</button>
              <div style={{
                position: "absolute", bottom: -10, left: "50%", transform: "translateX(-50%)",
                display: "flex", gap: 6, zIndex: 2
              }}>
                {images.map((_, i) => (
                  <div key={i} style={{
                    width: 6, height: 6, borderRadius: "50%",
                    background: currentIdx === i ? "var(--accent)" : "#40444D",
                    transition: "background 0.3s ease"
                  }} />
                ))}
              </div>
            </>
          )}
        </div>
        <h3 style={{
          fontFamily: "Bebas Neue, sans-serif", fontSize: 28, color: "white", margin: "24px 0 12px 0", letterSpacing: "0.02em"
        }}>{product.name}</h3>
        <p style={{
          color: "#A0A7B0", fontSize: 14, lineHeight: 1.6, margin: 0
        }}>{product.description}</p>
      </div>
    </div>
  );
}

function SupplierCatalog({ name }) {
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  const products = name === "FAST-ACT" ? FAST_ACT_PRODUCTS : [];
  const logo = name === "FAST-ACT" ? "assets/suppliers/fastact-logo-new.png" : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <main style={{ backgroundColor: "#0B0B0D", minHeight: "100vh", padding: "120px 24px 60px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 48 }}>
          <div>
            
            <h1 className="display" style={{ color: "white", fontSize: "clamp(32px, 4vw, 56px)", margin: 0 }}>
              {name} Catalog
            </h1>
          </div>
        </div>
        
        {products.length === 0 ? (
          <p style={{ color: "#9097A0" }}>No products found for this catalog.</p>
        ) : (
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24
          }}>
            <style>{`
              .catalog-card:hover .catalog-hover-overlay { opacity: 1 !important; }
              .catalog-card:hover .catalog-img { transform: scale(1.05) !important; }
            `}</style>
            {products.map(p => {
              const validImages = (p.images || [p.image]).filter(img => /\.(png|jpe?g|gif|webp)$/i.test(img));
              const images = validImages.length > 0 ? validImages : [p.image];
              const imgCount = images.length;
              return (
                <div key={p.id} onClick={() => setSelectedProduct(p)} style={{
                  backgroundColor: "#16181A", border: "1px solid #30343D", borderRadius: 8,
                  overflow: "hidden", cursor: "pointer", transition: "all 0.3s ease",
                  position: "relative"
                }}
                className="catalog-card"
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = "var(--accent)";
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.4)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = "#30343D";
                  e.currentTarget.style.transform = "none";
                  e.currentTarget.style.boxShadow = "none";
                }}>
                  <div style={{ height: 200, backgroundColor: "#111214", padding: 16, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                    <img src={images[0]} alt={p.name} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", transition: "transform 0.3s ease" }} className="catalog-img" />
                    
                    {/* Hover overlay */}
                    <div className="catalog-hover-overlay" style={{
                      position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.6)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      opacity: 0, transition: "opacity 0.2s ease"
                    }}>
                      <span style={{
                        color: "white", fontFamily: "Inter, sans-serif", fontSize: 13,
                        fontWeight: 500, letterSpacing: "0.05em", display: "flex", alignItems: "center", gap: 6,
                        border: "1px solid rgba(255,255,255,0.2)", padding: "8px 16px", borderRadius: 20,
                        backgroundColor: "rgba(255,255,255,0.05)", backdropFilter: "blur(2px)"
                      }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
                        View Details
                      </span>
                    </div>

                    {/* Image count badge */}
                    {imgCount > 1 && (
                      <div style={{
                        position: "absolute", top: 12, right: 12, backgroundColor: "rgba(0,0,0,0.7)",
                        padding: "4px 8px", borderRadius: 4, color: "white", fontSize: 11,
                        fontFamily: "Inter, sans-serif", fontWeight: 600, border: "1px solid #30343D",
                        display: "flex", alignItems: "center", gap: 4
                      }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                        {imgCount}
                      </div>
                    )}
                  </div>
                  <div style={{ padding: 16 }}>
                    <h4 style={{
                      fontFamily: "Bebas Neue, sans-serif", fontSize: 20, color: "white", margin: 0, letterSpacing: "0.02em"
                    }}>{p.name}</h4>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      <ProductDetailsModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </main>
  );
}

/* ============================================================ */
/* App                                                           */
/* ============================================================ */

function App() {
  const [active, setActive] = useState("hero");
  const [heroVariant, setHeroVariant] = useState(window.WB_TWEAK_DEFAULTS.heroVariant);
  const route = useHashRoute();

  useEffect(() => {
    if (route.kind !== "home") return;
    const sections = ["hero", "about", "trust", "why", "vision", "contact"];
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id);
      });
    }, { threshold: 0.4 });
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [route.kind]);

  const goHome = () => {
    window.location.hash = "";
    setTimeout(() => {
      history.replaceState("", document.title, window.location.pathname + window.location.search);
    }, 10);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const onJump = (id) => {
    // Suppliers page â†’ its own route
    if (id === "suppliers") {
      window.location.hash = "#suppliers";
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    // From a sub-page, exit first then scroll
    if (route.kind !== "home") {
      goHome();
      setTimeout(() => {
        const el = document.getElementById(id);
        if (!el) return;
        const top = el.getBoundingClientRect().top + window.scrollY - 96;
        window.scrollTo({ top, behavior: "smooth" });
      }, 80);
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top, behavior: "smooth" });
  };

  if (route.kind === "catalog") {
    return (
      <>
        <Nav active={"suppliers"} onJump={onJump} />
        <SupplierCatalog name={route.name} />
        <WBTweaks onHeroVariantChange={setHeroVariant} />
      </>);
  }

  if (route.kind === "product") {
    return (
      <>
        <Nav active={"suppliers"} onJump={onJump} />
        <ProductDetail code={route.code} />
        <Footer />
        <WBTweaks onHeroVariantChange={setHeroVariant} />
      </>);

  }

  if (route.kind === "suppliers") {
    return (
      <>
        <Nav active={"suppliers"} onJump={onJump} />
        <Suppliers />
        <Footer />
        <WBTweaks onHeroVariantChange={setHeroVariant} />
      </>);

  }

  return (
    <>
      <Nav active={active} onJump={onJump} />
      <Hero heroVariant={heroVariant} />
      <About />
      <Trust />
      <VisionMission />
      <Contact />
      <Exhibitions />
      <Footer />
      <WBTweaks onHeroVariantChange={setHeroVariant} />
    </>);

}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
