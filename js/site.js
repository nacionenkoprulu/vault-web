/* ───────────────────────────────────────────────────────────────────────────
   Vault Web — Shared Interactive Utilities (no backend, no tracking)
   ─────────────────────────────────────────────────────────────────────────── */

const VAULT_EMAIL = 'vaultpassmanager@gmail.com';

function copyTextWithFeedback(text, btn, defaultLabel, copiedLabel) {
  const onDone = () => {
    if (!btn) return;
    const prev = btn.textContent;
    btn.textContent = copiedLabel || defaultLabel || '✓';
    btn.dataset.copied = 'true';
    const live = document.getElementById('liveStatus');
    if (live) live.textContent = copiedLabel || text;
    window.setTimeout(() => {
      btn.textContent = defaultLabel || prev;
      delete btn.dataset.copied;
    }, 1800);
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(onDone).catch(() => fallbackCopy(text, onDone));
  } else {
    fallbackCopy(text, onDone);
  }
}

function fallbackCopy(text, cb) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
  } catch {
    // ignore
  }
  document.body.removeChild(ta);
  cb();
}

function getCurrentDict() {
  const lang = localStorage.getItem('vault_web_lang') || 'tr';
  return (typeof TRANSLATIONS !== 'undefined' && TRANSLATIONS[lang]) || {};
}

/* Mobile menu */
function initMobileNav() {
  const toggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
  });
}

/* Landing page: live encryption toggle & password generator */
function initDemo() {
  const passDisplay = document.getElementById('passDisplay');
  const genBtn = document.getElementById('genSimBtn');
  const copyBtn = document.getElementById('copySimBtn');
  const toggleBtn = document.getElementById('toggleCipherBtn');

  if (genBtn && passDisplay) {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%^&*';
    genBtn.addEventListener('click', () => {
      const array = new Uint32Array(20);
      window.crypto.getRandomValues(array);
      let pass = '';
      for (let i = 0; i < 20; i++) {
        pass += chars.charAt(array[i] % chars.length);
      }
      passDisplay.textContent = pass;
    });
  }

  if (copyBtn && passDisplay) {
    copyBtn.addEventListener('click', () => {
      const dict = getCurrentDict();
      copyTextWithFeedback(
        passDisplay.textContent,
        copyBtn,
        dict.demoCopyBtn || 'Kopyala',
        dict.demoCopiedBtn || 'Kopyalandı ✓'
      );
    });
  }

  if (toggleBtn) {
    let showingPlain = false;
    toggleBtn.addEventListener('click', () => {
      showingPlain = !showingPlain;
      const dict = getCurrentDict();
      document.querySelectorAll('[data-cipher][data-plain]').forEach((el) => {
        el.textContent = showingPlain ? el.getAttribute('data-plain') : el.getAttribute('data-cipher');
        el.classList.toggle('plaintext', showingPlain);
      });
      toggleBtn.setAttribute('aria-pressed', showingPlain ? 'true' : 'false');
      toggleBtn.textContent = showingPlain
        ? dict.demoHidePlain || 'Şifreli Görünüm'
        : dict.demoShowPlain || 'Örnek Çöz';
    });
  }
}

/* Email copy buttons (contact & privacy pages) */
function initCopyButtons() {
  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dict = getCurrentDict();
      copyTextWithFeedback(
        VAULT_EMAIL,
        btn,
        dict.copyEmailBtn || 'E-postayı Kopyala',
        dict.copiedEmailBtn || 'Kopyalandı ✓'
      );
    });
  });
}

/* Contact page: client-side mailto draft builder */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const topicEl = document.getElementById('contactTopic');
    const platformEl = document.getElementById('contactPlatform');
    const versionEl = document.getElementById('contactVersion');
    const messageEl = document.getElementById('contactMessage');

    const topicText = topicEl && topicEl.selectedOptions[0]
      ? topicEl.selectedOptions[0].textContent.trim()
      : 'Support';
    const platformText = platformEl && platformEl.selectedOptions[0]
      ? platformEl.selectedOptions[0].textContent.trim()
      : '';
    const version = versionEl ? versionEl.value.trim() : '';
    const message = messageEl ? messageEl.value.trim() : '';

    const subject = `[Vault] ${topicText}${platformText ? ` (${platformText})` : ''}`;
    const bodyLines = [];
    if (platformText) bodyLines.push(`Platform: ${platformText}`);
    if (version) bodyLines.push(`Version / Device: ${version}`);
    if (bodyLines.length) bodyLines.push('');
    bodyLines.push(message);

    const mailto =
      `mailto:${VAULT_EMAIL}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(bodyLines.join('\n'))}`;

    window.location.href = mailto;
  });
}

/* Privacy page: print button */
function initPrintButton() {
  const printBtn = document.getElementById('printPrivacyBtn');
  if (!printBtn) return;
  printBtn.addEventListener('click', () => window.print());
}

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initDemo();
  initCopyButtons();
  initContactForm();
  initPrintButton();
});
