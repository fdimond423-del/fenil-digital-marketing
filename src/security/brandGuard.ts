import { SITE } from '../data/siteData';

const ALLOWED_HOST_PATTERNS = [
  /^localhost$/i,
  /^127\.0\.0\.1$/,
  /^\[::1\]$/,
  /(^|\.)fenildigitalmarketing\.com$/i,
  /\.web\.app$/i,
  /\.firebaseapp\.com$/i,
  /\.github\.io$/i,
  /\.pages\.dev$/i,
  /\.vercel\.app$/i,
  /\.netlify\.app$/i,
];

function isAuthorizedHost(hostname: string): boolean {
  if (!hostname) return true;
  return ALLOWED_HOST_PATTERNS.some((re) => re.test(hostname));
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

/**
 * Runtime defense-in-depth brand protection:
 * 1. Clickjacking / unauthorized iframe escape
 * 2. Clone-domain detection banner
 * 3. Brand asset right-click / drag / View-Source shortcut deterrence (preserving form usability)
 */
export function initBrandProtection(): () => void {
  if (typeof window === 'undefined') return () => {};

  // 1. Prevent embedding inside unauthorized iframes
  if (window.self !== window.top) {
    try {
      window.top!.location.replace(window.location.href);
    } catch {
      document.documentElement.innerHTML = '';
    }
  }

  // 2. Host allowlist guard against static domain cloning
  if (!isAuthorizedHost(window.location.hostname)) {
    const lockNotice = document.createElement('div');
    lockNotice.setAttribute('role', 'alert');
    lockNotice.style.cssText =
      'position:fixed;inset:0;z-index:99999;background:#070609;color:#f7f4f0;display:grid;place-items:center;padding:32px;text-align:center;font-family:sans-serif;';
    lockNotice.innerHTML = `<div style="max-width:520px;border:1px solid rgba(255,122,0,0.45);border-radius:20px;padding:32px;background:#0e0c10;">
      <p style="color:#ff9e2c;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;font-size:12px;margin:0 0 10px;">Official Intellectual Property Notice</p>
      <h1 style="font-size:24px;margin:0 0 12px;">Unauthorized Mirror Detected</h1>
      <p style="color:#aba39c;font-size:15px;line-height:1.5;margin:0 0 20px;">This design &amp; software system belongs exclusively to ${SITE.brand} (${SITE.founder.name}).</p>
      <a href="${SITE.domain}" style="display:inline-block;padding:12px 22px;border-radius:999px;background:#ff7a00;color:#070609;font-weight:700;text-decoration:none;">Visit Official Site</a>
    </div>`;
    document.body.innerHTML = '';
    document.body.appendChild(lockNotice);
    return () => {};
  }

  // 3. Deter casual asset saving, dragging & view-source/devtools shortcuts
  const onContextMenu = (e: MouseEvent) => {
    if (isEditableTarget(e.target)) return;
    e.preventDefault();
  };

  const onDragStart = (e: DragEvent) => {
    if (isEditableTarget(e.target)) return;
    e.preventDefault();
  };

  const onCopy = (e: ClipboardEvent) => {
    if (isEditableTarget(e.target)) return;
    e.preventDefault();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (isEditableTarget(e.target)) return;
    const key = e.key.toUpperCase();
    const ctrlOrCmd = e.ctrlKey || e.metaKey;
    if (
      key === 'F12' ||
      (ctrlOrCmd && e.shiftKey && (key === 'I' || key === 'J' || key === 'C')) ||
      (ctrlOrCmd && (key === 'U' || key === 'S'))
    ) {
      e.preventDefault();
    }
  };

  document.addEventListener('contextmenu', onContextMenu);
  document.addEventListener('dragstart', onDragStart);
  document.addEventListener('copy', onCopy);
  window.addEventListener('keydown', onKeyDown);

  return () => {
    document.removeEventListener('contextmenu', onContextMenu);
    document.removeEventListener('dragstart', onDragStart);
    document.removeEventListener('copy', onCopy);
    window.removeEventListener('keydown', onKeyDown);
  };
}
