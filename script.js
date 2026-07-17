/**
 * Cat Care Community — script.js
 * - Auto-detects browser language (Bengali vs English)
 * - Saves/restores preference via localStorage
 * - Language toggle button switches on click
 * - Scroll-reveal + sticky header shadow
 */
(function () {
  'use strict';

  /* ── Translation strings ───────────────────────────────────── */
  var T = {

    /* ════════════════════════════════════════════════════════════
       ENGLISH
       ════════════════════════════════════════════════════════════ */
    en: {
      'doc.title'          : "Cat Care Community — Bangladesh's App for Cat Owners",

      /* Hero */
      'kicker'             : 'Available on iOS & Android',
      'hero.headline'      : 'A community built<br/>for <i>cat owners</i>.',
      'hero.sub'           : 'Connect with fellow owners, find trusted advice, and share every milestone — in one dedicated space made for you and your cat.',

      /* Download buttons */
      'btn.ios.pre'        : 'Download on the',
      'btn.ios.name'       : 'App Store',
      'btn.android.pre'    : 'Direct download',
      'btn.android.name'   : 'Get for Android',
      'dl.note'            : 'Not on Google Play — direct APK install',

      /* Proof strip */
      'proof.copy'         : 'Loved by <strong>cat owners across Bangladesh</strong>',

      /* About */
      'about.eyebrow'      : 'About the app',
      'about.h2'           : 'A home for every cat and their person.',
      'about.p1'           : "Cat Care Community is a free app for cat owners, enthusiasts, and adopters across Bangladesh. Whether you're navigating your first kitten or caring for a houseful of rescues, you'll find a welcoming, knowledgeable community here.",
      'about.p2'           : 'Ask questions, share photos, discover trusted health resources, and connect with cat owners from all over Bangladesh.',

      /* Features */
      'f1.name'            : 'Community & forums',
      'f1.desc'            : 'Ask questions and get answers from real cat owners and enthusiasts.',
      'f2.name'            : 'Trusted care guides',
      'f2.desc'            : 'Vet-reviewed articles covering nutrition, health, and behaviour.',
      'f3.name'            : 'Photo & moment sharing',
      'f3.desc'            : 'A dedicated feed for your cats — without the noise of general social media.',

      /* Blood Donation */
      'bd.eyebrow'         : 'Feline Blood Donation',
      'bd.quote'           : 'One donation. One life saved.',
      'bd.tagline'         : 'Every feline life deserves a fighting chance.',
      'bd.f1'              : 'Like humans, cats may require blood transfusions following trauma, major surgery, or life-threatening illness. Without willing donors, life-saving treatment is not possible.',
      'bd.f2'              : 'Cats carry one of three blood types — A, B, or AB. Type A is the most prevalent. Knowing your cat’s blood type in advance can be critical in emergency care.',
      'bd.f3'              : 'Cats aged 1–8 years in good health, weighing at least 4 kg, are typically eligible to donate safely — with no lasting impact on the donor.',
      'bd.f4'              : 'A single donation may benefit more than one recipient. Registering your cat as a donor could make the difference between life and loss for another family.',
      'bd.app'             : 'Connect with verified donors and share your cat’s blood type — directly through the app.',
      'bd.btn'             : 'Register as a Donor',

      /* Join Now */
      'join.eyebrow'       : 'Free to download',
      'join.headline'      : 'Ready to join the community?',
      'join.sub'           : 'Everything is inside the app — forums, care guides, photo sharing and more. Download it and get started in minutes.',
      'join.btn'           : 'Join Now',
      'join.hint'          : 'Takes you straight to the download',

      /* Footer */
      'footer.sub'         : "Bangladesh's app for cat owners & enthusiasts.",
      'footer.rights'      : '© {year} Cat Care Community. All rights reserved.',
      'footer.contact.label': 'Questions?',

      /* Image alt */
      'img.alt'            : 'Two cats sitting together — Cat Care Community illustration',

      /* Aria labels */
      'aria.ios'           : 'Download Cat Care Community on the App Store',
      'aria.android'       : 'Download Cat Care Community APK for Android',
      'aria.stars'         : '5 out of 5 stars',
      'aria.features'      : 'Key features',
      'aria.bd.facts'      : 'Blood donation facts',

      /* Language toggle label — shows the language you'd switch TO */
      'toggle.label'       : 'বাং',
    },

    /* ════════════════════════════════════════════════════════════
       BENGALI (বাংলা)
       ════════════════════════════════════════════════════════════ */
    bn: {
      'doc.title'          : 'Cat Care Community — বাংলাদেশের বিড়াল মালিকদের অ্যাপ',

      /* Hero */
      'kicker'             : 'iOS এবং Android-এ পাওয়া যাচ্ছে',
      'hero.headline'      : 'বিড়াল প্রেমীদের জন্য<br/><i>বিশেষ কমিউনিটি</i>।',
      'hero.sub'           : 'সহ মালিকদের সাথে যোগ দিন, বিশ্বস্ত পরামর্শ পান এবং প্রতিটি মুহূর্ত শেয়ার করুন — আপনার বিড়ালের জন্য তৈরি একটি বিশেষ ডিজিটাল জায়গায়।',

      /* Download buttons */
      'btn.ios.pre'        : 'ডাউনলোড করুন',
      'btn.ios.name'       : 'App Store',
      'btn.android.pre'    : 'সরাসরি ডাউনলোড',
      'btn.android.name'   : 'Android-এ পান',
      'dl.note'            : 'Google Play-এ নেই — সরাসরি APK ইনস্টল',

      /* Proof strip */
      'proof.copy'         : '<strong>বাংলাদেশের বিড়াল মালিকদের</strong> প্রিয় অ্যাপ',

      /* About */
      'about.eyebrow'      : 'অ্যাপ সম্পর্কে',
      'about.h2'           : 'প্রতিটি বিড়াল ও তাদের মালিকের ঘর।',
      'about.p1'           : 'Cat Care Community বাংলাদেশের বিড়াল মালিক, অনুরাগী ও দত্তকদের জন্য একটি বিনামূল্যে অ্যাপ। আপনি প্রথমবার বিড়াল পালছেন বা অনেক বিড়াল নিয়ে আছেন — এখানে একটি স্বাগতমূলক, জ্ঞানসম্পন্ন কমিউনিটি আপনার জন্য অপেক্ষা করছে।',
      'about.p2'           : 'প্রশ্ন করুন, ছবি শেয়ার করুন, বিশ্বস্ত স্বাস্থ্য তথ্য খুঁজুন এবং সারা বাংলাদেশের বিড়াল মালিকদের সাথে যুক্ত হন।',

      /* Features */
      'f1.name'            : 'কমিউনিটি ও ফোরাম',
      'f1.desc'            : 'প্রকৃত বিড়াল মালিকদের কাছ থেকে প্রশ্ন করুন ও উত্তর পান।',
      'f2.name'            : 'বিশ্বস্ত যত্নের গাইড',
      'f2.desc'            : 'পুষ্টি, স্বাস্থ্য ও আচরণ নিয়ে ভেটেরিনারি-পর্যালোচিত নিবন্ধ।',
      'f3.name'            : 'ছবি ও মুহূর্ত শেয়ারিং',
      'f3.desc'            : 'সাধারণ সোশ্যাল মিডিয়ার ঝামেলা ছাড়াই আপনার বিড়ালের ছবি শেয়ার করুন।',

      /* Blood Donation — বিড়ালের রক্তদান */
      'bd.eyebrow'         : 'বিড়ালের রক্তদান কার্যক্রম',
      'bd.quote'           : 'একটি দান। একটি জীবন রক্ষা।',
      'bd.tagline'         : 'প্রতিটি বিড়ালের জীবন রক্ষার সুযোগ থাকা উচিত।',
      'bd.f1'              : 'মানুষের মতোই, দুর্ঘটনা, বড় অস্ত্রোপচার বা প্রাণঘাতী অসুস্থতার পর বিড়ালের রক্তসংচালনের প্রয়োজন হতে পারে। স্বেচ্ছাসেবী দাতা ছাড়া এই জীবনরক্ষাকারী চিকিৎসা সম্ভব নয়।',
      'bd.f2'              : 'বিড়ালের তিন ধরনের রক্তের গ্রুপ রয়েছে — A, B এবং AB। টাইপ A সর্বাধিক প্রচলিত। আগে থেকে রক্তের গ্রুপ জানা থাকলে জরুরি চিকিৎসায় তা অপরিহার্য হতে পারে।',
      'bd.f3'              : '১ থেকে ৮ বছর বয়সী, সুস্থ এবং কমপক্ষে ৪ কেজি ওজনের বিড়াল সাধারণত নিরাপদে রক্তদান সম্পন্ন হতে পারে — দাতার উপর কোনো দীর্ঘমেয়াদী প্রভাব পড়ে না।',
      'bd.f4'              : 'একটি মাত্র দান একাধিক গ্রহীতার জীবন রক্ষায় সহায়ক হতে পারে। আপনার বিড়ালকে দাতা হিসেবে নিবন্ধন করা অন্য একটি পরিবারের জন্য নির্ণায়ক হয়ে উঠতে পারে।',
      'bd.app'             : 'নিশ্চিত দাতাদের সাথে যোগাযোগ করুন এবং আপনার বিড়ালের রক্তের গ্রুপ সরাসরি অ্যাপের মাধ্যমে শেয়ার করুন।',
      'bd.btn'             : 'দাতা হিসেবে নিবন্ধন করুন',

      /* Join Now */
      'join.eyebrow'       : 'বিনামূল্যে ডাউনলোড',
      'join.headline'      : 'যোগ দিতে প্রস্তুত?',
      'join.sub'           : 'সব কিছু অ্যাপের ভেতরে — ফোরাম, যত্নের গাইড, ছবি শেয়ারিং আরও অনেক কিছু। ডাউনলোড করুন এবং মিনিটেই শুরু করুন।',
      'join.btn'           : 'এখনই যোগ দিন',
      'join.hint'          : 'সরাসরি ডাউনলোডে নিয়ে যাবে',

      /* Footer */
      'footer.sub'         : 'বাংলাদেশের বিড়াল মালিক ও অনুরাগীদের অ্যাপ।',
      'footer.rights'      : '© {year} Cat Care Community. সর্বস্বত্ব সংরক্ষিত।',
      'footer.contact.label': 'প্রশ্ন আছে?',

      /* Image alt */
      'img.alt'            : 'দুটি বিড়াল একসাথে বসে — Cat Care Community চিত্র',

      /* Aria labels */
      'aria.ios'           : 'App Store-এ Cat Care Community ডাউনলোড করুন',
      'aria.android'       : 'Android-এর জন্য Cat Care Community APK ডাউনলোড করুন',
      'aria.stars'         : '৫টির মধ্যে ৫টি তারা',
      'aria.features'      : 'মূল বৈশিষ্ট্যসমূহ',
      'aria.bd.facts'      : 'রক্তদানের তথ্য',

      /* Language toggle label */
      'toggle.label'       : 'EN',
    }
  };

  /* ── Detect language ───────────────────────────────────────── */
  function detectLang() {
    // 1. User's saved preference
    try {
      var saved = localStorage.getItem('ccc-lang');
      if (saved === 'en' || saved === 'bn') return saved;
    } catch (e) {}

    // 2. Browser locale — Bengali codes: bn, bn-BD, bn-IN
    var nav = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
    return nav === 'bn' || nav.startsWith('bn-') ? 'bn' : 'en';
  }

  /* ── Apply a language ──────────────────────────────────────── */
  var currentLang = detectLang();

  function applyLang(lang) {
    var strings = T[lang];
    var year    = new Date().getFullYear();

    // html[lang] attribute → triggers CSS Hind Siliguri font override
    document.documentElement.lang = lang;

    // Page title
    document.title = strings['doc.title'];

    // Plain text nodes
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (strings[key] !== undefined) el.textContent = strings[key];
    });

    // Rich HTML nodes — innerHTML (headlines with <br>, <i>, <strong>)
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (strings[key] !== undefined) {
        el.innerHTML = strings[key].replace('{year}', year);
      }
    });

    // Image alt text
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-alt');
      if (strings[key] !== undefined) el.alt = strings[key];
    });

    // Aria-label attributes (screen reader translations)
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (strings[key] !== undefined) el.setAttribute('aria-label', strings[key]);
    });

    // Language toggle button label (shows the language you'd switch TO)
    var btn = document.getElementById('lang-toggle');
    if (btn) btn.textContent = strings['toggle.label'];

    // Persist choice
    try { localStorage.setItem('ccc-lang', lang); } catch (e) {}

    currentLang = lang;
  }

  /* ── Toggle handler ────────────────────────────────────────── */
  var toggleBtn = document.getElementById('lang-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      applyLang(currentLang === 'en' ? 'bn' : 'en');
    });
  }

  // Run on page load
  applyLang(currentLang);

  /* ── Scroll reveal ─────────────────────────────────────────── */
  var srEls = document.querySelectorAll('.sr');

  if (srEls.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -32px 0px' });

    srEls.forEach(function (el) { io.observe(el); });
  } else {
    srEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ── Sticky header lift on scroll ─────────────────────────── */
  var header = document.getElementById('site-header');
  if (header) {
    window.addEventListener('scroll', function () {
      header.classList.toggle('lifted', window.scrollY > 6);
    }, { passive: true });
  }

})();
