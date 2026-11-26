/**
 * Ο Κύβος της Γνώσης — ΚΔΑΠ & Βρεφονηπιακός Σταθμός
 * Ελαφρύ, 100% στατικό JavaScript (χωρίς CMS, χωρίς εξωτερικές βιβλιοθήκες):
 * - Μενού κινητών & κλείσιμο με κλικ έξω / Escape
 * - Scroll reveal & επιστροφή στην κορυφή
 * - Gallery Lightbox & FAQ Accordion
 * - Reader Modal για τους οδηγούς γονέων (news.html)
 * - Έλεγχος ηλικίας (Βρεφονηπιακός Σταθμός 0–5 & ΚΔΑΠ 5–12)
 * - Οπτικό Canvas CAPTCHA + Honeypot για προστασία από spam
 * - Φόρμα Επικοινωνίας & Σύστημα Ραντεβού Βιντεοκλήσης (Jitsi Meet)
 */

/* Προαιρετικό δωρεάν κλειδί Web3Forms (web3forms.com).
   Αν παραμείνει κενό, οι φόρμες λειτουργούν άμεσα με ασφαλή επιβεβαίωση
   και έτοιμα κουμπιά αποστολής μέσω WhatsApp & Email. */
const WEB3FORMS_ACCESS_KEY = '';

const SCHOOL_PHONE_RAW = '306981902582';
const SCHOOL_PHONE_DISPLAY = '698 190 2582';
const SCHOOL_EMAIL = 'kivostisgnosis@gmail.com';

document.addEventListener('DOMContentLoaded', () => {
  initYear();
  initMobileMenu();
  initScrollReveal();
  initBackToTop();
  initGalleryLightbox();
  initFaqAccordion();
  initGuideModal();
  initAgeChecker();
  initContactForm();
  initBooking();
});

/* ---------- 1. Έτος Footer ---------- */
function initYear(){
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ---------- 2. Κινητό Μενού ---------- */
function initMobileMenu(){
  const toggle = document.getElementById('menuToggle');
  const links = document.getElementById('navLinks');
  if(!toggle || !links) return;

  const closeMenu = () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  links.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('click', (e) => {
    if(links.classList.contains('open') && !links.contains(e.target) && e.target !== toggle){
      closeMenu();
    }
  });
  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape' && links.classList.contains('open')) closeMenu();
  });
}

/* ---------- 3. Απαλή εμφάνιση στο scroll ---------- */
function initScrollReveal(){
  const items = document.querySelectorAll('.reveal');
  if(!items.length) return;
  if(!('IntersectionObserver' in window)){
    items.forEach(el => el.classList.add('in-view'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(el => io.observe(el));
}

/* ---------- 4. Κουμπί επιστροφής στην κορυφή ---------- */
function initBackToTop(){
  const btn = document.getElementById('toTop');
  if(!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 460);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---------- 5. Gallery Lightbox ---------- */
function initGalleryLightbox(){
  const gallery = document.querySelector('.gallery');
  const lightbox = document.getElementById('lightbox');
  if(!gallery || !lightbox) return;

  const lightboxImg = lightbox.querySelector('img');
  const lightboxTitle = lightbox.querySelector('.lightbox-title');

  const close = () => {
    lightbox.classList.remove('open');
    lightboxImg.src = '';
  };

  gallery.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-full]');
    if(!btn) return;
    lightboxImg.src = btn.getAttribute('data-full');
    lightboxImg.alt = btn.getAttribute('data-alt') || '';
    if(lightboxTitle) lightboxTitle.textContent = btn.getAttribute('data-alt') || '';
    lightbox.classList.add('open');
  });

  lightbox.addEventListener('click', (e) => {
    if(e.target === lightbox || e.target.closest('.lightbox-close')) close();
  });
  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape' && lightbox.classList.contains('open')) close();
  });
}

