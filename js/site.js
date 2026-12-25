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

/* Contact page: client-side Gmail / mailto / clipboard draft builder */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const mailtoBtn = document.getElementById('openMailtoDraftBtn');
  const copyBtn = document.getElementById('copyDraftBtn');
  const feedbackEl = document.getElementById('draftFeedback');

  function showFeedback(text) {
    if (!feedbackEl) return;
    feedbackEl.textContent = text;
    feedbackEl.classList.add('visible');
    const live = document.getElementById('liveStatus');
    if (live) live.textContent = text;
  }

  function buildDraft() {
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
    const body = bodyLines.join('\n');

    return {
      subject,
      body,
      gmailUrl:
        `https://mail.google.com/mail/?view=cm&fs=1` +
        `&to=${encodeURIComponent(VAULT_EMAIL)}` +
        `&su=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`,
      mailtoUrl:
        `mailto:${VAULT_EMAIL}` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`,
      plainText: `To: ${VAULT_EMAIL}\nSubject: ${subject}\n\n${body}`,
    };
  }

  function validateForm() {
    if (typeof form.reportValidity === 'function') {
      return form.reportValidity();
    }
    const messageEl = document.getElementById('contactMessage');
    return Boolean(messageEl && messageEl.value.trim());
  }

  // Primary submit: open Gmail web compose in a new tab (works even with no OS mail client)
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    const dict = getCurrentDict();
    const draft = buildDraft();
    window.open(draft.gmailUrl, '_blank', 'noopener,noreferrer');
    showFeedback(dict.ctFeedbackGmail || 'Gmail yeni sekmede açıldı. Açılmazsa “Taslağı Kopyala” seçeneğini kullanabilirsiniz.');
  });

  // Secondary: native mailto link click (for Outlook / Thunderbird / mobile Mail)
  if (mailtoBtn) {
    mailtoBtn.addEventListener('click', () => {
      if (!validateForm()) return;
      const dict = getCurrentDict();
      const draft = buildDraft();
      const a = document.createElement('a');
      a.href = draft.mailtoUrl;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      showFeedback(dict.ctFeedbackMailto || 'Varsayılan e-posta uygulaması çağrıldı. Cihazınızda tanımlı değilse “Gmail’de Taslak Aç” veya “Taslağı Kopyala”yı kullanın.');
    });
  }

  // Fallback: copy full formatted draft to clipboard
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      if (!validateForm()) return;
      const dict = getCurrentDict();
      const draft = buildDraft();
      const labelSpan = copyBtn.querySelector('span') || copyBtn;
      copyTextWithFeedback(
        draft.plainText,
        labelSpan,
        dict.ctCopyDraftBtn || 'Taslağı Kopyala',
        dict.ctCopiedDraftBtn || 'Taslak Kopyalandı ✓'
      );
      showFeedback(dict.ctFeedbackCopied || 'Taslak panoya kopyalandı. İstediğiniz e-posta servisine yapıştırabilirsiniz.');
    });
  }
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
