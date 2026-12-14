/**
 *  Tribal Wars / Klanlar — Premium Takibi
 * Yapımcı: HelmeS
 */
(() => {
  'use strict';

  // Önceki örnek açıksa temizle
  if (typeof window.__tw26PPAnalyzerCleanup === 'function') {
    window.__tw26PPAnalyzerCleanup();
  }

  // Oyun kontrolü
  if (typeof window.game_data === 'undefined') {
    console.error('[Premium Takibi] Bu kod sadece aktif bir Tribal Wars / Klanlar oyun ekranında çalıştırılabilir.');
    return;
  }

  // =========================================================================
  // 1. OYUN VARLIKLARI VE SVG İKONLAR (SIFIR EMOJİ)
  // =========================================================================
  const rawImgBase = window.game_data.image_base || window.image_base || `${location.origin}/graphic/`;
  const IMG_BASE = rawImgBase.endsWith('/') ? rawImgBase : `${rawImgBase}/`;
  const liveCoinbag = document.querySelector('img[src*="coinbag"]')?.src || null;

  const GAME_ICONS = {
    pp: liveCoinbag || `${IMG_BASE}premium/coinbag_18x18.png`,
    wood: `${IMG_BASE}holz.png`,
    clay: `${IMG_BASE}lehm.png`,
    iron: `${IMG_BASE}eisen.png`,
    market: `${IMG_BASE}buildings/market.png`,
    main: `${IMG_BASE}buildings/main.png`,
    light: `${IMG_BASE}unit/unit_light.png`,
    knight: `${IMG_BASE}unit/unit_knight.png`,
    storage: `${IMG_BASE}buildings/storage.png`,
    snob: `${IMG_BASE}buildings/snob.png`
  };

  const SVG = {
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>',
    stop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    trendDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/></svg>',
    trendUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
    scale: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>',
    exchange: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    chevronDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    chevronRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    crown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>',
    hammer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9"/><path d="m18 15 4-4"/><path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>',
    flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>'
  };

  // Harcama kategorileri tanımı
  const CATEGORIES = {
    exchange_buy: {
      id: 'exchange_buy',
      label: 'Hammadde Alımı (Borsa)',
      color: '#d4a24c',
      gameIcon: 'market',
      fallbackSvg: 'exchange'
    },
    premium_account: {
      id: 'premium_account',
      label: 'Premium Hesap',
      color: '#e07a5f',
      gameIcon: 'pp',
      fallbackSvg: 'crown'
    },
    account_manager: {
      id: 'account_manager',
      label: 'Hesap Yöneticisi',
      color: '#81b29a',
      gameIcon: 'storage',
      fallbackSvg: 'shield'
    },
    farm_assistant: {
      id: 'farm_assistant',
      label: 'Yağma Asistanı',
      color: '#c98a4b',
      gameIcon: 'light',
      fallbackSvg: 'bolt'
    },
    resource_boost: {
      id: 'resource_boost',
      label: 'Üretim Bonusları (+20%)',
      color: '#6ea86e',
      gameIcon: 'wood',
      fallbackSvg: 'trendUp'
    },
    construction: {
      id: 'construction',
      label: 'İnşaat & Süre Kısaltma',
      color: '#d9534f',
      gameIcon: 'main',
      fallbackSvg: 'hammer'
    },
    events: {
      id: 'events',
      label: 'Etkinlikler (Eventler)',
      color: '#a774c9',
      gameIcon: null,
      fallbackSvg: 'sparkles'
    },
    flags_paladin: {
      id: 'flags_paladin',
      label: 'Bayrak, Şövalye & Envanter',
      color: '#5c94bd',
      gameIcon: 'knight',
      fallbackSvg: 'flag'
    },
    transfer_out: {
      id: 'transfer_out',
      label: 'Transferler (Giden)',
      color: '#9e8f7b',
      gameIcon: null,
      fallbackSvg: 'send'
    },
    other: {
      id: 'other',
      label: 'Diğer Harcamalar',
      color: '#8c7a6b',
      gameIcon: null,
      fallbackSvg: 'layers'
    }
  };

  // =========================================================================
  // 2. DURUM YÖNETİMİ VE TEMA TERCİHİ
  // =========================================================================
  const CURRENT_WORLD = (window.game_data.world || location.hostname.split('.')[0] || '').toLowerCase().trim();
  const PLAYER_NAME = window.game_data.player?.name || 'Oyuncu';
  const FETCH_DELAY_MS = 230;
  const PRE_REG_BUFFER_MS = 14 * 24 * 60 * 60 * 1000; // Ön kayıt işlemleri için 14 günlük güvenli pay
  const THEME_STORAGE_KEY = 'tw26_pp_analyzer_theme';
  const SCAN_SCOPE_STORAGE_KEY = 'tw26_pp_analyzer_scan_scope';

  const loadSavedTheme = () => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
      if (saved === 'parchment') return 'light';
    } catch {}
    return 'light'; // Varsayılan: Açık Tema
  };

  const saveTheme = (theme) => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {}
  };

  const loadSavedScanScope = () => {
    try {
      const saved = localStorage.getItem(SCAN_SCOPE_STORAGE_KEY);
      if (saved === 'current' || saved === 'all') return saved;
    } catch {}
    return 'current'; // Varsayılan: Sadece aktif dünya
  };

  const saveScanScope = (scope) => {
    try {
      localStorage.setItem(SCAN_SCOPE_STORAGE_KEY, scope);
    } catch {}
  };

  const state = {
    theme: loadSavedTheme(), // 'light' (Varsayılan Açık Tema) | 'dark' (Koyu Tema)
    scanScope: loadSavedScanScope(), // 'current' (Sadece Aktif Dünya) | 'all' (Tüm Geçmiş)
    selectedWorld: loadSavedScanScope() === 'all' ? '__all__' : '__current__',
    activeTab: 'overview', // 'overview' | 'sales' | 'history'
    rows: [],
    discoveredWorlds: new Map(), // worldKey -> displayLabel
    scannedTotalRows: 0,
    scanning: false,
    isOpen: true,
    hasStartedScan: false,
    abortController: null,
    currentPage: 0,
    accountTotalPages: 1,
    worldDisplayName: '',
    worldStartMs: null,
    worldStartLabel: '',
    cutoffMs: null,
    newestTs: null,
    oldestTs: null,
    oldestDate: '',
    stoppedByWorldCutoff: false,
    scanCompleted: false,
    fullScanCompleted: false,
    scanToken: 0,
    statusText: 'Hazır — Ayarlarınızı kontrol edip yeşil Başlat butonuna basın',
    errorText: '',
    expandedCategories: new Set(),
    historyFilter: 'all', // 'all' | 'spend' | 'sale' | 'other_in'
    historySearch: '',
    copied: false
  };

  // =========================================================================
  // 3. YARDIMCI FONKSİYONLAR, TARİH ÇÖZÜMLEME & SINIFLANDIRMA MOTORU
  // =========================================================================
  const escapeHtml = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const fmtNum = (n) => new Intl.NumberFormat('tr-TR').format(Math.round(n || 0));

  const parsePP = (str) => {
    const cleaned = String(str || '').trim().replace(/[.\s,]/g, '');
    const m = cleaned.match(/[+-]?\d+/);
    return m ? parseInt(m[0], 10) : 0;
  };

  const toLowerClean = (s) =>
    String(s || '')
      .replace(/İ/g, 'i')
      .replace(/\u00a0/g, ' ')
      .toLowerCase()
      .replace(/\u0307/g, '')
      .replace(/\s+/g, ' ')
      .trim();

  const normalizeToken = (s) =>
    toLowerClean(s)
      .replace(/ı/g, 'i')
      .replace(/\./g, '')
      .trim();

  const MONTH_MAP = {
    // Türkçe
    oca: 0, ocak: 0,
    şub: 1, sub: 1, şubat: 1, subat: 1,
    mar: 2, mart: 2,
    nis: 3, nisan: 3,
    may: 4, mayıs: 4, mayis: 4,
    haz: 5, haziran: 5,
    tem: 6, temmuz: 6,
    ağu: 7, agu: 7, ağustos: 7, agustos: 7,
    eyl: 8, eylül: 8, eylul: 8,
    eki: 9, ekim: 9,
    kas: 10, kasım: 10, kasim: 10,
    ara: 11, aralık: 11, aralik: 11,
    // İngilizce
    jan: 0, january: 0,
    feb: 1, february: 1,
    march: 2,
    apr: 3, april: 3,
    jun: 5, june: 5,
    jul: 6, july: 6,
    aug: 7, august: 7,
    sep: 8, sept: 8, september: 8,
    oct: 9, october: 9,
    nov: 10, november: 10,
    dec: 11, december: 11,
    // Almanca / Felemenkçe / İskandinav
    januar: 0, januari: 0,
    februar: 1, februari: 1,
    mär: 2, märz: 2, maerz: 2, mrt: 2, maart: 2,
    mai: 4, mei: 4,
    juni: 5,
    juli: 6,
    okt: 9, oktober: 9,
    dez: 11, dezember: 11,
    // Lehçe / Çekçe / Slovakça / Macarca / Rumen / İspanyolca / Portekizce / Fransızca / İtalyanca
    sty: 0, styczeń: 0, styczen: 0, led: 0, leden: 0, ian: 0, ianuarie: 0, január: 0, janv: 0, janvier: 0, ene: 0, enero: 0, gen: 0, gennaio: 0,
    lut: 1, luty: 1, úno: 1, uno: 1, únor: 1, febr: 1, február: 1, févr: 1, fevr: 1, février: 1, fev: 1, fevereiro: 1, febrero: 1, febb: 1, febbraio: 1,
    mars: 2, março: 2, marco: 2, marzo: 2, bře: 2, bre: 2, březen: 2, már: 2, március: 2,
    kwi: 3, kwiecień: 3, kwiecien: 3, abr: 3, abril: 3, avr: 3, avril: 3, dub: 3, duben: 3, ápr: 3, április: 3,
    maj: 4, máj: 4, május: 4, maio: 4, mayo: 4, mag: 4, maggio: 4, kvě: 4, kve: 4, květen: 4,
    cze: 5, czerwiec: 5, junho: 5, junio: 5, juin: 5, giu: 5, giugno: 5, čvn: 5, cvn: 5, červen: 5, iun: 5, jún: 5, június: 5,
    lip: 6, lipiec: 6, julho: 6, julio: 6, juil: 6, juillet: 6, lug: 6, luglio: 6, čvc: 6, cvc: 6, červenec: 6, iul: 6, júl: 6, július: 6,
    sie: 7, sierpień: 7, sierpien: 7, ago: 7, agosto: 7, août: 7, aout: 7, augusztus: 7,
    wrz: 8, wrzesień: 8, wrzesien: 8, set: 8, setembro: 8, septiembre: 8, settembre: 8, zář: 8, zar: 8, září: 8, szept: 8,
    paź: 9, paz: 9, październik: 9, out: 9, outubro: 9, octubre: 9, ott: 9, ottobre: 9, říj: 9, rij: 9, říjen: 9, október: 9,
    lis: 10, listopad: 10, novembro: 10, noviembre: 10, novembre: 10,
    gru: 11, grudzień: 11, grudzien: 11, dic: 11, diciembre: 11, dicembre: 11, déc: 11, décembre: 11, pro: 11, prosinec: 11
  };

  const parseTwDate = (raw) => {
    const str = String(raw || '').replace(/\s+/g, ' ').trim();
    if (!str) return null;

    // Göreli tarih: Bugün / Dün / Today / Yesterday
    const relMatch = str.match(/^(bugün|bugun|today|heute|dün|dun|yesterday|gestern)\b.*?(\d{1,2}):(\d{2})(?::(\d{2}))?/i);
    if (relMatch) {
      const now = new Date();
      const isYesterday = /^(dün|dun|yesterday|gestern)$/i.test(relMatch[1]);
      const base = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - (isYesterday ? 1 : 0)));
      base.setUTCHours(parseInt(relMatch[2], 10), parseInt(relMatch[3], 10), parseInt(relMatch[4] || '0', 10), 0);
      return base.getTime();
    }

    // Ay-önce metin: "Kas 25,2026 15:30" | "Eki 03, 2025 04:14" | "Nov 25,2026 10:00"
    let m = str.match(/^([A-Za-zÇĞİÖŞÜçğıöşüÀ-ÿ]+)\.?\s+(\d{1,2})\s*,\s*(\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
    if (m) {
      const month = MONTH_MAP[normalizeToken(m[1])];
      if (month !== undefined) {
        return Date.UTC(
          parseInt(m[3], 10),
          month,
          parseInt(m[2], 10),
          parseInt(m[4] || '0', 10),
          parseInt(m[5] || '0', 10),
          parseInt(m[6] || '0', 10)
        );
      }
    }

    // Gün-önce metin: "25 Kas 2026 15:30" | "25. Nov. 2026 15:30"
    m = str.match(/^(\d{1,2})\.?\s+([A-Za-zÇĞİÖŞÜçğıöşüÀ-ÿ]+)\.?\s+(\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
    if (m) {
      const month = MONTH_MAP[normalizeToken(m[2])];
      if (month !== undefined) {
        return Date.UTC(
          parseInt(m[3], 10),
          month,
          parseInt(m[1], 10),
          parseInt(m[4] || '0', 10),
          parseInt(m[5] || '0', 10),
          parseInt(m[6] || '0', 10)
        );
      }
    }

    // ISO: "2026-11-25 15:30:00"
    m = str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
    if (m) {
      return Date.UTC(
        parseInt(m[1], 10),
        parseInt(m[2], 10) - 1,
        parseInt(m[3], 10),
        parseInt(m[4] || '0', 10),
        parseInt(m[5] || '0', 10),
        parseInt(m[6] || '0', 10)
      );
    }

    // Sayısal: "25.11.2026 15:30" | "25/11/2026 15:30" | "25.11.26 15:30"
    m = str.match(/^(\d{1,2})[./](\d{1,2})[./](\d{2,4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
    if (m) {
      let year = parseInt(m[3], 10);
      if (year < 100) year += 2000;
      return Date.UTC(
        year,
        parseInt(m[2], 10) - 1,
        parseInt(m[1], 10),
        parseInt(m[4] || '0', 10),
        parseInt(m[5] || '0', 10),
        parseInt(m[6] || '0', 10)
      );
    }

    return null;
  };

  const detectResource = (text) => {
    const t = toLowerClean(text);
    if (/(odun|wood|holz|madeira|madera|drewno|hout|bois|lemn|\bfa\b)/i.test(t)) return 'wood';
    if (/(kil|clay|stone|lehm|argila|barro|glina|leem|argile|agyag)/i.test(t)) return 'clay';
    if (/(demir|iron|eisen|ferro|hierro|[żz]elazo|ijzer|\bfer\b|fier|\bvas\b)/i.test(t)) return 'iron';
    return 'unknown';
  };

  const extractResourceQty = (info) => {
    const stripped = String(info || '')
      .replace(/\b\d{1,3}\|\d{1,3}\b/g, '')
      .replace(/\b[a-z]{2,4}\d+\b/gi, '')
      .replace(/\d+\s*%/g, '')
      .replace(/\b\d{1,2}:\d{2}(?::\d{2})?\b/g, '');
    const matches = stripped.match(/\d[\d.,]*/g);
    if (!matches) return 0;
    const nums = matches
      .map((m) => parseInt(m.replace(/[.,]/g, ''), 10))
      .filter((n) => !Number.isNaN(n) && n > 0);
    return nums.length ? Math.max(...nums) : 0;
  };

  const isCurrentWorldCell = (rawWorld, worldId, worldDisplayName) => {
    const w = toLowerClean(rawWorld);
    if (!w || w === '-' || w === '—' || w === 'genel' || w === 'global' || w === 'none') {
      return false;
    }

    const idNorm = toLowerClean(worldId);
    const dispNorm = toLowerClean(worldDisplayName);

    if (idNorm && w === idNorm) return true;
    if (dispNorm && w === dispNorm) return true;

    // Standart numaralı dünyalar (ör. tr106 -> "106. Dünya", "Dünya 106", "World 106", "106")
    const stdMatch = idNorm.match(/^[a-z]{2}(\d+)$/);
    if (stdMatch) {
      const num = stdMatch[1];
      const isSpecialWorldLabel = /(kolay|casual|klasik|classic|hızlı|hizli|speed|özel|ozel|special|beta|ekspres)/i.test(w);
      if (!isSpecialWorldLabel) {
        if (w === num) return true;
        const wordRe = new RegExp(
          `^(?:${num}\\.?\\s*(?:dünya|dunya|world|welt|świat|swiat|svět|svet|világ|vilag|lume|mundo|monde|mondo|wereld|мир)|(?:dünya|dunya|world|welt|świat|swiat|svět|svet|világ|vilag|lume|mundo|monde|mondo|wereld|w|мир)\\s*\\.?\\s*${num})$`,
          'i'
        );
        if (wordRe.test(w)) return true;
      }
    }

    return false;
  };

  const classifyEntry = (txType, change, info) => {
    const tx = toLowerClean(txType);
    const desc = toLowerClean(info);
    const combined = `${tx} ${desc}`;
    const isExchangeTx = /(premium takas|premium exchange|borsa|exchange|troca premium|premium-depot|giełda|биржа)/i.test(tx);
    const detectedRes = detectResource(desc);

    // Pozitif işlemler (Gelir / Satış / İade)
    if (change > 0) {
      const isRefund = /(iade|refund|iptal|cancel|geri ödeme|storno)/i.test(combined);
      const isSoldDesc = /(satıldı|satildi|satılan|satilan|satış|satis|sold|verkauft|vendid|sprzedan)/i.test(desc);
      const isExchangeCombined = /(premium takas|premium exchange|borsa|exchange|troca premium|premium-depot|giełda|биржа)/i.test(combined);
      const hasResource = detectedRes !== 'unknown';
      const isDirectPurchase = /(satın alma|satin alma|purchase|kauf|compra|ödeme|payment)/i.test(tx) && !isSoldDesc;

      if (
        !isRefund &&
        !isDirectPurchase &&
        (isExchangeCombined || isSoldDesc || (hasResource && /transfer|aktarım|aktarim|takas|exchange|borsa/i.test(combined)))
      ) {
        return {
          kind: 'sale',
          categoryId: 'exchange_sale',
          resource: detectedRes,
          resourceQty: extractResourceQty(info)
        };
      }
      return {
        kind: 'other_in',
        categoryId: 'other_in',
        resource: 'unknown',
        resourceQty: 0
      };
    }

    // Negatif işlemler (Harcamalar)
    if (change < 0) {
      // 1) Üretim bonusları (+20%) -> hammadde kelimesi geçtiği için borsadan önce kontrol edilir
      if (/(üretim|uretim|production|produção|producción|produktion|artış|artis|arttır|arttir|\+20%|20%.*(odun|kil|demir|wood|clay|iron|hammadde|resource))/i.test(combined)) {
        return { kind: 'spend', categoryId: 'resource_boost', resource: detectedRes, resourceQty: 0 };
      }

      // 2) Hammadde Alımı (Premium Borsası)
      if (
        isExchangeTx ||
        (detectedRes !== 'unknown' &&
          !/(inşaat|insaat|süre|sure|bina|duvar|build|construct|event|etkinlik|bayrak|flag|şövalye|sovalye|paladin)/i.test(combined))
      ) {
        return {
          kind: 'spend',
          categoryId: 'exchange_buy',
          resource: detectedRes,
          resourceQty: extractResourceQty(info)
        };
      }

      // 3) Abonelikler (PA / AM / FA)
      if (/(hesap yöneticisi|hesap yoneticisi|account manager|account-manager|gerente de conta|menedżer konta)/i.test(combined)) {
        return { kind: 'spend', categoryId: 'account_manager', resource: 'unknown', resourceQty: 0 };
      }
      if (/(yağma asistanı|yagma asistani|farm assistant|loot assistant|farm-assistent|assistente de saque|asystent farmera)/i.test(combined)) {
        return { kind: 'spend', categoryId: 'farm_assistant', resource: 'unknown', resourceQty: 0 };
      }
      if (/(premium hesap|premium account|premium-account|conta premium|konto premium|premium üyelik|premium uyelik)/i.test(combined)) {
        return { kind: 'spend', categoryId: 'premium_account', resource: 'unknown', resourceQty: 0 };
      }

      // 4) İnşaat & Süre Kısaltma / Maliyet Azaltma
      if (/(inşaat|insaat|süre|sure|azalt|kısalt|kisalt|anında|aninda|tamamla|ucuzlat|maliyet|bina|duvar|merkez|ana bina|yıkım|yikim|construction|build|instant|completion|reduction|halve|bauzeit|sofort|cost reduction|wall|headquarters)/i.test(combined)) {
        return { kind: 'spend', categoryId: 'construction', resource: 'unknown', resourceQty: 0 };
      }

      // 5) Bayrak, Şövalye, Kalıntı & Envanter / Pazar Oranı
      if (/(bayrak|flag|şövalye|sovalye|paladin|kalıntı|kalinti|relic|kitap|book|beceri|skill|canlandır|canlandir|revive|eğit|egit|train|envanter|inventory|paket|package|tüccar|tuccar|merchant|takas oranı|takas orani|trade ratio)/i.test(combined)) {
        return { kind: 'spend', categoryId: 'flags_paladin', resource: 'unknown', resourceQty: 0 };
      }

      // 6) Etkinlikler (Eventler)
      if (/(etkinlik|event|çark|cark|wheel|kale|castle|örs|ors|anvil|barikat|barricade|şölen|solen|feast|panayır|panayir|fair|hazine|treasure|canavar|beast|kurtarma|rescue|kral|king|savaş|savas|battle|çevir|cevir|spin|yenile|refill|turnuva|tournament|sandık|sandik|chest|çekiç|cekic|hammer|kart|card|labirent|labyrinth|kuşatma|kusatma|siege|hasat|harvest|sefer|expedition|oyun|game|deneme|try)/i.test(combined)) {
        return { kind: 'spend', categoryId: 'events', resource: 'unknown', resourceQty: 0 };
      }

      // 7) Transferler
      if (/(transfer|aktarım|aktarim|aktar|hediye|gift|gönder|gonder|\bto:)/i.test(combined)) {
        return { kind: 'spend', categoryId: 'transfer_out', resource: 'unknown', resourceQty: 0 };
      }

      // 8) Diğer Harcamalar
      return { kind: 'spend', categoryId: 'other', resource: 'unknown', resourceQty: 0 };
    }

    return { kind: 'neutral', categoryId: 'other', resource: 'unknown', resourceQty: 0 };
  };

  // =========================================================================
  // 4. VERİ ÇEKME (DÜNYA BİLGİSİ & PREMIUM LOG TARAYICI)
  // =========================================================================
  const extractWorldDisplayNameFromDoc = (doc) => {
    const suffixRe = /\s*(ayarları|ayarlari|settings|einstellungen|ustawienia|configurações|configuracoes|configuración|configuracion|paramètres|parametres|impostazioni|instellingen|setări|setari|nastavení|nastaveni|beállítások|beallitasok)\s*$/i;
    const h3s = Array.from(doc.querySelectorAll('.content-display h3, h3'));
    for (const h3 of h3s) {
      const text = (h3.textContent || '').replace(/\s+/g, ' ').trim();
      if (suffixRe.test(text)) {
        const stripped = text.replace(suffixRe, '').trim();
        if (stripped) return stripped;
      }
    }

    if (CURRENT_WORLD) {
      const links = Array.from(doc.querySelectorAll('a[href*="/page/stats"], a[href*="/page/settings"]'));
      for (const a of links) {
        const href = (a.getAttribute('href') || '').toLowerCase();
        if (href.includes(`//${CURRENT_WORLD}.`)) {
          const txt = (a.textContent || '').replace(/\s+/g, ' ').trim();
          if (txt) return txt;
        }
      }
    }

    return '';
  };

  const extractWorldInfoFromDoc = (doc) => {
    const displayName = extractWorldDisplayNameFromDoc(doc);
    const startLabelRe = /(başlama\s*tarihi|başlangıç\s*tarihi|start\s*date|startdatum|data\s*de\s*in[ií]cio|fecha\s*de\s*inicio|date\s*de\s*d[ée]but|data\s*rozpocz[eę]cia|data\s*di\s*inizio|za[čc][áa]tek|kezdet|начало)/i;
    const rows = Array.from(doc.querySelectorAll('.data-table tr, table.vis tr, table tr'));

    for (const tr of rows) {
      const cells = tr.querySelectorAll('th, td');
      if (cells.length < 2) continue;
      const key = (cells[0].textContent || '').trim();
      const val = (cells[1].textContent || '').replace(/\s+/g, ' ').trim();
      if (startLabelRe.test(key)) {
        const ms = parseTwDate(val);
        if (ms !== null) {
          return { startMs: ms, startLabel: val, displayName };
        }
      }
    }

    // Yabancı dil yedek kontrolü: Ayarlar tablosunun son satırındaki tam saatli tarih hücresi
    const dataTables = doc.querySelectorAll('.data-table');
    const lastTable = dataTables[dataTables.length - 1];
    if (lastTable) {
      const tableRows = Array.from(lastTable.querySelectorAll('tr')).reverse();
      for (const tr of tableRows) {
        const cells = tr.querySelectorAll('th, td');
        if (cells.length < 2) continue;
        const val = (cells[1].textContent || '').replace(/\s+/g, ' ').trim();
        if (/\d{1,2}:\d{2}/.test(val)) {
          const ms = parseTwDate(val);
          if (ms !== null) {
            return { startMs: ms, startLabel: val, displayName };
          }
        }
      }
    }

    return { startMs: null, startLabel: '', displayName };
  };

  const fetchWorldInfo = async (signal) => {
    const parser = new DOMParser();
    const endpoints = [`${location.origin}/page/settings`, `${location.origin}/stat.php?mode=settings`];
    let best = { startMs: null, startLabel: '', displayName: '' };

    for (const url of endpoints) {
      try {
        const res = await fetch(url, { credentials: 'same-origin', signal });
        if (!res.ok) continue;
        const html = await res.text();
        const doc = parser.parseFromString(html, 'text/html');
        const info = extractWorldInfoFromDoc(doc);
        if (!best.displayName && info.displayName) best.displayName = info.displayName;
        if (info.startMs !== null) {
          return {
            startMs: info.startMs,
            startLabel: info.startLabel,
            displayName: info.displayName || best.displayName
          };
        }
      } catch (err) {
        if (err && err.name === 'AbortError') throw err;
      }
    }

    return best;
  };

  const buildLogUrl = (page) => {
    if (window.TribalWars && typeof window.TribalWars.buildURL === 'function') {
      return window.TribalWars.buildURL('GET', 'premium', { mode: 'log', page });
    }
    const base = window.game_data.link_base_pure || '/game.php?screen=';
    return `${base}premium&mode=log&page=${page}`;
  };

  const extractMaxPage = (doc) => {
    let maxPage = 0;
    const elements = doc.querySelectorAll('a.paged-nav-item, a[href*="mode=log"][href*="page="], select option[value*="page="]');
    elements.forEach((el) => {
      const ref = el.getAttribute('href') || el.getAttribute('value') || '';
      const m = ref.match(/[?&]page=(\d+)/);
      if (m) {
        const p = parseInt(m[1], 10);
        if (!Number.isNaN(p) && p > maxPage) maxPage = p;
      }
    });
    return maxPage;
  };

  const parseLogDocument = (doc) => {
    if (doc.querySelector('#bot_check, .captcha, #captcha')) {
      throw new Error('BOT_CHECK');
    }

    const tables = Array.from(doc.querySelectorAll('#content_value table.vis, table.vis'));
    let targetTable = null;
    let bestScore = 0;

    for (const table of tables) {
      const trs = Array.from(table.querySelectorAll('tr'));
      let score = 0;
      for (const tr of trs) {
        const tds = tr.querySelectorAll('td');
        if (tds.length >= 5) {
          const changeText = (tds[3]?.textContent || '').trim();
          if (/^[+-]?\s*[\d.,]+$/.test(changeText)) {
            score++;
          }
        }
      }
      if (score > bestScore) {
        bestScore = score;
        targetTable = table;
      }
    }

    if (!targetTable) return [];

    const parsed = [];
    const trs = targetTable.querySelectorAll('tr');
    trs.forEach((tr) => {
      const tds = tr.querySelectorAll('td');
      if (tds.length < 5) return;
      const date = (tds[0]?.textContent || '').replace(/\s+/g, ' ').trim();
      const worldRaw = (tds[1]?.textContent || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
      const worldKey = toLowerClean(worldRaw);
      const txType = (tds[2]?.textContent || '').replace(/\s+/g, ' ').trim();
      const changeStr = (tds[3]?.textContent || '').replace(/\s+/g, ' ').trim();
      const balanceStr = (tds[4]?.textContent || '').replace(/\s+/g, ' ').trim();
      const info = (tds[5]?.textContent || '').replace(/\s+/g, ' ').trim();

      if (!date || !/^[+-]?\s*[\d.,]+$/.test(changeStr)) return;

      const ts = parseTwDate(date);
      const change = parsePP(changeStr);
      const balance = parsePP(balanceStr);
      const meta = classifyEntry(txType, change, info);

      parsed.push({
        date,
        ts,
        world: worldRaw,
        worldKey,
        isCurrentWorld: isCurrentWorldCell(worldRaw, CURRENT_WORLD, state.worldDisplayName),
        txType,
        change,
        balance,
        info,
        ...meta
      });
    });

    return parsed;
  };

  const sleep = (ms, signal) =>
    new Promise((resolve, reject) => {
      const timer = setTimeout(resolve, ms);
      if (signal) {
        signal.addEventListener(
          'abort',
          () => {
            clearTimeout(timer);
            reject(new DOMException('Aborted', 'AbortError'));
          },
          { once: true }
        );
      }
    });

  // =========================================================================
  // 5. HESAPLAMA & İSTATİSTİK MOTORU
  // =========================================================================
  const computeStats = () => {
    const scopeFilter = state.scanScope === 'current' ? '__current__' : state.selectedWorld;
    const filtered = state.rows.filter((r) => {
      if (scopeFilter === '__all__') return true;
      if (scopeFilter === '__current__') return r.isCurrentWorld;
      return r.worldKey === scopeFilter;
    });

    const stats = {
      totalRows: filtered.length,
      totalSpend: 0,
      spendCount: 0,
      totalSalesPP: 0,
      salesCount: 0,
      otherIncomePP: 0,
      otherIncomeCount: 0,
      categories: {},
      salesByResource: {
        wood: { pp: 0, qty: 0, count: 0 },
        clay: { pp: 0, qty: 0, count: 0 },
        iron: { pp: 0, qty: 0, count: 0 },
        unknown: { pp: 0, qty: 0, count: 0 }
      },
      buysByResource: {
        wood: { pp: 0, qty: 0, count: 0 },
        clay: { pp: 0, qty: 0, count: 0 },
        iron: { pp: 0, qty: 0, count: 0 },
        unknown: { pp: 0, qty: 0, count: 0 }
      },
      rows: filtered
    };

    Object.keys(CATEGORIES).forEach((id) => {
      stats.categories[id] = {
        ...CATEGORIES[id],
        pp: 0,
        count: 0,
        subItems: {}
      };
    });

    for (const row of filtered) {
      if (row.kind === 'spend') {
        const amount = Math.abs(row.change);
        stats.totalSpend += amount;
        stats.spendCount++;

        const cat = stats.categories[row.categoryId] || stats.categories.other;
        cat.pp += amount;
        cat.count++;

        const subKey = (row.info || row.txType || 'Belirtilmemiş').trim();
        if (!cat.subItems[subKey]) {
          cat.subItems[subKey] = { label: subKey, pp: 0, count: 0 };
        }
        cat.subItems[subKey].pp += amount;
        cat.subItems[subKey].count++;

        if (row.categoryId === 'exchange_buy') {
          const resBucket = stats.buysByResource[row.resource] || stats.buysByResource.unknown;
          resBucket.pp += amount;
          resBucket.qty += row.resourceQty;
          resBucket.count++;
        }
      } else if (row.kind === 'sale') {
        stats.totalSalesPP += row.change;
        stats.salesCount++;
        const resBucket = stats.salesByResource[row.resource] || stats.salesByResource.unknown;
        resBucket.pp += row.change;
        resBucket.qty += row.resourceQty;
        resBucket.count++;
      } else if (row.kind === 'other_in') {
        stats.otherIncomePP += row.change;
        stats.otherIncomeCount++;
      }
    }

    stats.sortedCategories = Object.values(stats.categories)
      .filter((c) => c.pp > 0)
      .sort((a, b) => b.pp - a.pp);

    stats.exchangeBuyPP = stats.categories.exchange_buy.pp;
    stats.exchangeNetPP = stats.totalSalesPP - stats.exchangeBuyPP;
    stats.netWorldPP = stats.totalSalesPP - stats.totalSpend;

    return stats;
  };

  // =========================================================================
  // 6. MODERN 2026 ARAYÜZ (SHADOW DOM — ANİMASYONSUZ, BULANIKLIKSIZ)
  // =========================================================================
  const host = document.createElement('div');
  host.id = 'tw26-pp-analyzer-host';
  host.style.cssText = 'position:fixed;inset:0;z-index:999999;';
  const shadow = host.attachShadow({ mode: 'open' });

  const CSS = `
    :host {
      all: initial;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    /* Tema Değişkenleri: Modern 2026 Açık Tema (Varsayılan — Oyun Parşömeni) */
    .tw26-root {
      --bg-overlay: rgba(15, 12, 8, 0.68);
      --bg-modal: #f6eedc;
      --bg-surface: #fdf9ef;
      --bg-surface-2: #efe2c6;
      --bg-surface-hover: #e7d5af;
      --border: rgba(125, 81, 15, 0.18);
      --border-strong: rgba(125, 81, 15, 0.36);
      --text-primary: #23180c;
      --text-secondary: #5c4328;
      --text-muted: #84694a;
      --accent-gold: #9e6510;
      --accent-gold-contrast: #ffffff;
      --accent-gold-bg: rgba(158, 101, 16, 0.11);
      --accent-red: #c2332a;
      --accent-red-btn: #c2332a;
      --accent-red-bg: rgba(194, 51, 42, 0.10);
      --accent-green: #167945;
      --accent-green-contrast: #ffffff;
      --accent-green-glow: rgba(22, 121, 69, 0.45);
      --accent-green-bg: rgba(22, 121, 69, 0.10);
      --track-bg: rgba(92, 67, 40, 0.12);
      --tab-active-badge-bg: rgba(255, 255, 255, 0.22);
      --shadow: 0 24px 64px rgba(0, 0, 0, 0.45);
    }

    /* Alternatif Tema: Koyu Modern Bronz / Obsidyen (2026) */
    .tw26-root[data-theme="dark"] {
      --bg-overlay: rgba(0, 0, 0, 0.74);
      --bg-modal: #16120e;
      --bg-surface: #1e1813;
      --bg-surface-2: #261f18;
      --bg-surface-hover: #2d241c;
      --border: rgba(212, 162, 76, 0.22);
      --border-strong: rgba(212, 162, 76, 0.42);
      --text-primary: #f5ead6;
      --text-secondary: #b9a78e;
      --text-muted: #84735e;
      --accent-gold: #d8a54c;
      --accent-gold-contrast: #16120e;
      --accent-gold-bg: rgba(216, 165, 76, 0.14);
      --accent-red: #e06158;
      --accent-red-btn: #c93b32;
      --accent-red-bg: rgba(224, 97, 88, 0.14);
      --accent-green: #4ec484;
      --accent-green-contrast: #0b2416;
      --accent-green-glow: rgba(78, 196, 132, 0.45);
      --accent-green-bg: rgba(78, 196, 132, 0.14);
      --track-bg: rgba(255, 240, 215, 0.08);
      --tab-active-badge-bg: rgba(0, 0, 0, 0.18);
      --shadow: 0 24px 64px rgba(0, 0, 0, 0.72);
    }

    /* Sadece Karartma — Bulanıklık ve Animasyon Yok */
    .tw26-overlay {
      position: fixed;
      inset: 0;
      background: var(--bg-overlay);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }

    .tw26-modal {
      width: min(1020px, 95vw);
      max-height: 90vh;
      background: var(--bg-modal);
      color: var(--text-primary);
      border: 1px solid var(--border-strong);
      border-radius: 16px;
      box-shadow: var(--shadow);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      font-size: 13px;
      line-height: 1.45;
      font-variant-numeric: tabular-nums;
    }

    /* Header */
    .tw26-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 16px 20px;
      border-bottom: 1px solid var(--border);
      background: var(--bg-surface);
      flex-shrink: 0;
    }

    .tw26-brand {
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 0;
    }

    .tw26-brand-badge {
      width: 38px;
      height: 38px;
      border-radius: 10px;
      background: var(--accent-gold-bg);
      border: 1px solid var(--border-strong);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .tw26-brand-badge img {
      width: 20px;
      height: 20px;
      object-fit: contain;
    }

    .tw26-title-wrap {
      min-width: 0;
    }

    .tw26-title-row {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }

    .tw26-title {
      font-size: 16px;
      font-weight: 700;
      letter-spacing: -0.015em;
      color: var(--text-primary);
    }

    .tw26-world-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 2px 9px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      background: var(--accent-gold-bg);
      color: var(--accent-gold);
      border: 1px solid var(--border-strong);
    }

    .tw26-subtitle {
      font-size: 12px;
      color: var(--text-secondary);
      margin-top: 2px;
    }

    .tw26-header-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
      flex-wrap: wrap;
    }

    .tw26-scope-switch {
      display: inline-flex;
      align-items: center;
      padding: 3px;
      border-radius: 9px;
      border: 1px solid var(--border);
      background: var(--bg-surface-2);
      gap: 2px;
    }

    .tw26-scope-btn {
      height: 26px;
      padding: 0 10px;
      border: none;
      border-radius: 6px;
      background: transparent;
      color: var(--text-secondary);
      font-size: 11.5px;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
    }

    .tw26-scope-btn:hover {
      color: var(--text-primary);
    }

    .tw26-scope-btn.active {
      background: var(--accent-gold);
      color: var(--accent-gold-contrast);
    }

    .tw26-select {
      height: 32px;
      padding: 0 24px 0 10px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bg-surface-2);
      color: var(--text-primary);
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      outline: none;
    }

    .tw26-select:hover, .tw26-select:focus {
      border-color: var(--accent-gold);
    }

    .tw26-icon-btn {
      height: 34px;
      width: 34px;
      border-radius: 9px;
      border: 1px solid var(--border);
      background: var(--bg-surface-2);
      color: var(--text-secondary);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    .tw26-icon-btn:hover {
      background: var(--bg-surface-hover);
      color: var(--text-primary);
      border-color: var(--border-strong);
    }

    .tw26-close-btn {
      height: 34px;
      padding: 0 10px;
      border-radius: 9px;
      border: 1px solid var(--border);
      background: var(--bg-surface-2);
      color: var(--text-secondary);
      display: inline-flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
      font-size: 11px;
      font-weight: 600;
    }

    .tw26-close-btn:hover {
      background: var(--accent-red-bg);
      border-color: var(--accent-red);
      color: var(--accent-red);
    }

    .tw26-svg {
      width: 15px;
      height: 15px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .tw26-svg svg {
      width: 100%;
      height: 100%;
      display: block;
    }

    /* Durum & Kontrol Çubuğu */
    .tw26-toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 10px 20px;
      border-bottom: 1px solid var(--border);
      background: var(--bg-modal);
      flex-wrap: wrap;
      flex-shrink: 0;
    }

    .tw26-status-group {
      display: flex;
      align-items: center;
      gap: 10px;
      flex: 1;
      min-width: 240px;
    }

    .tw26-status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--accent-green);
      flex-shrink: 0;
    }

    .tw26-status-dot.ready {
      background: var(--text-muted);
    }

    .tw26-status-dot.scanning {
      background: var(--accent-gold);
    }

    .tw26-status-dot.error {
      background: var(--accent-red);
    }

    .tw26-status-meta {
      flex: 1;
      min-width: 0;
    }

    .tw26-status-text {
      font-size: 12px;
      color: var(--text-secondary);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .tw26-progress-track {
      height: 4px;
      width: 100%;
      max-width: 320px;
      background: var(--track-bg);
      border-radius: 999px;
      overflow: hidden;
      margin-top: 5px;
    }

    .tw26-progress-fill {
      height: 100%;
      background: var(--accent-gold);
      border-radius: 999px;
    }

    .tw26-btn-group {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }

    .tw26-btn {
      height: 32px;
      padding: 0 12px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bg-surface-2);
      color: var(--text-primary);
      font-size: 12px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
    }

    .tw26-btn:hover {
      background: var(--bg-surface-hover);
      border-color: var(--border-strong);
    }

    .tw26-btn:disabled {
      opacity: 0.48;
      cursor: not-allowed;
    }

    .tw26-btn.primary {
      background: var(--accent-gold-bg);
      border-color: var(--accent-gold);
      color: var(--accent-gold);
    }

    .tw26-btn.primary:hover:not(:disabled) {
      background: var(--accent-gold);
      color: var(--accent-gold-contrast);
    }

    .tw26-btn.success {
      background: var(--accent-green);
      border-color: var(--accent-green);
      color: var(--accent-green-contrast);
    }

    .tw26-btn.success:hover:not(:disabled) {
      filter: brightness(1.06);
    }

    @keyframes tw26-start-blink {
      0%, 100% {
        box-shadow: 0 0 0 0 var(--accent-green-glow);
        opacity: 1;
      }
      50% {
        box-shadow: 0 0 0 6px transparent;
        opacity: 0.65;
      }
    }

    .tw26-btn.success.blink {
      animation: tw26-start-blink 1.25s ease-in-out infinite;
    }

    .tw26-btn.danger {
      background: var(--accent-red-btn);
      border-color: var(--accent-red-btn);
      color: #ffffff;
    }

    .tw26-btn.danger:hover:not(:disabled) {
      filter: brightness(1.08);
    }

    /* İçerik Alanı */
    .tw26-body {
      padding: 18px 20px 20px;
      overflow-y: auto;
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .tw26-body > * {
      flex-shrink: 0;
    }

    .tw26-body::-webkit-scrollbar {
      width: 8px;
    }
    .tw26-body::-webkit-scrollbar-track {
      background: transparent;
    }
    .tw26-body::-webkit-scrollbar-thumb {
      background: var(--border-strong);
      border-radius: 999px;
    }

    /* Hata Kutusu */
    .tw26-alert {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 11px 14px;
      border-radius: 10px;
      background: var(--accent-red-bg);
      border: 1px solid var(--accent-red);
      color: var(--accent-red);
      font-size: 12px;
      font-weight: 600;
    }

    /* KPI Kartları */
    .tw26-kpi-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 12px;
    }

    @media (max-width: 820px) {
      .tw26-kpi-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    .tw26-kpi-card {
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 14px 15px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .tw26-kpi-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      color: var(--text-secondary);
      font-size: 11.5px;
      font-weight: 600;
    }

    .tw26-kpi-icon {
      width: 26px;
      height: 26px;
      border-radius: 7px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .tw26-kpi-icon.red { background: var(--accent-red-bg); color: var(--accent-red); }
    .tw26-kpi-icon.green { background: var(--accent-green-bg); color: var(--accent-green); }
    .tw26-kpi-icon.gold { background: var(--accent-gold-bg); color: var(--accent-gold); }

    .tw26-kpi-value {
      display: flex;
      align-items: center;
      gap: 7px;
      font-size: 22px;
      font-weight: 800;
      letter-spacing: -0.02em;
      color: var(--text-primary);
    }

    .tw26-kpi-value.red { color: var(--accent-red); }
    .tw26-kpi-value.green { color: var(--accent-green); }

    .tw26-kpi-sub {
      font-size: 11px;
      color: var(--text-muted);
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    .tw26-pp-icon {
      width: 17px;
      height: 17px;
      object-fit: contain;
      vertical-align: middle;
      flex-shrink: 0;
    }

    .tw26-pp-icon.sm {
      width: 14px;
      height: 14px;
    }

    .tw26-res-icon {
      width: 16px;
      height: 16px;
      object-fit: contain;
      vertical-align: middle;
      flex-shrink: 0;
    }

    /* Sekme Çubuğu */
    .tw26-tabs {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 4px;
      border-radius: 11px;
      background: var(--bg-surface);
      border: 1px solid var(--border);
      width: fit-content;
    }

    .tw26-tab {
      height: 32px;
      padding: 0 14px;
      border: none;
      border-radius: 8px;
      background: transparent;
      color: var(--text-secondary);
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 7px;
    }

    .tw26-tab:hover {
      color: var(--text-primary);
    }

    .tw26-tab.active {
      background: var(--accent-gold);
      color: var(--accent-gold-contrast);
    }

    .tw26-tab-badge {
      padding: 1px 6px;
      border-radius: 999px;
      font-size: 10.5px;
      font-weight: 700;
      background: var(--tab-active-badge-bg);
    }

    .tw26-tab:not(.active) .tw26-tab-badge {
      background: var(--bg-surface-2);
      color: var(--text-secondary);
    }

    /* Genel Bakış 2 Sütunlu Grid */
    .tw26-overview-grid {
      display: grid;
      grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr);
      gap: 14px;
      align-items: start;
    }

    @media (max-width: 820px) {
      .tw26-overview-grid {
        grid-template-columns: 1fr;
      }
    }

    .tw26-panel {
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      overflow: hidden;
    }

    .tw26-panel-head {
      padding: 12px 15px;
      border-bottom: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .tw26-panel-title {
      font-size: 13px;
      font-weight: 700;
      color: var(--text-primary);
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .tw26-panel-note {
      font-size: 11px;
      color: var(--text-muted);
    }

    /* Kategori Listesi */
    .tw26-cat-list {
      display: flex;
      flex-direction: column;
    }

    .tw26-cat-item {
      border-bottom: 1px solid var(--border);
    }
    .tw26-cat-item:last-child {
      border-bottom: none;
    }

    .tw26-cat-row {
      width: 100%;
      border: none;
      background: transparent;
      color: inherit;
      padding: 12px 15px;
      text-align: left;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 7px;
    }

    .tw26-cat-row:hover {
      background: var(--bg-surface-hover);
    }

    .tw26-cat-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .tw26-cat-left {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }

    .tw26-cat-icon-box {
      width: 30px;
      height: 30px;
      border-radius: 8px;
      background: var(--bg-surface-2);
      border: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      color: var(--accent-gold);
    }

    .tw26-cat-icon-box img {
      width: 18px;
      height: 18px;
      object-fit: contain;
    }

    .tw26-cat-name {
      font-size: 13px;
      font-weight: 600;
      color: var(--text-primary);
    }

    .tw26-cat-count {
      font-size: 11px;
      color: var(--text-muted);
    }

    .tw26-cat-right {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-shrink: 0;
    }

    .tw26-cat-pct {
      font-size: 11px;
      font-weight: 700;
      color: var(--text-secondary);
      background: var(--bg-surface-2);
      padding: 2px 7px;
      border-radius: 6px;
    }

    .tw26-cat-pp {
      font-size: 13.5px;
      font-weight: 700;
      color: var(--text-primary);
      display: inline-flex;
      align-items: center;
      gap: 5px;
      min-width: 78px;
      justify-content: flex-end;
    }

    .tw26-cat-bar-track {
      height: 5px;
      width: 100%;
      background: var(--track-bg);
      border-radius: 999px;
      overflow: hidden;
    }

    .tw26-cat-bar-fill {
      height: 100%;
      border-radius: 999px;
    }

    /* Genişletilmiş Kategori Detayları */
    .tw26-cat-details {
      background: var(--bg-modal);
      border-top: 1px solid var(--border);
      padding: 10px 15px 12px 55px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .tw26-sub-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      font-size: 12px;
      padding: 4px 0;
      border-bottom: 1px dashed var(--border);
    }
    .tw26-sub-row:last-child {
      border-bottom: none;
    }

    .tw26-sub-label {
      color: var(--text-secondary);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .tw26-sub-val {
      color: var(--text-primary);
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }

    .tw26-mini-res-strip {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
      margin-bottom: 8px;
    }

    .tw26-mini-res-box {
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 7px 9px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      font-size: 11.5px;
    }

    /* Sağ Kolon: Donut Grafik + Hammadde Satış Kartı */
    .tw26-side-stack {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .tw26-donut-wrap {
      padding: 16px;
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .tw26-donut-svg {
      width: 124px;
      height: 124px;
      flex-shrink: 0;
    }

    .tw26-legend {
      display: flex;
      flex-direction: column;
      gap: 6px;
      flex: 1;
      min-width: 0;
    }

    .tw26-legend-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: 11.5px;
    }

    .tw26-legend-left {
      display: flex;
      align-items: center;
      gap: 7px;
      min-width: 0;
    }

    .tw26-legend-dot {
      width: 9px;
      height: 9px;
      border-radius: 3px;
      flex-shrink: 0;
    }

    .tw26-legend-name {
      color: var(--text-secondary);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .tw26-legend-val {
      color: var(--text-primary);
      font-weight: 700;
      flex-shrink: 0;
    }

    /* Hammadde Satış Satırları */
    .tw26-res-list {
      padding: 12px 15px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .tw26-res-card {
      background: var(--bg-surface-2);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 11px 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .tw26-res-left {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .tw26-res-badge {
      width: 32px;
      height: 32px;
      border-radius: 8px;
      background: var(--bg-surface);
      border: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .tw26-res-title {
      font-size: 13px;
      font-weight: 700;
      color: var(--text-primary);
    }

    .tw26-res-meta {
      font-size: 11px;
      color: var(--text-muted);
      margin-top: 1px;
    }

    .tw26-res-pp {
      font-size: 14px;
      font-weight: 800;
      color: var(--accent-green);
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }

    /* Hammadde Satışları Büyük Tab */
    .tw26-sales-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 12px;
    }

    @media (max-width: 720px) {
      .tw26-sales-grid {
        grid-template-columns: 1fr;
      }
    }

    .tw26-sale-big-card {
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .tw26-sale-big-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .tw26-sale-big-name {
      display: flex;
      align-items: center;
      gap: 9px;
      font-size: 14px;
      font-weight: 700;
    }

    .tw26-sale-big-pp {
      font-size: 22px;
      font-weight: 800;
      color: var(--accent-green);
      display: flex;
      align-items: center;
      gap: 7px;
    }

    .tw26-sale-stat-row {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      color: var(--text-secondary);
      padding-top: 6px;
      border-top: 1px solid var(--border);
    }

    /* İşlem Geçmişi Tablosu */
    .tw26-history-controls {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
      padding: 12px 15px;
      border-bottom: 1px solid var(--border);
    }

    .tw26-search-box {
      position: relative;
      flex: 1;
      min-width: 200px;
      max-width: 340px;
    }

    .tw26-search-box .tw26-svg {
      position: absolute;
      left: 10px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-muted);
      pointer-events: none;
    }

    .tw26-input {
      width: 100%;
      height: 32px;
      padding: 0 10px 0 32px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bg-surface-2);
      color: var(--text-primary);
      font-size: 12px;
      outline: none;
    }

    .tw26-input:focus {
      border-color: var(--accent-gold);
    }

    .tw26-filter-pills {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    .tw26-pill {
      height: 28px;
      padding: 0 10px;
      border-radius: 7px;
      border: 1px solid var(--border);
      background: var(--bg-surface-2);
      color: var(--text-secondary);
      font-size: 11.5px;
      font-weight: 600;
      cursor: pointer;
    }

    .tw26-pill.active {
      background: var(--accent-gold-bg);
      border-color: var(--accent-gold);
      color: var(--accent-gold);
    }

    .tw26-table-wrap {
      overflow-x: auto;
      max-height: 380px;
      overflow-y: auto;
    }

    .tw26-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 12px;
    }

    .tw26-table th {
      position: sticky;
      top: 0;
      background: var(--bg-surface-2);
      color: var(--text-secondary);
      font-weight: 700;
      text-align: left;
      padding: 9px 12px;
      border-bottom: 1px solid var(--border-strong);
      white-space: nowrap;
    }

    .tw26-table td {
      padding: 8px 12px;
      border-bottom: 1px solid var(--border);
      color: var(--text-primary);
      vertical-align: middle;
    }

    .tw26-table tr:hover td {
      background: var(--bg-surface-hover);
    }

    .tw26-tag {
      display: inline-flex;
      align-items: center;
      padding: 2px 8px;
      border-radius: 6px;
      font-size: 11px;
      font-weight: 600;
      background: var(--bg-surface-2);
      color: var(--text-secondary);
      border: 1px solid var(--border);
      white-space: nowrap;
    }

    .tw26-tag.sale {
      background: var(--accent-green-bg);
      border-color: var(--accent-green);
      color: var(--accent-green);
    }

    .tw26-val-neg {
      color: var(--accent-red);
      font-weight: 700;
    }

    .tw26-val-pos {
      color: var(--accent-green);
      font-weight: 700;
    }

    .tw26-empty {
      padding: 28px 16px;
      text-align: center;
      color: var(--text-muted);
      font-size: 12.5px;
    }

    /* Footer */
    .tw26-footer {
      padding: 10px 20px;
      border-top: 1px solid var(--border);
      background: var(--bg-surface);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      font-size: 11px;
      color: var(--text-muted);
      flex-shrink: 0;
    }
  `;

  shadow.innerHTML = `
    <style>${CSS}</style>
    <div class="tw26-root" data-theme="${escapeHtml(state.theme)}">
      <div class="tw26-overlay" id="tw26-overlay">
        <div class="tw26-modal" role="dialog" aria-modal="true" aria-label="Premium Takibi">
          <div class="tw26-header">
            <div class="tw26-brand">
              <div class="tw26-brand-badge">
                <img src="${escapeHtml(GAME_ICONS.pp)}" alt="PP" data-fallback="crown">
              </div>
              <div class="tw26-title-wrap">
                <div class="tw26-title-row">
                  <span class="tw26-title">Premium Takibi</span>
                  <span class="tw26-world-pill" id="tw26-world-badge">${escapeHtml((CURRENT_WORLD || 'DÜNYA').toUpperCase())}</span>
                </div>
                <div class="tw26-subtitle" id="tw26-subtitle">${escapeHtml(PLAYER_NAME)} — ${escapeHtml((CURRENT_WORLD || 'DÜNYA').toUpperCase())} Harcama ve Hammadde Satış Raporu</div>
              </div>
            </div>

            <div class="tw26-header-actions">
              <div class="tw26-scope-switch" id="tw26-scope-switch" role="group" aria-label="Dünya Tarama Tercihi">
                <button type="button" class="tw26-scope-btn${state.scanScope === 'current' ? ' active' : ''}" data-scope="current" title="Yalnızca aktif dünyanın başlangıcına kadar olan geçmişini tara">
                  Sadece ${escapeHtml((CURRENT_WORLD || 'DÜNYA').toUpperCase())}
                </button>
                <button type="button" class="tw26-scope-btn${state.scanScope === 'all' ? ' active' : ''}" data-scope="all" title="Hesaptaki tüm dünyalar ve tüm tarihleri tara">
                  Tüm Geçmiş
                </button>
              </div>
              <button type="button" class="tw26-icon-btn" id="tw26-theme-btn" title="${state.theme === 'dark' ? 'Açık Temaya Geç' : 'Koyu Temaya Geç'}">
                <span class="tw26-svg">${state.theme === 'dark' ? SVG.sun : SVG.moon}</span>
              </button>
              <button type="button" class="tw26-close-btn" id="tw26-close-btn" title="Kapat (ESC)">
                <span>ESC</span>
                <span class="tw26-svg">${SVG.close}</span>
              </button>
            </div>
          </div>

          <div class="tw26-toolbar" id="tw26-toolbar"></div>
          <div class="tw26-body" id="tw26-body"></div>

          <div class="tw26-footer">
            <span id="tw26-footer-left">Veriler analiz ediliyor...</span>
            <span>Kapatmak için ESC veya sağ üstteki çarpı butonunu kullanın • <strong style="color:var(--text-secondary)">Yapımcı: HelmeS</strong></span>
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(host);

  const rootEl = shadow.querySelector('.tw26-root');
  const subtitleEl = shadow.getElementById('tw26-subtitle');
  const worldBadgeEl = shadow.getElementById('tw26-world-badge');
  const scopeSwitchEl = shadow.getElementById('tw26-scope-switch');
  const themeBtnEl = shadow.getElementById('tw26-theme-btn');
  const closeBtnEl = shadow.getElementById('tw26-close-btn');
  const toolbarEl = shadow.getElementById('tw26-toolbar');
  const bodyEl = shadow.getElementById('tw26-body');
  const footerLeftEl = shadow.getElementById('tw26-footer-left');

  // Kırık oyun görseli olursa temiz SVG yedeği yerleştir
  const attachImgFallbacks = (container) => {
    container.querySelectorAll('img[data-fallback]').forEach((img) => {
      img.addEventListener(
        'error',
        () => {
          const key = img.getAttribute('data-fallback') || 'layers';
          const span = document.createElement('span');
          span.className = 'tw26-svg';
          span.innerHTML = SVG[key] || SVG.layers;
          img.replaceWith(span);
        },
        { once: true }
      );
    });
  };

  const renderPPImg = (small = false) =>
    `<img class="tw26-pp-icon${small ? ' sm' : ''}" src="${escapeHtml(GAME_ICONS.pp)}" alt="PP" data-fallback="crown">`;

  const renderResImg = (resKey) => {
    const src = GAME_ICONS[resKey];
    if (!src) return `<span class="tw26-svg">${SVG.layers}</span>`;
    return `<img class="tw26-res-icon" src="${escapeHtml(src)}" alt="${escapeHtml(resKey)}" data-fallback="layers">`;
  };

  const renderCategoryIcon = (cat) => {
    if (cat.gameIcon && GAME_ICONS[cat.gameIcon]) {
      return `<img src="${escapeHtml(GAME_ICONS[cat.gameIcon])}" alt="" data-fallback="${escapeHtml(cat.fallbackSvg)}">`;
    }
    return `<span class="tw26-svg">${SVG[cat.fallbackSvg] || SVG.layers}</span>`;
  };

  const buildDonutSvg = (categories, totalSpend) => {
    const r = 46;
    const cx = 62;
    const cy = 62;
    const circumference = 2 * Math.PI * r;

    if (!totalSpend || categories.length === 0) {
      return `
        <svg class="tw26-donut-svg" viewBox="0 0 124 124">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--track-bg)" stroke-width="14" />
          <text x="${cx}" y="${cy + 4}" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-weight="700">Veri Yok</text>
        </svg>
      `;
    }

    let offset = 0;
    const segments = categories
      .map((cat) => {
        const ratio = cat.pp / totalSpend;
        const len = ratio * circumference;
        const seg = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${cat.color}" stroke-width="14" stroke-dasharray="${len.toFixed(2)} ${circumference.toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 ${cx} ${cy})" />`;
        offset += len;
        return seg;
      })
      .join('');

    return `
      <svg class="tw26-donut-svg" viewBox="0 0 124 124">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--track-bg)" stroke-width="14" />
        ${segments}
        <text x="${cx}" y="${cy - 3}" text-anchor="middle" fill="var(--text-muted)" font-size="9.5" font-weight="600">TOPLAM</text>
        <text x="${cx}" y="${cy + 13}" text-anchor="middle" fill="var(--text-primary)" font-size="13" font-weight="800">${escapeHtml(fmtNum(totalSpend))}</text>
      </svg>
    `;
  };

  // =========================================================================
  // 7. RENDER FONKSİYONLARI
  // =========================================================================
  const getActiveScopeLabel = () => {
    const worldUpper = (CURRENT_WORLD || 'DÜNYA').toUpperCase();
    if (state.scanScope === 'current') return state.worldDisplayName || worldUpper;
    if (state.selectedWorld === '__all__') return 'TÜM DÜNYALAR';
    if (state.selectedWorld === '__current__') return state.worldDisplayName || worldUpper;
    return state.discoveredWorlds.get(state.selectedWorld) || state.selectedWorld.toUpperCase();
  };

  const renderHeaderMeta = () => {
    const worldUpper = (CURRENT_WORLD || 'DÜNYA').toUpperCase();
    const startPart = state.worldStartLabel ? ` • Açılış: ${state.worldStartLabel}` : '';
    const scopeText =
      state.scanScope === 'current'
        ? `${state.worldDisplayName || worldUpper} Harcama ve Hammadde Satış Raporu${startPart}`
        : `Tüm Hesap Geçmişi (${getActiveScopeLabel()})`;
    subtitleEl.textContent = `${PLAYER_NAME} — ${scopeText}`;
    if (worldBadgeEl) {
      worldBadgeEl.textContent = getActiveScopeLabel().toUpperCase();
    }
    if (scopeSwitchEl) {
      scopeSwitchEl.querySelectorAll('.tw26-scope-btn').forEach((btn) => {
        const isAct = btn.getAttribute('data-scope') === state.scanScope;
        btn.classList.toggle('active', isAct);
      });
    }
  };

  const computeProgressPct = () => {
    if (!state.hasStartedScan && !state.scanning) return 0;
    if (state.scanCompleted) return 100;

    if (state.scanScope === 'current' && state.cutoffMs !== null && state.newestTs !== null && state.oldestTs !== null) {
      const span = Math.max(1, state.newestTs - state.cutoffMs);
      const covered = Math.max(0, state.newestTs - state.oldestTs);
      return Math.min(98, Math.max(6, Math.round((covered / span) * 100)));
    }
    return state.accountTotalPages > 0 ? Math.min(98, Math.max(4, Math.round((state.currentPage / state.accountTotalPages) * 100))) : 8;
  };

  const renderWorldFilterHtml = () => {
    if (state.scanScope !== 'all' || !state.hasStartedScan) return '';
    const worldUpper = (CURRENT_WORLD || 'DÜNYA').toUpperCase();
    const currentLabel = state.worldDisplayName ? `${state.worldDisplayName} (${worldUpper})` : worldUpper;
    const opts = [
      `<option value="__all__"${state.selectedWorld === '__all__' ? ' selected' : ''}>Tüm Dünyalar (Taranan)</option>`,
      `<option value="__current__"${state.selectedWorld === '__current__' ? ' selected' : ''}>Aktif Dünya: ${escapeHtml(currentLabel)}</option>`
    ];
    const sorted = Array.from(state.discoveredWorlds.entries()).sort((a, b) => a[1].localeCompare(b[1], 'tr'));
    for (const [key, label] of sorted) {
      if (isCurrentWorldCell(label, CURRENT_WORLD, state.worldDisplayName)) continue;
      opts.push(`<option value="${escapeHtml(key)}"${state.selectedWorld === key ? ' selected' : ''}>${escapeHtml(label)}</option>`);
    }
    return `<select class="tw26-select" id="tw26-world-select" title="Dünya Filtresi">${opts.join('')}</select>`;
  };

  const renderToolbar = () => {
    const pct = computeProgressPct();
    const dotClass = state.errorText ? 'error' : state.scanning ? 'scanning' : !state.hasStartedScan ? 'ready' : '';
    const oldestInfo = state.oldestDate ? ` — Kontrol edilen en eski tarih: ${state.oldestDate}` : '';
    const hasExportData = state.rows.length > 0;

    let actionBtnHtml = '';
    if (state.scanning) {
      actionBtnHtml = `<button type="button" class="tw26-btn danger" data-action="stop"><span class="tw26-svg">${SVG.stop}</span>Durdur</button>`;
    } else if (!state.hasStartedScan) {
      actionBtnHtml = `<button type="button" class="tw26-btn success blink" data-action="start"><span class="tw26-svg">${SVG.play}</span>Başlat</button>`;
    } else {
      actionBtnHtml = `<button type="button" class="tw26-btn success" data-action="rescan"><span class="tw26-svg">${SVG.refresh}</span>Yeniden Tara</button>`;
    }

    toolbarEl.innerHTML = `
      <div class="tw26-status-group">
        <span class="tw26-status-dot ${dotClass}"></span>
        <div class="tw26-status-meta">
          <div class="tw26-status-text">${escapeHtml(state.statusText + oldestInfo)}</div>
          <div class="tw26-progress-track">
            <div class="tw26-progress-fill" style="width:${pct}%"></div>
          </div>
        </div>
      </div>

      <div class="tw26-btn-group">
        ${renderWorldFilterHtml()}
        ${actionBtnHtml}
        <button type="button" class="tw26-btn" data-action="copy"${hasExportData ? '' : ' disabled'}>
          <span class="tw26-svg">${state.copied ? SVG.check : SVG.copy}</span>${state.copied ? 'Kopyalandı' : 'Özeti Kopyala'}
        </button>
        <button type="button" class="tw26-btn" data-action="csv"${hasExportData ? '' : ' disabled'}>
          <span class="tw26-svg">${SVG.download}</span>CSV İndir
        </button>
      </div>
    `;
  };

  const renderOverviewTab = (stats) => {
    const catHtml = stats.sortedCategories.length
      ? stats.sortedCategories
          .map((cat) => {
            const pct = stats.totalSpend > 0 ? ((cat.pp / stats.totalSpend) * 100).toFixed(1) : '0.0';
            const isOpen = state.expandedCategories.has(cat.id);
            const subList = Object.values(cat.subItems).sort((a, b) => b.pp - a.pp);

            let extraResStrip = '';
            if (cat.id === 'exchange_buy') {
              const b = stats.buysByResource;
              extraResStrip = `
                <div class="tw26-mini-res-strip">
                  <div class="tw26-mini-res-box">
                    <span>${renderResImg('wood')} Odun</span>
                    <strong>${fmtNum(b.wood.pp)} PP</strong>
                  </div>
                  <div class="tw26-mini-res-box">
                    <span>${renderResImg('clay')} Kil</span>
                    <strong>${fmtNum(b.clay.pp)} PP</strong>
                  </div>
                  <div class="tw26-mini-res-box">
                    <span>${renderResImg('iron')} Demir</span>
                    <strong>${fmtNum(b.iron.pp)} PP</strong>
                  </div>
                </div>
              `;
            }

            return `
              <div class="tw26-cat-item">
                <button type="button" class="tw26-cat-row" data-toggle-cat="${escapeHtml(cat.id)}">
                  <div class="tw26-cat-top">
                    <div class="tw26-cat-left">
                      <span class="tw26-svg" style="color:var(--text-muted)">${isOpen ? SVG.chevronDown : SVG.chevronRight}</span>
                      <div class="tw26-cat-icon-box">${renderCategoryIcon(cat)}</div>
                      <div>
                        <div class="tw26-cat-name">${escapeHtml(cat.label)}</div>
                        <div class="tw26-cat-count">${fmtNum(cat.count)} işlem</div>
                      </div>
                    </div>
                    <div class="tw26-cat-right">
                      <span class="tw26-cat-pct">%${pct}</span>
                      <span class="tw26-cat-pp">-${fmtNum(cat.pp)} ${renderPPImg(true)}</span>
                    </div>
                  </div>
                  <div class="tw26-cat-bar-track">
                    <div class="tw26-cat-bar-fill" style="width:${pct}%;background:${cat.color}"></div>
                  </div>
                </button>
                ${
                  isOpen
                    ? `
                  <div class="tw26-cat-details">
                    ${extraResStrip}
                    ${subList
                      .slice(0, 25)
                      .map(
                        (sub) => `
                      <div class="tw26-sub-row">
                        <span class="tw26-sub-label" title="${escapeHtml(sub.label)}">${escapeHtml(sub.label)}</span>
                        <span class="tw26-sub-val">
                          <span style="color:var(--text-muted);font-weight:500">${fmtNum(sub.count)}x</span>
                          -${fmtNum(sub.pp)} ${renderPPImg(true)}
                        </span>
                      </div>
                    `
                      )
                      .join('')}
                    ${
                      subList.length > 25
                        ? `<div class="tw26-sub-row"><span class="tw26-sub-label">+${fmtNum(subList.length - 25)} farklı işlem açıklaması daha (İşlem Geçmişi sekmesinden inceleyebilirsiniz)</span></div>`
                        : ''
                    }
                  </div>
                `
                    : ''
                }
              </div>
            `;
          })
          .join('')
      : `<div class="tw26-empty">${
          !state.hasStartedScan && !state.scanning
            ? 'Tarama henüz başlatılmadı. Üstten dünya tarama tercihini ve temanızı ayarlayıp yeşil <strong>Başlat</strong> düğmesine tıklayın.'
            : `Bu kapsam için harcama kaydı bulunamadı.${
                !state.scanning && state.scanCompleted && state.rows.length === 0 && state.discoveredWorlds.size > 0
                  ? `<div style="margin-top:6px;font-size:11.5px;color:var(--text-secondary)">Taranan sayfalarda görülen dünyalar: ${escapeHtml(Array.from(state.discoveredWorlds.values()).slice(0, 8).join(', '))}</div>`
                  : ''
              }`
        }</div>`;

    const s = stats.salesByResource;
    const resRows = [
      { key: 'wood', name: 'Odun Satışı', data: s.wood },
      { key: 'clay', name: 'Kil Satışı', data: s.clay },
      { key: 'iron', name: 'Demir Satışı', data: s.iron }
    ];
    if (s.unknown.pp > 0) {
      resRows.push({ key: 'unknown', name: 'Genel Borsa Satışı', data: s.unknown });
    }

    return `
      <div class="tw26-overview-grid">
        <div class="tw26-panel">
          <div class="tw26-panel-head">
            <span class="tw26-panel-title">Kategorize Edilmiş Harcamalar</span>
            <span class="tw26-panel-note">Alt kırılım için kategoriye tıklayın</span>
          </div>
          <div class="tw26-cat-list">${catHtml}</div>
        </div>

        <div class="tw26-side-stack">
          <div class="tw26-panel">
            <div class="tw26-panel-head">
              <span class="tw26-panel-title">Harcama Dağılımı</span>
              <span class="tw26-panel-note">${stats.sortedCategories.length} kategori</span>
            </div>
            <div class="tw26-donut-wrap">
              ${buildDonutSvg(stats.sortedCategories, stats.totalSpend)}
              <div class="tw26-legend">
                ${
                  stats.sortedCategories.length
                    ? stats.sortedCategories
                        .slice(0, 6)
                        .map((c) => {
                          const p = stats.totalSpend > 0 ? ((c.pp / stats.totalSpend) * 100).toFixed(1) : '0.0';
                          return `
                            <div class="tw26-legend-row">
                              <div class="tw26-legend-left">
                                <span class="tw26-legend-dot" style="background:${c.color}"></span>
                                <span class="tw26-legend-name">${escapeHtml(c.label)}</span>
                              </div>
                              <span class="tw26-legend-val">%${p}</span>
                            </div>
                          `;
                        })
                        .join('')
                    : '<span style="color:var(--text-muted);font-size:12px">Henüz harcama yok</span>'
                }
              </div>
            </div>
          </div>

          <div class="tw26-panel">
            <div class="tw26-panel-head">
              <span class="tw26-panel-title">Hammadde Satış Gelirleri</span>
              <span class="tw26-panel-note">${fmtNum(stats.salesCount)} satış</span>
            </div>
            <div class="tw26-res-list">
              ${resRows
                .map(
                  (r) => `
                <div class="tw26-res-card">
                  <div class="tw26-res-left">
                    <div class="tw26-res-badge">${renderResImg(r.key)}</div>
                    <div>
                      <div class="tw26-res-title">${escapeHtml(r.name)}</div>
                      <div class="tw26-res-meta">
                        ${fmtNum(r.data.count)} satış${r.data.qty > 0 ? ` • ${fmtNum(r.data.qty)} hammadde` : ''}
                      </div>
                    </div>
                  </div>
                  <div class="tw26-res-pp">+${fmtNum(r.data.pp)} ${renderPPImg(true)}</div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  };

  const renderSalesTab = (stats) => {
    const s = stats.salesByResource;
    const cards = [
      { key: 'wood', name: 'Odun', data: s.wood },
      { key: 'clay', name: 'Kil', data: s.clay },
      { key: 'iron', name: 'Demir', data: s.iron }
    ];

    const salesRows = stats.rows.filter((r) => r.kind === 'sale');

    return `
      <div class="tw26-sales-grid">
        ${cards
          .map((c) => {
            const avgRate = c.data.pp > 0 && c.data.qty > 0 ? Math.round(c.data.qty / c.data.pp) : 0;
            const share = stats.totalSalesPP > 0 ? ((c.data.pp / stats.totalSalesPP) * 100).toFixed(1) : '0.0';
            return `
              <div class="tw26-sale-big-card">
                <div class="tw26-sale-big-head">
                  <div class="tw26-sale-big-name">
                    ${renderResImg(c.key)}
                    <span>${escapeHtml(c.name)} Satışları</span>
                  </div>
                  <span class="tw26-cat-pct">%${share}</span>
                </div>
                <div class="tw26-sale-big-pp">+${fmtNum(c.data.pp)} ${renderPPImg()}</div>
                <div class="tw26-sale-stat-row">
                  <span>İşlem Sayısı</span>
                  <strong>${fmtNum(c.data.count)}</strong>
                </div>
                <div class="tw26-sale-stat-row">
                  <span>Satılan Miktar</span>
                  <strong>${c.data.qty > 0 ? fmtNum(c.data.qty) : '—'}</strong>
                </div>
                <div class="tw26-sale-stat-row">
                  <span>Ortalama Kur</span>
                  <strong>${avgRate > 0 ? `${fmtNum(avgRate)} / 1 PP` : '—'}</strong>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>

      ${
        s.unknown.pp > 0
          ? `
        <div class="tw26-panel" style="padding:12px 15px;display:flex;align-items:center;justify-content:space-between;">
          <div>
            <strong>Hammadde Türü Belirtilmemiş Borsa Satışları</strong>
            <div style="font-size:11.5px;color:var(--text-muted)">${fmtNum(s.unknown.count)} satış işlemi</div>
          </div>
          <div class="tw26-res-pp">+${fmtNum(s.unknown.pp)} ${renderPPImg(true)}</div>
        </div>
      `
          : ''
      }

      <div class="tw26-panel">
        <div class="tw26-panel-head">
          <span class="tw26-panel-title">Son Hammadde Satış İşlemleri</span>
          <span class="tw26-panel-note">Toplam ${fmtNum(salesRows.length)} kayıt</span>
        </div>
        ${
          salesRows.length
            ? `
          <div class="tw26-table-wrap">
            <table class="tw26-table">
              <thead>
                <tr>
                  <th>Tarih</th>
                  <th>Hammadde</th>
                  <th>Kazanılan PP</th>
                  <th>Açıklama</th>
                </tr>
              </thead>
              <tbody>
                ${salesRows
                  .slice(0, 250)
                  .map(
                    (r) => `
                  <tr>
                    <td style="white-space:nowrap;color:var(--text-secondary)">${escapeHtml(r.date)}</td>
                    <td style="white-space:nowrap">
                      <span style="display:inline-flex;align-items:center;gap:6px">
                        ${renderResImg(r.resource)}
                        <span>${r.resource === 'wood' ? 'Odun' : r.resource === 'clay' ? 'Kil' : r.resource === 'iron' ? 'Demir' : 'Borsa'}</span>
                      </span>
                    </td>
                    <td class="tw26-val-pos" style="white-space:nowrap">+${fmtNum(r.change)} ${renderPPImg(true)}</td>
                    <td>${escapeHtml(r.info || r.txType)}</td>
                  </tr>
                `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
          ${
            salesRows.length > 250
              ? `<div style="padding:8px 14px;font-size:11px;color:var(--text-muted);border-top:1px solid var(--border)">Performans için ilk 250 satış gösteriliyor (Toplam: ${fmtNum(salesRows.length)}). Tüm kayıtlar için CSV indirebilirsiniz.</div>`
              : ''
          }
        `
            : `<div class="tw26-empty">Bu dünyada hammadde satış kaydı bulunamadı.</div>`
        }
      </div>
    `;
  };

  const renderHistoryTab = (stats) => {
    const q = state.historySearch.trim().toLowerCase();
    const list = stats.rows.filter((r) => {
      if (state.historyFilter !== 'all' && r.kind !== state.historyFilter) return false;
      if (q) {
        const hay = `${r.date} ${r.txType} ${r.info} ${CATEGORIES[r.categoryId]?.label || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return `
      <div class="tw26-panel">
        <div class="tw26-history-controls">
          <div class="tw26-search-box">
            <span class="tw26-svg">${SVG.search}</span>
            <input type="text" class="tw26-input" id="tw26-history-search" placeholder="İşlem, kategori veya tarih ara..." value="${escapeHtml(state.historySearch)}">
          </div>
          <div class="tw26-filter-pills">
            <button type="button" class="tw26-pill${state.historyFilter === 'all' ? ' active' : ''}" data-hfilter="all">Tümü (${fmtNum(stats.rows.length)})</button>
            <button type="button" class="tw26-pill${state.historyFilter === 'spend' ? ' active' : ''}" data-hfilter="spend">Harcamalar (${fmtNum(stats.spendCount)})</button>
            <button type="button" class="tw26-pill${state.historyFilter === 'sale' ? ' active' : ''}" data-hfilter="sale">Hammadde Satışları (${fmtNum(stats.salesCount)})</button>
            <button type="button" class="tw26-pill${state.historyFilter === 'other_in' ? ' active' : ''}" data-hfilter="other_in">Diğer Gelirler (${fmtNum(stats.otherIncomeCount)})</button>
          </div>
        </div>

        ${
          list.length
            ? `
          <div class="tw26-table-wrap">
            <table class="tw26-table">
              <thead>
                <tr>
                  <th>Tarih</th>
                  <th>Kategori</th>
                  <th>İşlem</th>
                  <th>Değişim</th>
                  <th>Açıklama</th>
                </tr>
              </thead>
              <tbody>
                ${list
                  .slice(0, 250)
                  .map((r) => {
                    const catLabel =
                      r.kind === 'sale'
                        ? 'Hammadde Satışı'
                        : r.kind === 'other_in'
                        ? 'Diğer Gelir / İade'
                        : CATEGORIES[r.categoryId]?.label || 'Diğer';
                    return `
                      <tr>
                        <td style="white-space:nowrap;color:var(--text-secondary)">${escapeHtml(r.date)}</td>
                        <td><span class="tw26-tag${r.kind === 'sale' ? ' sale' : ''}">${escapeHtml(catLabel)}</span></td>
                        <td style="white-space:nowrap;color:var(--text-secondary)">${escapeHtml(r.txType)}</td>
                        <td class="${r.change < 0 ? 'tw26-val-neg' : 'tw26-val-pos'}" style="white-space:nowrap">
                          ${r.change > 0 ? '+' : ''}${fmtNum(r.change)} ${renderPPImg(true)}
                        </td>
                        <td>${escapeHtml(r.info || '—')}</td>
                      </tr>
                    `;
                  })
                  .join('')}
              </tbody>
            </table>
          </div>
          ${
            list.length > 250
              ? `<div style="padding:8px 14px;font-size:11px;color:var(--text-muted);border-top:1px solid var(--border)">Performans için ilk 250 kayıt gösteriliyor (Toplam: ${fmtNum(list.length)}). Tüm kayıtlar için CSV indirebilirsiniz.</div>`
              : ''
          }
        `
            : `<div class="tw26-empty">Filtreye uyan işlem bulunamadı.</div>`
        }
      </div>
    `;
  };

  const renderBody = () => {
    const stats = computeStats();
    const netPositive = stats.netWorldPP >= 0;
    const exPositive = stats.exchangeNetPP >= 0;

    // Arama kutusu odak ve imleç konumunu koru
    const activeEl = shadow.activeElement;
    const wasSearchFocused = activeEl && activeEl.id === 'tw26-history-search';
    const selStart = wasSearchFocused ? activeEl.selectionStart : null;

    bodyEl.innerHTML = `
      ${
        state.errorText
          ? `<div class="tw26-alert"><span class="tw26-svg">${SVG.alert}</span><span>${escapeHtml(state.errorText)}</span></div>`
          : ''
      }

      <div class="tw26-kpi-grid">
        <div class="tw26-kpi-card">
          <div class="tw26-kpi-head">
            <span>Toplam Dünya Harcaması</span>
            <span class="tw26-kpi-icon red"><span class="tw26-svg">${SVG.trendDown}</span></span>
          </div>
          <div class="tw26-kpi-value red">-${fmtNum(stats.totalSpend)} ${renderPPImg()}</div>
          <div class="tw26-kpi-sub">${fmtNum(stats.spendCount)} harcama • ${stats.sortedCategories.length} kategori</div>
        </div>

        <div class="tw26-kpi-card">
          <div class="tw26-kpi-head">
            <span>Hammadde Satış Geliri</span>
            <span class="tw26-kpi-icon green"><span class="tw26-svg">${SVG.trendUp}</span></span>
          </div>
          <div class="tw26-kpi-value green">+${fmtNum(stats.totalSalesPP)} ${renderPPImg()}</div>
          <div class="tw26-kpi-sub">
            ${fmtNum(stats.salesCount)} satış •
            ${renderResImg('wood')} ${renderResImg('clay')} ${renderResImg('iron')}
          </div>
        </div>

        <div class="tw26-kpi-card">
          <div class="tw26-kpi-head">
            <span>Net Dünya Dengesi</span>
            <span class="tw26-kpi-icon ${netPositive ? 'green' : 'gold'}"><span class="tw26-svg">${SVG.scale}</span></span>
          </div>
          <div class="tw26-kpi-value ${netPositive ? 'green' : 'red'}">
            ${stats.netWorldPP > 0 ? '+' : ''}${fmtNum(stats.netWorldPP)} ${renderPPImg()}
          </div>
          <div class="tw26-kpi-sub">
            Satış − Harcama${stats.otherIncomePP > 0 ? ` (+${fmtNum(stats.otherIncomePP)} diğer gelir)` : ''}
          </div>
        </div>

        <div class="tw26-kpi-card">
          <div class="tw26-kpi-head">
            <span>Borsa Net (Satış − Alım)</span>
            <span class="tw26-kpi-icon gold"><span class="tw26-svg">${SVG.exchange}</span></span>
          </div>
          <div class="tw26-kpi-value ${exPositive ? 'green' : 'red'}">
            ${stats.exchangeNetPP > 0 ? '+' : ''}${fmtNum(stats.exchangeNetPP)} ${renderPPImg()}
          </div>
          <div class="tw26-kpi-sub">Alım: -${fmtNum(stats.exchangeBuyPP)} PP • Satış: +${fmtNum(stats.totalSalesPP)} PP</div>
        </div>
      </div>

      <div class="tw26-tabs">
        <button type="button" class="tw26-tab${state.activeTab === 'overview' ? ' active' : ''}" data-tab="overview">
          Genel Bakış & Kategoriler
        </button>
        <button type="button" class="tw26-tab${state.activeTab === 'sales' ? ' active' : ''}" data-tab="sales">
          Hammadde Satışları <span class="tw26-tab-badge">${fmtNum(stats.salesCount)}</span>
        </button>
        <button type="button" class="tw26-tab${state.activeTab === 'history' ? ' active' : ''}" data-tab="history">
          İşlem Geçmişi <span class="tw26-tab-badge">${fmtNum(stats.rows.length)}</span>
        </button>
      </div>

      ${
        state.activeTab === 'overview'
          ? renderOverviewTab(stats)
          : state.activeTab === 'sales'
          ? renderSalesTab(stats)
          : renderHistoryTab(stats)
      }
    `;

    attachImgFallbacks(bodyEl);
    footerLeftEl.textContent =
      !state.hasStartedScan && !state.scanning
        ? 'Hazır — Ayarlarınızı seçip yeşil Başlat düğmesine basarak taramayı başlatabilirsiniz.'
        : `${getActiveScopeLabel()} kapsamında ${fmtNum(stats.rows.length)} işlem bulundu (${fmtNum(state.currentPage)} sayfa kontrol edildi)`;

    if (wasSearchFocused) {
      const input = shadow.getElementById('tw26-history-search');
      if (input) {
        input.focus();
        if (selStart !== null) input.setSelectionRange(selStart, selStart);
      }
    }
  };

  // =========================================================================
  // 8. DIŞA AKTARMA (CSV & PANOYA ÖZET)
  // =========================================================================
  const exportCsv = () => {
    const stats = computeStats();
    const header = ['Tarih', 'Dunya', 'Tur', 'Kategori', 'Islem', 'Degisim_PP', 'Yeni_Bakiye', 'Aciklama'];
    const csvEscape = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;

    const lines = [header.join(';')];
    stats.rows.forEach((r) => {
      const cat =
        r.kind === 'sale'
          ? 'Hammadde Satisi'
          : r.kind === 'other_in'
          ? 'Diger Gelir'
          : CATEGORIES[r.categoryId]?.label || 'Diger';
      lines.push(
        [r.date, r.world, r.kind, cat, r.txType, r.change, r.balance, r.info].map(csvEscape).join(';')
      );
    });

    const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const fileTag =
      state.scanScope === 'current' || state.selectedWorld === '__current__'
        ? CURRENT_WORLD || 'dunya'
        : state.selectedWorld === '__all__'
        ? 'tum-gecmis'
        : state.selectedWorld.replace(/[^a-z0-9_-]/gi, '_');
    a.download = `tribalwars-pp-analiz-${fileTag}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const copySummary = async () => {
    const stats = computeStats();
    const worldLabel = getActiveScopeLabel().toUpperCase();
    const lines = [
      `Premium Takibi (${worldLabel})`,
      `Oyuncu: ${PLAYER_NAME}`,
      `----------------------------------------`,
      `Toplam Harcama: -${fmtNum(stats.totalSpend)} PP (${fmtNum(stats.spendCount)} işlem)`,
      `Hammadde Satış Geliri: +${fmtNum(stats.totalSalesPP)} PP (${fmtNum(stats.salesCount)} satış)`,
      `  - Odun: +${fmtNum(stats.salesByResource.wood.pp)} PP`,
      `  - Kil: +${fmtNum(stats.salesByResource.clay.pp)} PP`,
      `  - Demir: +${fmtNum(stats.salesByResource.iron.pp)} PP`,
      `Net Dünya Dengesi: ${stats.netWorldPP > 0 ? '+' : ''}${fmtNum(stats.netWorldPP)} PP`,
      `----------------------------------------`,
      `Kategorize Harcamalar:`
    ];
    stats.sortedCategories.forEach((c) => {
      const pct = stats.totalSpend > 0 ? ((c.pp / stats.totalSpend) * 100).toFixed(1) : '0.0';
      lines.push(`  - ${c.label}: -${fmtNum(c.pp)} PP (%${pct}, ${fmtNum(c.count)} işlem)`);
    });
    lines.push(`----------------------------------------`);
    lines.push(`Yapımcı: HelmeS`);

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      state.copied = true;
      renderToolbar();
      setTimeout(() => {
        state.copied = false;
        renderToolbar();
      }, 1800);
    } catch {
      console.log(lines.join('\n'));
    }
  };

  // =========================================================================
  // 9. TARAMA DÖNGÜSÜ (AKTİF DÜNYA VEYA TÜM GEÇMİŞ)
  // =========================================================================
  const startScan = async () => {
    if (state.abortController) {
      state.abortController.abort();
    }
    state.abortController = new AbortController();
    const { signal } = state.abortController;

    const scanToken = ++state.scanToken;
    const worldUpper = (CURRENT_WORLD || 'DÜNYA').toUpperCase();
    const isCurrentOnly = state.scanScope === 'current';

    state.scanning = true;
    state.hasStartedScan = true;
    state.rows = [];
    state.discoveredWorlds.clear();
    state.scannedTotalRows = 0;
    state.currentPage = 0;
    state.accountTotalPages = 1;
    state.worldDisplayName = '';
    state.worldStartMs = null;
    state.worldStartLabel = '';
    state.cutoffMs = null;
    state.newestTs = null;
    state.oldestTs = null;
    state.oldestDate = '';
    state.stoppedByWorldCutoff = false;
    state.scanCompleted = false;
    state.fullScanCompleted = false;
    state.errorText = '';
    state.statusText = isCurrentOnly
      ? `${worldUpper} dünya bilgisi ve açılış tarihi alınıyor...`
      : 'Tüm hesap geçmişi taranmaya hazırlanıyor...';

    renderHeaderMeta();
    renderToolbar();
    renderBody();

    if (isCurrentOnly && !CURRENT_WORLD) {
      state.scanning = false;
      state.errorText = 'Aktif dünya kimliği (game_data.world) bulunamadı.';
      state.statusText = 'Dünya bilgisi okunamadı';
      renderToolbar();
      renderBody();
      return;
    }

    const parser = new DOMParser();

    try {
      const worldInfo = await fetchWorldInfo(signal);
      if (signal.aborted) return;

      if (worldInfo.displayName) {
        state.worldDisplayName = worldInfo.displayName;
      }
      if (isCurrentOnly && worldInfo.startMs !== null) {
        state.worldStartMs = worldInfo.startMs;
        state.worldStartLabel = worldInfo.startLabel;
        state.cutoffMs = Math.min(worldInfo.startMs, Date.now()) - PRE_REG_BUFFER_MS;
      }
      renderHeaderMeta();

      let maxPageIndex = 0;

      for (let page = 0; page <= maxPageIndex; page++) {
        if (signal.aborted) break;

        if (isCurrentOnly) {
          state.statusText = state.worldStartLabel
            ? `${state.worldDisplayName || worldUpper} geçmişi taranıyor — Sayfa ${page + 1} (Açılış: ${state.worldStartLabel})`
            : `${state.worldDisplayName || worldUpper} geçmişi taranıyor — Sayfa ${page + 1} / ${maxPageIndex + 1}`;
        } else {
          state.statusText = `Tüm hesap geçmişi taranıyor — Sayfa ${page + 1} / ${maxPageIndex + 1}`;
        }
        renderToolbar();

        const res = await fetch(buildLogUrl(page), {
          credentials: 'same-origin',
          signal
        });

        if (!res.ok) {
          throw new Error(`Sunucu yanıt hatası (HTTP ${res.status})`);
        }

        const html = await res.text();
        const doc = parser.parseFromString(html, 'text/html');

        const detectedMax = extractMaxPage(doc);
        if (detectedMax > maxPageIndex) {
          maxPageIndex = detectedMax;
        }
        state.accountTotalPages = maxPageIndex + 1;
        state.currentPage = page + 1;

        const pageRows = parseLogDocument(doc);
        if (pageRows.length === 0 && page > 0) {
          break;
        }

        let pageOldestTs = null;
        for (const row of pageRows) {
          state.scannedTotalRows++;
          if (row.worldKey && row.worldKey !== '-' && row.worldKey !== '—') {
            state.discoveredWorlds.set(row.worldKey, row.world);
          }

          if (row.ts !== null) {
            if (state.newestTs === null) state.newestTs = row.ts;
            if (pageOldestTs === null || row.ts < pageOldestTs) pageOldestTs = row.ts;
            if (state.oldestTs === null || row.ts < state.oldestTs) state.oldestTs = row.ts;
          }

          if (isCurrentOnly) {
            if (row.isCurrentWorld && (state.cutoffMs === null || row.ts === null || row.ts >= state.cutoffMs)) {
              state.rows.push(row);
            }
          } else {
            state.rows.push(row);
          }
        }

        if (pageRows.length > 0) {
          state.oldestDate = pageRows[pageRows.length - 1].date;
        }

        const reachedCutoff = isCurrentOnly && state.cutoffMs !== null && pageOldestTs !== null && pageOldestTs < state.cutoffMs;

        // İlk sayfada, her 2 sayfada bir veya sınır/son sayfada arayüzü güncelle
        if (page === 0 || page % 2 === 0 || page === maxPageIndex || reachedCutoff) {
          renderToolbar();
          renderBody();
        }

        if (reachedCutoff) {
          state.stoppedByWorldCutoff = true;
          break;
        }

        if (page < maxPageIndex) {
          await sleep(FETCH_DELAY_MS, signal);
        }
      }

      if (!signal.aborted && scanToken === state.scanToken) {
        state.scanning = false;
        state.scanCompleted = true;
        state.fullScanCompleted = !isCurrentOnly;
        if (isCurrentOnly) {
          const scopeName = state.worldDisplayName || worldUpper;
          state.statusText = state.stoppedByWorldCutoff
            ? `Tarama tamamlandı — ${scopeName} dönemine ait ${state.currentPage} sayfa tarandı (${fmtNum(state.rows.length)} işlem)`
            : `Tarama tamamlandı — ${state.currentPage} sayfa tarandı (${fmtNum(state.rows.length)} ${scopeName} işlemi)`;
        } else {
          state.statusText = `Tarama tamamlandı — ${state.currentPage} sayfa, ${fmtNum(state.rows.length)} toplam kayıt tarandı`;
        }
      }
    } catch (err) {
      if (scanToken !== state.scanToken) return;
      if (err.name === 'AbortError') {
        state.scanning = false;
        state.statusText = `Tarama kullanıcı tarafından durduruldu (${state.currentPage} sayfa kontrol edildi)`;
      } else if (err.message === 'BOT_CHECK') {
        state.scanning = false;
        state.errorText = 'Oyun bot koruması (Captcha) algılandı. Korumayı geçtikten sonra Yeniden Tara butonuna basın.';
        state.statusText = 'Bot koruması nedeniyle duraklatıldı';
      } else {
        state.scanning = false;
        state.errorText = `Tarama sırasında hata oluştu: ${err.message}`;
        state.statusText = 'Tarama hata ile durdu';
      }
    }

    if (scanToken !== state.scanToken) return;
    renderHeaderMeta();
    renderToolbar();
    renderBody();
  };

  // =========================================================================
  // 10. QUEST MENÜSÜ AÇ/KAPAT BUTONU & OLAY DİNLEYİCİLERİ (ESC + X BUTONU)
  // =========================================================================
  const findQuestContainer = () => {
    const candidates = [
      document.querySelector('#questlog_new'),
      document.querySelector('#questlog'),
      document.querySelector('.questlog'),
      document.querySelector('.quest')?.parentElement
    ].filter(Boolean);

    const isVisible = (el) => {
      if (typeof window.getComputedStyle !== 'function') return true;
      const cs = window.getComputedStyle(el);
      return !cs || (cs.display !== 'none' && cs.visibility !== 'hidden');
    };

    return (
      candidates.find((el) => isVisible(el) && el.querySelector('.quest')) ||
      candidates.find((el) => isVisible(el)) ||
      null
    );
  };

  let questBtnEl = null;

  const updateQuestBtnState = () => {
    if (!questBtnEl) return;
    questBtnEl.setAttribute('aria-pressed', state.isOpen ? 'true' : 'false');
    questBtnEl.style.outline = state.isOpen ? '2px solid #d4a24c' : 'none';
    questBtnEl.style.outlineOffset = state.isOpen ? '1px' : '0';
  };

  const mountQuestButton = () => {
    const oldBtn = document.getElementById('tw26-pp-quest-btn');
    if (oldBtn) oldBtn.remove();

    const container = findQuestContainer();
    const sampleQuest = container ? container.querySelector('.quest') : null;
    const sampleStyle =
      sampleQuest && typeof window.getComputedStyle === 'function' ? window.getComputedStyle(sampleQuest) : null;

    const btn = document.createElement('div');
    btn.id = 'tw26-pp-quest-btn';
    btn.setAttribute('role', 'button');
    btn.setAttribute('tabindex', '0');
    btn.setAttribute('title', 'Premium Takibi (Aç / Kapat)');
    btn.setAttribute('aria-label', 'Premium Takibi (Aç / Kapat)');

    const width = sampleStyle?.width && sampleStyle.width !== 'auto' && parseFloat(sampleStyle.width) > 10 ? sampleStyle.width : '36px';
    const height = sampleStyle?.height && sampleStyle.height !== 'auto' && parseFloat(sampleStyle.height) > 10 ? sampleStyle.height : '36px';
    const boxSize = Math.min(parseFloat(width) || 36, parseFloat(height) || 36);
    const iconSize = Math.max(13, Math.min(16, Math.round(boxSize * 0.45)));
    const radius = sampleStyle?.borderRadius || '5px';
    const bg =
      sampleStyle?.backgroundColor && sampleStyle.backgroundColor !== 'rgba(0, 0, 0, 0)' && sampleStyle.backgroundColor !== 'transparent'
        ? sampleStyle.backgroundColor
        : '#ebd7a7';
    const border = sampleStyle?.border && !sampleStyle.border.startsWith('0px') ? sampleStyle.border : '2px solid #7d510f';
    const shadowVal = sampleStyle?.boxShadow && sampleStyle.boxShadow !== 'none' ? sampleStyle.boxShadow : '0 2px 6px rgba(0, 0, 0, 0.35)';
    const marginBottom = sampleStyle?.marginBottom && parseFloat(sampleStyle.marginBottom) > 0 ? sampleStyle.marginBottom : '6px';

    if (container) {
      btn.style.cssText = `width:${width};height:${height};border-radius:${radius};background:${bg};border:${border};box-shadow:${shadowVal};margin:4px auto ${marginBottom} auto;padding:2px;display:flex;align-items:center;justify-content:center;cursor:pointer;position:relative;pointer-events:auto;box-sizing:border-box;user-select:none;`;
    } else {
      btn.style.cssText = `position:fixed;left:10px;top:140px;z-index:99990;width:${width};height:${height};border-radius:${radius};background:${bg};border:${border};box-shadow:${shadowVal};padding:2px;display:flex;align-items:center;justify-content:center;cursor:pointer;pointer-events:auto;box-sizing:border-box;user-select:none;`;
    }

    const img = document.createElement('img');
    img.src = GAME_ICONS.pp;
    img.alt = 'PP';
    img.style.cssText = `width:${iconSize}px;height:${iconSize}px;max-width:100%;max-height:100%;object-fit:contain;pointer-events:none;display:block;`;
    img.addEventListener(
      'error',
      () => {
        const span = document.createElement('span');
        span.innerHTML = SVG.crown;
        span.style.cssText = `width:${iconSize}px;height:${iconSize}px;color:#7d510f;display:inline-flex;pointer-events:none;`;
        img.replaceWith(span);
      },
      { once: true }
    );
    btn.appendChild(img);

    const handleToggle = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (state.isOpen) {
        closeModal();
      } else {
        openModal();
      }
    };

    btn.addEventListener('click', handleToggle);
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        handleToggle(e);
      }
    });

    (container || document.body).appendChild(btn);
    questBtnEl = btn;
    updateQuestBtnState();
  };

  const closeModal = () => {
    if (state.abortController) {
      state.abortController.abort();
      state.abortController = null;
    }
    state.isOpen = false;
    host.style.display = 'none';
    updateQuestBtnState();
  };

  const openModal = () => {
    if (!document.body.contains(host)) {
      document.body.appendChild(host);
    }
    state.isOpen = true;
    host.style.display = 'block';
    updateQuestBtnState();
    renderHeaderMeta();
    renderToolbar();
    renderBody();
  };

  const destroyAll = () => {
    if (state.abortController) {
      state.abortController.abort();
      state.abortController = null;
    }
    window.removeEventListener('keydown', onKeyDown, true);
    host.remove();
    if (questBtnEl) {
      questBtnEl.remove();
      questBtnEl = null;
    }
    delete window.__tw26PPAnalyzerCleanup;
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape' && state.isOpen) {
      e.preventDefault();
      e.stopPropagation();
      closeModal();
    }
  };

  window.addEventListener('keydown', onKeyDown, true);
  window.__tw26PPAnalyzerCleanup = destroyAll;

  closeBtnEl.addEventListener('click', closeModal);

  themeBtnEl.addEventListener('click', () => {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    saveTheme(state.theme);
    rootEl.setAttribute('data-theme', state.theme);
    themeBtnEl.title = state.theme === 'dark' ? 'Açık Temaya Geç' : 'Koyu Temaya Geç';
    themeBtnEl.innerHTML = `<span class="tw26-svg">${state.theme === 'dark' ? SVG.sun : SVG.moon}</span>`;
  });

  scopeSwitchEl.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-scope]');
    if (!btn) return;
    const nextScope = btn.getAttribute('data-scope');
    if (!nextScope || nextScope === state.scanScope) return;

    state.scanScope = nextScope;
    saveScanScope(nextScope);
    state.selectedWorld = nextScope === 'all' ? '__all__' : '__current__';

    if (state.scanning && state.abortController) {
      state.scanToken++;
      state.abortController.abort();
      state.abortController = null;
      state.scanning = false;
    }

    // Tüm geçmiş taraması zaten eksiksiz tamamlandıysa yeniden taramadan anında süz
    if (state.fullScanCompleted && state.rows.length > 0) {
      state.statusText = `${getActiveScopeLabel()} görünümü filtrelendi (${fmtNum(computeStats().rows.length)} işlem)`;
      renderHeaderMeta();
      renderToolbar();
      renderBody();
      return;
    }

    // Otomatik başlatma yok: kapsam değiştiyse hazır duruma getir
    state.scanToken++;
    state.hasStartedScan = false;
    state.rows = [];
    state.discoveredWorlds.clear();
    state.scannedTotalRows = 0;
    state.currentPage = 0;
    state.oldestDate = '';
    state.newestTs = null;
    state.oldestTs = null;
    state.stoppedByWorldCutoff = false;
    state.scanCompleted = false;
    state.fullScanCompleted = false;
    state.errorText = '';
    state.statusText = 'Tarama tercihi güncellendi — Başlatmak için yeşil Başlat butonuna basın';

    renderHeaderMeta();
    renderToolbar();
    renderBody();
  });

  toolbarEl.addEventListener('change', (e) => {
    if (e.target && e.target.id === 'tw26-world-select') {
      state.selectedWorld = e.target.value;
      renderHeaderMeta();
      renderBody();
    }
  });

  toolbarEl.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn || btn.disabled) return;
    const action = btn.getAttribute('data-action');
    if (action === 'stop' && state.abortController) {
      state.abortController.abort();
    } else if (action === 'start' || action === 'rescan') {
      startScan();
    } else if (action === 'csv') {
      exportCsv();
    } else if (action === 'copy') {
      copySummary();
    }
  });

  bodyEl.addEventListener('click', (e) => {
    const tabBtn = e.target.closest('button[data-tab]');
    if (tabBtn) {
      state.activeTab = tabBtn.getAttribute('data-tab');
      renderBody();
      return;
    }

    const catBtn = e.target.closest('button[data-toggle-cat]');
    if (catBtn) {
      const id = catBtn.getAttribute('data-toggle-cat');
      if (state.expandedCategories.has(id)) {
        state.expandedCategories.delete(id);
      } else {
        state.expandedCategories.add(id);
      }
      renderBody();
      return;
    }

    const filterBtn = e.target.closest('button[data-hfilter]');
    if (filterBtn) {
      state.historyFilter = filterBtn.getAttribute('data-hfilter');
      renderBody();
    }
  });

  bodyEl.addEventListener('input', (e) => {
    if (e.target && e.target.id === 'tw26-history-search') {
      state.historySearch = e.target.value;
      renderBody();
    }
  });

  attachImgFallbacks(shadow);
  mountQuestButton();
  renderHeaderMeta();
  renderToolbar();
  renderBody();
})();
