export function showToast(msg: string) {
  if (typeof document === 'undefined') return;
  let el = document.getElementById('hk-toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'hk-toast';
    Object.assign(el.style, {
      position: 'fixed', top: '16px', left: '50%', transform: 'translateX(-50%)',
      background: '#151f36', color: '#fff', border: '2px solid #e2be48',


      padding: '10px 18px', borderRadius: '14px', fontWeight: '800', fontSize: '13px',
      zIndex: '99999', boxShadow: '0 8px 24px rgba(0,0,0,0.35)', transition: 'opacity 0.25s',
      maxWidth: '90vw', textAlign: 'center', pointerEvents: 'none'
    });
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.style.opacity = '1';
  setTimeout(() => { if (el) el.style.opacity = '0'; }, 2600);
}