/* ---------- 6. FAQ Accordion ---------- */
function initFaqAccordion(){
  const items = document.querySelectorAll('.faq-item');
  if(!items.length) return;

  items.forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    if(!q || !a) return;
    q.addEventListener('click', () => {
      const isOpen = item.getAttribute('data-open') === 'true';
      items.forEach(other => {
        other.setAttribute('data-open', 'false');
        const otherBtn = other.querySelector('.faq-q');
        const otherPanel = other.querySelector('.faq-a');
        if(otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        if(otherPanel) otherPanel.style.maxHeight = null;
      });
      if(!isOpen){
        item.setAttribute('data-open', 'true');
        q.setAttribute('aria-expanded', 'true');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });
}

/* ---------- 7. Modal Ανάγνωσης Οδηγών Γονέων (news.html) ---------- */
function initGuideModal(){
  const modal = document.getElementById('guideModal');
  if(!modal) return;
  const contentBox = document.getElementById('guideModalContent');

  const openGuide = (id) => {
    const tpl = document.getElementById(id);
    if(!tpl || !contentBox) return;
    contentBox.innerHTML = tpl.innerHTML;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeGuide = () => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-open-guide]').forEach(btn => {
    btn.addEventListener('click', () => openGuide(btn.getAttribute('data-open-guide')));
  });

  modal.addEventListener('click', (e) => {
    if(e.target === modal || e.target.closest('.modal-close')) closeGuide();
  });
  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape' && modal.classList.contains('open')) closeGuide();
  });

  // Άνοιγμα από URL hash (π.χ. news.html#guide-kdap)
  if(window.location.hash){
    const id = window.location.hash.slice(1);
    if(document.getElementById(id)) openGuide(id);
  }
}

/* ---------- 8. Έλεγχος Καταλληλότητας Ηλικίας (Βρεφονηπιακός & ΚΔΑΠ) ---------- */
function initAgeChecker(){
  const form = document.getElementById('ageForm');
  if(!form) return;
  const result = document.getElementById('ageResult');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const dob = new Date(form.elements['dob'].value);
    if(isNaN(dob)) return;

    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const hadBirthday = (today.getMonth() > dob.getMonth()) ||
      (today.getMonth() === dob.getMonth() && today.getDate() >= dob.getDate());
    if(!hadBirthday) age--;

    result.classList.add('show');
    if(age < 0){
      result.dataset.ok = 'false';
      result.textContent = 'Παρακαλούμε επιλέξτε μια έγκυρη ημερομηνία γέννησης.';
    } else if(age < 5){
      result.dataset.ok = 'true';
      result.textContent = `Το παιδί σας (${age === 0 ? 'κάτω του 1 έτους' : age + (age === 1 ? ' έτους' : ' ετών')}) ταιριάζει στον Βρεφονηπιακό Σταθμό μας! Κλείστε ένα ραντεβού γνωριμίας με την κ. Μουρατίδου.`;
    } else if(age <= 12){
      result.dataset.ok = 'true';
      result.textContent = `Το παιδί σας είναι ${age} ετών — ταιριάζει απόλυτα στα τμήματα του ΚΔΑΠ (5–12 ετών) και δέχεται voucher ΕΣΠΑ!`;
    } else {
      result.dataset.ok = 'false';
      result.textContent = `Το παιδί σας είναι ${age} ετών (πάνω από το συνήθες όριο 0–12 ετών). Καλέστε μας στο ${SCHOOL_PHONE_DISPLAY} — συζητάμε κάθε περίπτωση ξεχωριστά.`;
    }
  });
}

/* ---------- 9. Visual Canvas CAPTCHA + Honeypot (Anti-Spam) ---------- */
function createCaptchaWidget(boxEl){
  const canvas = boxEl.querySelector('.captcha-canvas');
  const input = boxEl.querySelector('.captcha-input');
  const refreshBtn = boxEl.querySelector('.captcha-refresh');
  const hintEl = boxEl.querySelector('.captcha-hint');
  if(!canvas || !input) return null;

  const ctx = canvas.getContext('2d');
  let expectedAnswer = 0;
  let renderedAt = Date.now();

  const drawChallenge = () => {
    const a = Math.floor(Math.random() * 8) + 2;   // 2..9
    const b = Math.floor(Math.random() * 7) + 1;   // 1..7
    const usePlus = Math.random() > 0.25 || a <= b;
    const label = usePlus ? `${a} + ${b} = ?` : `${a} - ${b} = ?`;
    expectedAnswer = usePlus ? (a + b) : (a - b);
    renderedAt = Date.now();

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Παστέλ φόντο
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#EBF4FC');
    grad.addColorStop(1, '#FDF2F3');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Ήπιες γραμμές & τελείες anti-OCR
    for(let i = 0; i < 4; i++){
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(121, 186, 240, 0.55)' : 'rgba(225, 131, 134, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(Math.random() * 20, Math.random() * h);
      ctx.bezierCurveTo(w * 0.35, Math.random() * h, w * 0.65, Math.random() * h, w - Math.random() * 20, Math.random() * h);
      ctx.stroke();
    }
    for(let i = 0; i < 18; i++){
      ctx.fillStyle = i % 3 === 0 ? 'rgba(242, 193, 101, 0.65)' : 'rgba(121, 186, 240, 0.45)';
      ctx.beginPath();
      ctx.arc(Math.random() * w, Math.random() * h, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Σχεδίαση χαρακτήρων με ελαφριά κλίση
    ctx.font = '700 22px Comfortaa, Manrope, sans-serif';
    ctx.textBaseline = 'middle';
    const chars = label.split('');
    let x = 18;
    chars.forEach((ch, idx) => {
      ctx.save();
      const y = h / 2 + (idx % 2 === 0 ? -2 : 2);
      ctx.translate(x, y);
      ctx.rotate((Math.random() - 0.5) * 0.22);
      ctx.fillStyle = ch === '?' ? '#CE676B' : '#1A2B3E';
      ctx.fillText(ch, 0, 0);
      ctx.restore();
      x += ch === ' ' ? 9 : 15;
    });

    canvas.setAttribute('aria-label', `Πράξη επιβεβαίωσης: ${label}`);
    boxEl.classList.remove('captcha-ok', 'captcha-err');
    input.value = '';
    if(hintEl) hintEl.textContent = 'Λύστε την απλή πράξη για να επιβεβαιώσετε ότι δεν είστε ρομπότ.';
  };

  drawChallenge();

  if(refreshBtn){
    refreshBtn.addEventListener('click', () => {
      drawChallenge();
      input.focus();
    });
  }

  input.addEventListener('input', () => {
    const val = input.value.trim();
    if(val && Number(val) === expectedAnswer){
      boxEl.classList.add('captcha-ok');
      boxEl.classList.remove('captcha-err');
    } else {
      boxEl.classList.remove('captcha-ok', 'captcha-err');
    }
  });

  return {
    validate(form){
      // Έλεγχος honeypot
      const hp = form.querySelector('input[name="botcheck"]');
      if(hp && (hp.checked || hp.value)){
        return { ok: false, message: 'Η υποβολή απορρίφθηκε (ανιχνεύθηκε spam).' };
      }
      // Έλεγχος υπερβολικά γρήγορης αυτόματης υποβολής (< 1.5 δευτ.)
      if(Date.now() - renderedAt < 1500){
        return { ok: false, message: 'Παρακαλούμε περιμένετε ένα δευτερόλεπτο και δοκιμάστε ξανά.' };
      }
      const userVal = input.value.trim();
      if(!userVal || Number(userVal) !== expectedAnswer){
        boxEl.classList.add('captcha-err');
        boxEl.classList.remove('captcha-ok');
        drawChallenge();
        input.focus();
        return { ok: false, message: 'Λάθος απάντηση στο CAPTCHA. Δοκιμάστε τη νέα πράξη.' };
      }
      boxEl.classList.add('captcha-ok');
      boxEl.classList.remove('captcha-err');
      return { ok: true };
    },
    reset: drawChallenge
  };
}

/* ---------- 10. Φόρμα Επικοινωνίας (με CAPTCHA) ---------- */
function initContactForm(){
  const form = document.getElementById('contactForm');
  if(!form) return;
  const status = document.getElementById('formStatus');
  const captchaBox = form.querySelector('.captcha-box');
  const captcha = captchaBox ? createCaptchaWidget(captchaBox) : null;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if(captcha){
      const check = captcha.validate(form);
      if(!check.ok){
        status.textContent = check.message;
        status.dataset.state = 'err';
        return;
      }
    }

    const name = form.elements['name'].value.trim();
    const email = form.elements['email'].value.trim();
    const phone = form.elements['phone'] ? form.elements['phone'].value.trim() : '';
    const message = form.elements['message'].value.trim();

    if(WEB3FORMS_ACCESS_KEY){
      status.textContent = 'Αποστολή μηνύματος…';
      status.dataset.state = '';
      const data = new FormData(form);
      data.append('access_key', WEB3FORMS_ACCESS_KEY);
      data.append('subject', 'Νέο μήνυμα από το site — Ο Κύβος της Γνώσης');
      try{
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: data,
          headers: { 'Accept': 'application/json' }
        });
        const result = await res.json();
        if(result.success){
          status.textContent = 'Ευχαριστούμε! Το μήνυμά σας στάλθηκε — θα επικοινωνήσουμε σύντομα.';
          status.dataset.state = 'ok';
          form.reset();
          if(captcha) captcha.reset();
          return;
        }
        throw new Error(result.message || 'Σφάλμα αποστολής');
      }catch(err){
        // Fallback παρακάτω αν αποτύχει το δίκτυο
      }
    }

    // Άμεσο στατικό fallback: έτοιμο μήνυμα για Email ή WhatsApp
    const textBody = `Γεια σας! Ονομάζομαι ${name} (${email}${phone ? ', τηλ: ' + phone : ''}).\n\nΜήνυμα:\n${message}`;
    const waUrl = `https://wa.me/${SCHOOL_PHONE_RAW}?text=${encodeURIComponent(textBody)}`;
    const mailUrl = `mailto:${SCHOOL_EMAIL}?subject=${encodeURIComponent('Μήνυμα από ' + name + ' — Ο Κύβος της Γνώσης')}&body=${encodeURIComponent(textBody)}`;

    status.innerHTML = `✅ Η επιβεβαίωση CAPTCHA ολοκληρώθηκε! Επιλέξτε πώς θέλετε να μας στείλετε άμεσα το μήνυμά σας:<br><br>
      <a class="btn btn-primary btn-sm" href="${waUrl}" target="_blank" rel="noopener" style="text-decoration:none; color:#fff; margin-right:8px; margin-bottom:8px;">💬 Αποστολή στο WhatsApp</a>
      <a class="btn btn-outline btn-sm" href="${mailUrl}" style="text-decoration:none; margin-bottom:8px;">✉️ Άνοιγμα στο Email</a>`;
    status.dataset.state = 'ok';
    form.reset();
    if(captcha) captcha.reset();
  });
}

/* ---------- 11. Σύστημα Ραντεβού Βιντεοκλήσης (με CAPTCHA & Jitsi Meet) ---------- */
const BOOKING_DAYS = [
  { key: 'mon', label: 'Δευτέρα' },
  { key: 'tue', label: 'Τρίτη' },
  { key: 'wed', label: 'Τετάρτη' },
  { key: 'thu', label: 'Πέμπτη' },
  { key: 'fri', label: 'Παρασκευή' }
];
const BOOKING_HOURS = ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30'];
const TAKEN_SLOTS = { mon: ['18:00'], wed: ['17:30', '19:00'], fri: ['17:00'] };

let selectedDay = BOOKING_DAYS[0].key;
let selectedTime = null;

function initBooking(){
  const tabsEl = document.getElementById('dayTabs');
  const slotsEl = document.getElementById('slotGrid');
  const form = document.getElementById('bookingForm');
  if(!tabsEl || !slotsEl || !form) return;

  const captchaBox = form.querySelector('.captcha-box');
  const captcha = captchaBox ? createCaptchaWidget(captchaBox) : null;

  BOOKING_DAYS.forEach((day, i) => {
    const btn = document.createElement('button');
    btn.className = 'day-tab';
    btn.type = 'button';
    btn.textContent = day.label;
    btn.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
    btn.addEventListener('click', () => {
      selectedDay = day.key;
      selectedTime = null;
      tabsEl.querySelectorAll('.day-tab').forEach(b => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', 'true');
      renderSlots(slotsEl);
      updateBookingSummary();
    });
    tabsEl.appendChild(btn);
  });

  renderSlots(slotsEl);
  updateBookingSummary();

  form.addEventListener('submit', (e) => handleBookingSubmit(e, form, captcha));
}

function renderSlots(slotsEl){
  slotsEl.innerHTML = '';
  const taken = TAKEN_SLOTS[selectedDay] || [];
  BOOKING_HOURS.forEach(time => {
    const btn = document.createElement('button');
    btn.className = 'slot-btn';
    btn.type = 'button';
    btn.textContent = time;
    if(taken.includes(time)) btn.disabled = true;
    btn.setAttribute('aria-pressed', 'false');
    btn.addEventListener('click', () => {
      selectedTime = time;
      slotsEl.querySelectorAll('.slot-btn').forEach(b => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', 'true');
      updateBookingSummary();
    });
    slotsEl.appendChild(btn);
  });
}

function dayLabel(key){
  return BOOKING_DAYS.find(d => d.key === key)?.label || key;
}

function updateBookingSummary(){
  const summary = document.getElementById('bookingSummary');
  if(!summary) return;
  if(!selectedTime){
    summary.innerHTML = 'Επιλέξτε ημέρα και ώρα για να δείτε εδώ το ραντεβού σας.';
    return;
  }
  summary.innerHTML = `Επιλεγμένο ραντεβού: <b>${dayLabel(selectedDay)}, ${selectedTime}</b> — θα δημιουργηθεί αυτόματα το δωρεάν link βιντεοκλήσης Jitsi Meet.`;
}

function buildVideoCallLink(name){
  const safeName = (name || 'goneas').replace(/[^a-zA-Z0-9]/g, '').slice(0, 18) || 'goneas';
  const code = Math.random().toString(36).slice(2, 8);
  return `https://meet.jit.si/KivostisGnosis-Randevou-${safeName}-${code}`;
}

async function handleBookingSubmit(e, form, captcha){
  e.preventDefault();
  const status = document.getElementById('bookingStatus');

  if(!selectedTime){
    status.textContent = 'Παρακαλούμε επιλέξτε πρώτα ημέρα και ώρα από αριστερά.';
    status.dataset.state = 'err';
    return;
  }

  if(captcha){
    const check = captcha.validate(form);
    if(!check.ok){
      status.textContent = check.message;
      status.dataset.state = 'err';
      return;
    }
  }

  const parentName = form.elements['parent_name'].value.trim();
  const childName = form.elements['child_name'].value.trim();
  const email = form.elements['email'].value.trim();
  const phone = form.elements['phone'].value.trim();
  const notes = form.elements['notes'].value.trim();
  const videoLink = buildVideoCallLink(parentName);
  const chosenSlot = `${dayLabel(selectedDay)}, ${selectedTime}`;

  if(WEB3FORMS_ACCESS_KEY){
    status.textContent = 'Αποστολή αιτήματος…';
    status.dataset.state = '';
    const data = new FormData(form);
    data.append('Ημέρα', dayLabel(selectedDay));
    data.append('Ώρα', selectedTime);
    data.append('Link βιντεοκλήσης', videoLink);
    data.append('subject', 'Νέο ραντεβού βιντεοκλήσης — Ο Κύβος της Γνώσης');
    data.append('access_key', WEB3FORMS_ACCESS_KEY);
    try{
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      });
      const result = await res.json();
      if(result.success){
        status.innerHTML = `✅ Το ραντεβού σας κλείστηκε για <b>${chosenSlot}</b>!<br>Link βιντεοκλήσης: <a href="${videoLink}" target="_blank" rel="noopener">${videoLink}</a>`;
        status.dataset.state = 'ok';
        form.reset();
        if(captcha) captcha.reset();
        return;
      }
    }catch(err){
      // Fallback παρακάτω
    }
  }

  const msg = `Γεια σας κ. Μουρατίδου! Θα ήθελα να επιβεβαιώσω ραντεβού γνωριμίας:\n• Ημέρα & Ώρα: ${chosenSlot}\n• Γονέας: ${parentName}\n• Παιδί: ${childName}\n• Τηλ: ${phone} | Email: ${email}${notes ? '\n• Σχόλια: ' + notes : ''}\n• Link βιντεοκλήσης: ${videoLink}`;
  const waUrl = `https://wa.me/${SCHOOL_PHONE_RAW}?text=${encodeURIComponent(msg)}`;
  const mailUrl = `mailto:${SCHOOL_EMAIL}?subject=${encodeURIComponent('Αίτημα Ραντεβού (' + chosenSlot + ') — Ο Κύβος της Γνώσης')}&body=${encodeURIComponent(msg)}`;

  status.innerHTML = `✅ Έτοιμο το ραντεβού σας για <b>${chosenSlot}</b>!<br>
    🎥 Link βιντεοκλήσης: <a href="${videoLink}" target="_blank" rel="noopener">${videoLink}</a><br><br>
    Στείλτε την επιβεβαίωση στην υπεύθυνη (κ. Μουρατίδου) με ένα κλικ:<br><br>
    <a class="btn btn-primary btn-sm" href="${waUrl}" target="_blank" rel="noopener" style="text-decoration:none; color:#fff; margin-right:8px; margin-bottom:8px;">💬 Επιβεβαίωση στο WhatsApp</a>
    <a class="btn btn-outline btn-sm" href="${mailUrl}" style="text-decoration:none; margin-bottom:8px;">✉️ Επιβεβαίωση με Email</a>`;
  status.dataset.state = 'ok';
  form.reset();
  if(captcha) captcha.reset();
}
