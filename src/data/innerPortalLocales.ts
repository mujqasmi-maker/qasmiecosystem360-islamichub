import { UiLang } from './ecosystemLanguages';
import { PortalTarget } from '../components/home/EcosystemHomeView';

export type InnerLangBucket = 'en' | 'ur' | 'ar' | 'bn' | 'hi' | 'tr' | 'id';

export function resolveInnerLangBucket(lang: UiLang): InnerLangBucket {
  if (lang === 'ur' || lang === 'pa' || lang === 'ps' || lang === 'fa' || lang === 'sd') {
    return 'ur';
  }
  if (lang === 'ar') return 'ar';
  if (lang === 'bn') return 'bn';
  if (lang === 'hi') return 'hi';
  if (lang === 'tr') return 'tr';
  if (lang === 'id' || lang === 'ms') return 'id';
  return 'en';
}

export interface InnerPortalLocale {
  prayers: {
    fajr: string;
    sunrise: string;
    ishraq: string;
    dhuhr: string;
    asr: string;
    maghrib: string;
    isha: string;
    jummah: string;
    zawalForbidden: string;
    sunsetForbidden: string;
    offlineAstroNote: string;
    asrHanafi: string;
    asrMajority: string;
    useGps: string;
    currentGps: string;
    fastingClockTitle: string;
    salahClockTitle: string;
    suhoorEnd: string;
    iftarTime: string;
    ishaTaraweeh: string;
    tahajjudNight: string;
  };
  homeExtra: {
    dailyWisdom: string;
    refresh: string;
    editorialLabel: string;
    filterAll: string;
    filterArticles: string;
    filterBooks: string;
    filterNotices: string;
    addNotice: string;
    readNotice: string;
    openTreatise: string;
    publishNotice: string;
    close: string;
    openPortal: string;
    play: string;
    pause: string;
    stop: string;
    load: string;
    startRec: string;
    stopRec: string;
    recEmpty: string;
    qarisBadge: string;
    mediaHint: string;
    suiteLabel: string;
  };
  portalCards: Record<
    Exclude<PortalTarget, 'home'>,
    { kicker: string; title: string; desc: string }
  >;
  roadmapCards: Record<
    'masajid' | 'madaris' | 'education' | 'security',
    { title: string; desc: string }
  >;
  floatingPlayer: {
    title: string;
    subtitle: string;
    expandAria: string;
    minimize: string;
    surahLabel: string;
    reciterLabel: string;
    prevSurah: string;
    nextSurah: string;
    play: string;
    pause: string;
    stop: string;
    playingNow: string;
    pausedNow: string;
    openAudioHub: string;
  };
  fontStudio: {
    buttonShort: string;
    title: string;
    subtitle: string;
    arabicLabel: string;
    urduLabel: string;
    resetDefault: string;
    done: string;
    quranTip: string;
  };
  fourImams: {
    badge: string;
    allImams: string;
    primaryEvidence: string;
    rulingLabel: string;
    referenceLabel: string;
    practicalSummary: string;
  };
  fiqhInner: {
    salahTaharahH2: string;
    salahWuduBoxTitle: string;
    salahWuduBoxSub: string;
    wuduFard: string;
    wuduSunnah: string;
    wuduNawaqidh: string;
    salahGhuslH2: string;
    salahArkanH2: string;
    salahImamsH2: string;
    salahMistakesH2: string;
    mistakePrefix: string;
    correctionPrefix: string;
    salahDuasH2: string;
    salahNoMatch: string;
    copyBtn: string;
    copiedBtn: string;
    fastingTypesH2: string;
    fastingBreakersH3: string;
    fastingNonBreakersH3: string;
    fastingMedicalH2: string;
    fastingRukhsatH2: string;
    fastingImamsH2: string;
    fastingDuasH2: string;
    hajjTypesIhramH2: string;
    hajjManasikH2: string;
    hajjUmrahH2: string;
    hajjImamsH2: string;
    hajjDuasH2: string;
  };
  darsInner: {
    syllabusSourceTitle: string;
    syllabusSourceBody: string;
    yearPrefix: string;
    searchPlaceholder: string;
    noBookMatch: string;
    completedBtn: string;
    markCompleteBtn: string;
    keyShuruhTitle: string;
    openInShuruhBtn: string;
    onlineArabicLibBtn: string;
    takmilHeading: string;
    levelPrefix: string;
    durationPrefix: string;
    sciencesHeading: string;
    keyMatnsLabel: string;
    benefitLabel: string;
  };
  calcInner: {
    cautionTitle: string;
    cautionBody: string;
    zakatTabBtn: string;
    ushrTabBtn: string;
    madhhabSelectLabel: string;
    resetAllBtn: string;
  };
  quranInner: {
    juzHeading: string;
    juzSub: string;
    juzPrefix: string;
    pagesPrefix: string;
    startsAt: string;
    openInMushaf: string;
    statusNone: string;
    statusReading: string;
    statusMemorizing: string;
    statusMemorized: string;
    bookmarkNoteEmpty: string;
    searchTitle: string;
    searchPlaceholder: string;
    openPage: string;
    noMatches: string;
    mushafMode: string;
    studyMode: string;
    scriptIndoPak: string;
    scriptMadani: string;
    hifzNormal: string;
    hifzBlur: string;
    hifzFirstWord: string;
    reciteBtn: string;
    tafsirBtn: string;
    prevPage: string;
    nextPage: string;
    pageWord: string;
    repeatWord: string;
    speedWord: string;
    openMushafPage: string;
    saveTxt: string;
    printPdf: string;
    transUrdu: string;
    transBangla: string;
    transEnglish: string;
    transHindi: string;
    transTurkish: string;
    transIndonesian: string;
    inlineTafsirBtn: string;
    hifzStatusLabel: string;
    openFullWindow: string;
    tafsirModalTitle: string;
    tafsirAllLabel: string;
    tafsirUnavailable: string;
    tafsirModalUnavailable: string;
    loadMoreAyahs: string;
    remainingAyahs: string;
    fullscreenEnter: string;
    fullscreenExit: string;
    bookmarkPageBtn: string;
    bookmarkedPageBtn: string;
    saveFullQuranBtn: string;
    hifzBannerTip: string;
    hideAllAyahsBtn: string;
    sajdaLabel: string;
    versesWord: string;
    meccanLabel: string;
    medinanLabel: string;
    offlineReadyLabel: string;
    networkCachedLabel: string;
    introThemesLabel: string;
    virtueLabel: string;
    mushafTrHeading: string;
    tafsirClassicalNote: string;
    tajweedLibTitle: string;
    tajweedLibSub: string;
    adabLibTitle: string;
    adabLibSub: string;
    loadingSurah: string;
    loadingPage: string;
  };
  hadithInner: {
    byChapter: string;
    byNumber: string;
    goBtn: string;
    arabicBtn: string;
    urduBtn: string;
    banglaBtn: string;
    englishBtn: string;
    gradesBtn: string;
    saveBookOffline: string;
    loading: string;
    emptyChapter: string;
    copyBtn: string;
    copiedBtn: string;
    loadMore: string;
    remaining: string;
    searchHeading: string;
    searchPlaceholder: string;
    allBooks: string;
    openInReader: string;
    savedHadiths: string;
    noBookmarks: string;
  };
}

const EN_INNER: InnerPortalLocale = {
  prayers: {
    fajr: 'Fajr',
    sunrise: 'Sunrise',
    ishraq: 'Ishraq',
    dhuhr: 'Dhuhr',
    asr: 'Asr',
    maghrib: 'Maghrib',
    isha: 'Isha',
    jummah: 'Jummah',
    zawalForbidden: 'Zawal (Forbidden)',
    sunsetForbidden: 'Sunset (Forbidden)',
    offlineAstroNote: '100% offline astronomical calculation (Adhan.js)',
    asrHanafi: 'Asr: Hanafi (2x shadow)',
    asrMajority: 'Asr: Majority (1x shadow)',
    useGps: 'My Location (GPS)',
    currentGps: 'Current GPS Location',
    fastingClockTitle: 'Suhoor, Iftar & Prayer Timings (Astronomical)',
    salahClockTitle: 'Official Prayer & Forbidden Timings',
    suhoorEnd: 'Suhoor Ends (Fajr)',
    iftarTime: 'Iftar (Maghrib)',
    ishaTaraweeh: 'Isha & Taraweeh',
    tahajjudNight: 'Last Third (Tahajjud)',
  },
  homeExtra: {
    dailyWisdom: 'Daily Wisdom',
    refresh: 'Refresh',
    editorialLabel: 'Scholarly Bulletin & Notices',
    filterAll: 'All',
    filterArticles: 'Articles',
    filterBooks: 'Books',
    filterNotices: 'Notices',
    addNotice: 'Add Notice',
    readNotice: 'Read Notice',
    openTreatise: 'Open Treatise & Library →',
    publishNotice: 'Publish on Homepage',
    close: 'Close',
    openPortal: 'Open',
    play: 'Play',
    pause: 'Pause',
    stop: 'Stop',
    load: 'Load',
    startRec: 'Start Recording',
    stopRec: 'Stop Recording',
    recEmpty: 'No recordings yet — record Hifz or Tajweed practice privately.',
    qarisBadge: '16 Qaris · Full Quran & Media',
    mediaHint: 'Paste any YouTube, MP4/WebM video, or MP3 audio link to watch & listen directly',
    suiteLabel: 'Qasmi Ecosystem 360 Suite',
  },
  portalCards: {
    quran: {
      kicker: 'Quran · Tajweed · Adab',
      title: 'Quran, Tafseer & Tajweed Portal',
      desc: '604-page Mushaf, Hifz self-test, 13 Tafsirs (Urdu/Bangla/Arabic), plus Tajweed & Quran Adab treatises.',
    },
    hadith: {
      kicker: 'Hadith · Tabaqat · Usul',
      title: 'Hadith Sciences & Tabaqat Portal',
      desc: '11 collections including Sahih Sittah & Riyad al-Salihin, Ihya/Hujjatullah, Usul al-Hadith & 12 Tabaqat of Ruwat.',
    },
    salah: {
      kicker: '4 Imams Fiqh',
      title: 'Salah & Purification Portal',
      desc: 'Wudu, Ghusl, Tayammum, prayer rulings, Sunnah acts, and Sajdah Sahw per the 4 Imams.',
    },
    fasting: {
      kicker: '4 Imams Fiqh',
      title: 'Fasting & Itikaf Portal',
      desc: 'Qada, Kaffarah, Fidya, Suhoor/Iftar rulings, Taraweeh, and complete Itikaf guide.',
    },
    hajj: {
      kicker: 'Manasik',
      title: 'Hajj & Umrah Portal',
      desc: 'Ihram, Tawaf, Sa’i, Wuquf-e-Arafat, Rami, Ziyarah of Madinah, and Jinayat rulings.',
    },
    dars: {
      kicker: 'Academic · Befaq / Deoband',
      title: 'Dars-e-Nizami Portal',
      desc: '8-year syllabus (Ula to Dawrah), 17 Takhassusat, and integrated Matn with multi-Shuruh offline reader.',
    },
    science: {
      kicker: 'Quran · Tech · Applied',
      title: 'Science & Tech Portal',
      desc: 'Comparative Quran & modern science, Computer & Cybersecurity articles, Islamic astronomy, and offline/TXT study.',
    },
    languages: {
      kicker: '8 Tracks · Lexicon',
      title: 'Languages & Dictionary Portal',
      desc: 'Learn Arabic, Urdu, English, Bangla, Hindi, Turkish, Indonesian & Persian with Quranic roots, audio & English lookup.',
    },
    health: {
      kicker: 'Quran · Tibb · Safety',
      title: 'Health & Hygiene Portal',
      desc: 'Quran & Hadith (Sahaba & Sahabiyat care) first, then Hikmah/Ayurveda, Homeopathy & Allopathy—with mandatory medical cautions.',
    },
    literature: {
      kicker: 'Arabic 1st · Poetry · Reader',
      title: 'Literature, Criticism, Poetry & E-Reader',
      desc: 'Arabic, Urdu, English, Bengali & Hindi literature—Criticism, Prosody & Sharh poetry, Satire, Novels + 60fps Offline PDF Reader.',
    },
    calculators: {
      kicker: '4 Madhhabs · Regional Land',
      title: 'Inheritance (Mirath) & Zakat Calculators',
      desc: 'Exact BigInt Fara’id for all 4 Madhhabs, India/PK/BD agricultural land units, Nisab, Ushr & Fiqh guides.',
    },
  },
  roadmapCards: {
    masajid: {
      title: 'Masjid Management Suite',
      desc: 'Prayer display boards, congregation scheduling, and transparent Masjid ledger tools.',
    },
    madaris: {
      title: 'Madrasa & Darul Ifta ERP',
      desc: 'Admissions, Hifz & Dars-e-Nizami grading, attendance, and Darul Ifta fatwa archive.',
    },
    education: {
      title: 'Islamic Educational Suite',
      desc: 'Multilingual offline scholarly libraries, Tajweed drills, and curriculum platforms.',
    },
    security: {
      title: 'Privacy & Security Utilities',
      desc: 'Local-first privacy tools, institutional backup integrity, and secure utilities (launching soon).',
    },
  },
  floatingPlayer: {
    title: 'Quran Recitation Player',
    subtitle: 'Continues across all portals',
    expandAria: 'Open persistent Quran audio player',
    minimize: 'Minimize',
    surahLabel: 'Surah',
    reciterLabel: 'Reciter (16 Qaris)',
    prevSurah: 'Previous Surah',
    nextSurah: 'Next Surah',
    play: 'Play',
    pause: 'Pause',
    stop: 'Stop',
    playingNow: 'Playing',
    pausedNow: 'Paused / Ready',
    openAudioHub: 'Open Audio Hub',
  },
  fontStudio: {
    buttonShort: 'Fonts',
    title: 'Script & Typography Studio',
    subtitle: 'Customize Quran/Hadith Arabic script and Urdu reading fonts across the browser',
    arabicLabel: 'Quran & Hadith Arabic Script Font',
    urduLabel: 'Urdu Tafsir, Hadith & App Font',
    resetDefault: 'Reset Defaults',
    done: 'Apply & Close',
    quranTip: 'Applies instantly to Mushaf, Tafsir, Hadith Arabic & Urdu text.',
  },
  fourImams: {
    badge: 'Comparative Fiqh — Positions & Evidences of the 4 Imams',
    allImams: 'All 4 Imams',
    primaryEvidence: 'Primary Evidence (Quran & Hadith): ',
    rulingLabel: 'Ruling: ',
    referenceLabel: 'Source: ',
    practicalSummary: 'Practical Summary & Synthesis: ',
  },
  fiqhInner: {
    salahTaharahH2: 'Taharah, Water Rulings & Complete Wudu Rules',
    salahWuduBoxTitle: 'Wudu — Obligatory Acts, Sunnahs & Nullifiers',
    salahWuduBoxSub: 'Complete rulings from Surah al-Ma’idah (5:6) and Sahih Sittah',
    wuduFard: '4 Obligatory (Fard)',
    wuduSunnah: 'Sunnahs',
    wuduNawaqidh: 'Nullifiers',
    salahGhuslH2: 'Ghusl & Tayammum Complete Rules',
    salahArkanH2: 'Conditions, Pillars of Salah, Sajdah Sahw & Traveler/Patient Salah',
    salahImamsH2: 'Comparative Evidences of the Four Imams in Juristic Issues',
    salahMistakesH2: 'Common Mistakes in Wudu & Salah and Their Legal Corrections',
    mistakePrefix: 'Mistake: ',
    correctionPrefix: 'Correction: ',
    salahDuasH2: 'Masnoon Duas of Wudu, Adhan & Salah',
    salahNoMatch: 'No matching juristic issue found.',
    copyBtn: 'Copy',
    copiedBtn: 'Copied',
    fastingTypesH2: 'Obligation, Virtues & Legal Categories of Fasting',
    fastingBreakersH3: 'Acts That Break the Fast (Mufsidat)',
    fastingNonBreakersH3: 'Acts That Do Not Break the Fast',
    fastingMedicalH2: 'Modern Medical Treatments & Devices During Fasting',
    fastingRukhsatH2: 'Exemptions, Fidyah, Kaffarah, Suhoor/Iftar & Itikaf',
    fastingImamsH2: 'Rulings of the Four Imams on Fasting & Itikaf',
    fastingDuasH2: 'Authentic Duas for Suhoor, Iftar & Laylatul Qadr',
    hajjTypesIhramH2: 'Obligation, Types of Hajj, Miqat & Ihram Prohibitions',
    hajjManasikH2: 'Day-by-Day Manasik Timeline (8th – 13th Dhul Hijjah)',
    hajjUmrahH2: 'Practical Umrah Guide & Etiquette of Visiting Madinah',
    hajjImamsH2: 'Positions of the Four Imams on Hajj & Umrah Manasik',
    hajjDuasH2: 'Authentic Talbiyah, Tawaf & Arafat Supplications',
  },
  darsInner: {
    syllabusSourceTitle: 'Source & Year System: ',
    syllabusSourceBody:
      'Based on the authentic 8-year Darul Uloom Deoband Fadil syllabus (also taught in 6-year madaris with merged grades). Click any book to view author bio, classical Arabic/Urdu Shuruh, or open it directly in the Matn & Shuruh Reader.',
    yearPrefix: 'Year',
    searchPlaceholder: 'Search across all 8 years, books, authors, or Shuruh (e.g., Hidayah, Jalalayn)...',
    noBookMatch: 'No syllabus textbook matched your search.',
    completedBtn: 'Completed',
    markCompleteBtn: 'Mark Completed',
    keyShuruhTitle: 'Key Commentaries & Glosses (Shuruh & Hawashi):',
    openInShuruhBtn: 'Read in Matn & Shuruh Viewer',
    onlineArabicLibBtn: 'Online Arabic Library',
    takmilHeading: '17 Post-Graduate Specializations (Takmilat & Takhassusat)',
    levelPrefix: 'Track',
    durationPrefix: 'Duration:',
    sciencesHeading: 'Encyclopedia of 10 Foundational Islamic Sciences (Sarf to Fara’id)',
    keyMatnsLabel: 'Core Textbooks: ',
    benefitLabel: 'Fruit & Purpose: ',
  },
  calcInner: {
    cautionTitle: 'Scholarly Verification Notice: ',
    cautionBody:
      'This calculator provides preliminary Shariah computations and regional land partitions. Before executing an actual estate distribution, verify all living heirs, funeral expenses, debts, unpaid dower (Mahr), valid bequests, and official land records with a qualified Mufti or Darul Ifta.',
    zakatTabBtn: 'Zakat Calculator (2.5%)',
    ushrTabBtn: 'Agricultural Ushr (5% / 10%)',
    madhhabSelectLabel: 'Select Madhhab (4 Imams):',
    resetAllBtn: 'Reset All',
  },
  quranInner: {
    juzHeading: 'Complete 30 Juz Directory & Hifz Progress Tracker',
    juzSub: 'Click any Juz to open its exact Mushaf page and save your memorization status offline.',
    juzPrefix: 'Juz',
    pagesPrefix: 'Pages',
    startsAt: 'Starts at',
    openInMushaf: 'Open in Mushaf',
    statusNone: 'Planned',
    statusReading: 'Reciting',
    statusMemorizing: 'Memorizing',
    statusMemorized: 'Memorized ✓',
    bookmarkNoteEmpty: 'No bookmarks saved yet. Tap bookmark inside the Mushaf or Surah reader.',
    searchTitle: 'Offline Quran Search (Arabic without Diacritics, Urdu, Bangla, English)',
    searchPlaceholder: 'Example: رحمن, نماز, নামাজ, or mercy...',
    openPage: 'Open Page',
    noMatches: 'No local matches found — download offline packs for full 114-Surah search.',
    mushafMode: 'Mushaf Page View',
    studyMode: 'Ayah Study View',
    scriptIndoPak: '15-Line Indo-Pak',
    scriptMadani: 'Uthmani Madani',
    hifzNormal: 'Normal',
    hifzBlur: 'Blur Test',
    hifzFirstWord: 'First Word',
    reciteBtn: 'Recite',
    tafsirBtn: 'Tafsir',
    prevPage: 'Prev Page',
    nextPage: 'Next Page',
    pageWord: 'Page',
    repeatWord: 'Repeat',
    speedWord: 'Speed',
    openMushafPage: 'Open Mushaf Page',
    saveTxt: 'Save TXT',
    printPdf: 'Print / PDF',
    transUrdu: 'Urdu',
    transBangla: 'Bangla',
    transEnglish: 'English',
    transHindi: 'Hindi',
    transTurkish: 'Turkish',
    transIndonesian: 'Indonesian',
    inlineTafsirBtn: 'Full Tafsir Below Each Ayah',
    hifzStatusLabel: 'Hifz / Study Status:',
    openFullWindow: 'Full Window',
    tafsirModalTitle: 'Quran Tafsir',
    tafsirAllLabel: 'All Tafsirs (13)',
    tafsirUnavailable: 'Selected Tafsir commentary is not available for this Ayah.',
    tafsirModalUnavailable: 'Separate commentary for this Ayah is not listed in this edition; please select a nearby Ayah or another Tafsir.',
    loadMoreAyahs: 'Show More Ayahs',
    remainingAyahs: 'remaining',
    fullscreenEnter: 'Mushaf Fullscreen',
    fullscreenExit: 'Exit Fullscreen',
    bookmarkPageBtn: 'Bookmark Page',
    bookmarkedPageBtn: 'Page Saved',
    saveFullQuranBtn: 'Save All 604 Pages Offline',
    hifzBannerTip: 'Hifz Test Active: Tap any Ayah to reveal or hide it again.',
    hideAllAyahsBtn: 'Hide All Ayahs',
    sajdaLabel: 'Sajdah Tilawah',
    versesWord: 'Ayahs',
    meccanLabel: 'Meccan Surah',
    medinanLabel: 'Medinan Surah',
    offlineReadyLabel: 'Offline Ready',
    networkCachedLabel: 'Cached from Network',
    introThemesLabel: 'Themes & Introduction: ',
    virtueLabel: 'Virtue & Guidance: ',
    mushafTrHeading: 'Page Translations',
    tafsirClassicalNote: 'Verse-by-verse Quran translations support 6+ languages (Arabic, Urdu, Bangla, English, Hindi, Turkish, Indonesian); 13 classical Tafsir commentaries are available in Arabic, Urdu, Bangla & English.',
    tajweedLibTitle: 'Multilingual Library of Tajweed & Qira’at (Arabic, Urdu, Bangla, English, Persian)',
    tajweedLibSub: 'Read Imam al-Jazari, al-Jamzuri, Hakim al-Ummah Thanwi & Bangla/English Tajweed manuals inline, save offline, or open PDF.',
    adabLibTitle: 'Adab of Recitation, Virtues of Quran & Etiquette of the Mushaf',
    adabLibSub: 'Read Imam al-Nawawi’s al-Tibyan, Fazail-e-Quran & Mushaf rulings online or offline.',
    loadingSurah: 'Loading Surah & translations...',
    loadingPage: 'Loading Mushaf page...',
  },
  hadithInner: {
    byChapter: 'By Chapter / Kitab',
    byNumber: 'By Hadith #',
    goBtn: 'Go',
    arabicBtn: 'Arabic Text',
    urduBtn: 'Urdu Translation',
    banglaBtn: 'Bangla Translation',
    englishBtn: 'English',
    gradesBtn: 'Isnad Grade',
    saveBookOffline: 'Save Book Offline',
    loading: 'Loading sacred Hadith traditions...',
    emptyChapter: 'No Hadith found in this chapter.',
    copyBtn: 'Copy',
    copiedBtn: 'Copied',
    loadMore: 'Load More Hadiths',
    remaining: 'remaining',
    searchHeading: 'Offline Hadith Search (Arabic unvocalized, Urdu, Bangla, English, or #)',
    searchPlaceholder: 'Example: نیت, نماز, নামাজ, intention, or 1...',
    allBooks: 'All Saved Books',
    openInReader: 'Open in Reader',
    savedHadiths: 'Saved Hadiths',
    noBookmarks: 'No bookmarked Hadiths yet. Tap the bookmark icon on any Hadith.',
  },
};

const UR_INNER: InnerPortalLocale = {
  prayers: {
    fajr: 'فجر',
    sunrise: 'طلوعِ آفتاب',
    ishraq: 'اشراق',
    dhuhr: 'ظہر',
    asr: 'عصر',
    maghrib: 'مغرب',
    isha: 'عشاء',
    jummah: 'جمعہ',
    zawalForbidden: 'زوال (ممنوع وقت)',
    sunsetForbidden: 'غروبِ آفتاب (ممنوع وقت)',
    offlineAstroNote: 'مکمل آف لائن فلکیاتی حساب (بغیر انٹرنیٹ بھی درست)',
    asrHanafi: 'عصر: حنفی (مثلین)',
    asrMajority: 'عصر: جمہور (مثلِ اول)',
    useGps: 'میرا مقام (GPS)',
    currentGps: 'موجودہ GPS مقام',
    fastingClockTitle: 'سحر و افطار اور اوقاتِ نماز (فلکیاتی حساب)',
    salahClockTitle: 'اوقاتِ نماز و مکروہ اوقات (فلکیاتی کیلکولیٹر)',
    suhoorEnd: 'اختتامِ سحری (صبح صادق)',
    iftarTime: 'افطار (غروبِ آفتاب / مغرب)',
    ishaTaraweeh: 'نمازِ عشاء و تراویح',
    tahajjudNight: 'آخری ثلثِ شب (تہجد)',
  },
  homeExtra: {
    dailyWisdom: 'روزانہ کا پیغام',
    refresh: 'تبدیل کریں',
    editorialLabel: 'علمی مقالات و اعلانات',
    filterAll: 'سب',
    filterArticles: 'مقالات',
    filterBooks: 'کتب و اصول',
    filterNotices: 'اعلانات',
    addNotice: 'نیا مضمون / اعلان',
    readNotice: 'تفصیل پڑھیں',
    openTreatise: 'مکمل مقالہ و کتب کھولیں ←',
    publishNotice: 'شائع کریں',
    close: 'بند کریں',
    openPortal: 'کھولیں',
    play: 'تلاوت سنیں (Play)',
    pause: 'وقفہ (Pause)',
    stop: 'بند کریں (Stop)',
    load: 'لوڈ کریں',
    startRec: 'ریکارڈ شروع کریں',
    stopRec: 'ریکارڈنگ روکیں',
    recEmpty: 'کوئی ریکارڈنگ محفوظ نہیں — حفظ و تجوید دہرانے کے لیے ریکارڈ کریں۔',
    qarisBadge: '16 قراء · مکمل قرآن و ویڈیو/آڈیو',
    mediaHint: 'YouTube، ویڈیو (MP4) یا آڈیو (MP3) لنک پیسٹ کر کے براہِ راست دیکھیں اور سنیں',
    suiteLabel: 'قاسمی ایکو سسٹم 360 سافٹ ویئر سویٹ',
  },
  portalCards: {
    quran: {
      kicker: 'القرآن · تجوید · آداب',
      title: 'القرآن، 13 تفاسیر، تجوید و آدابِ تلاوت',
      desc: '604 صفحات مصحف، حفظ لوپ، 13 مستند تفاسیر (بشمول 5 بنگلہ)، اور تجوید و احترامِ قرآن کے مستقل مقالات و کتب۔',
    },
    hadith: {
      kicker: 'حدیث · طبقات · اصول',
      title: 'الحدیث الشریف، اصول و طبقاتِ روات',
      desc: 'صحاحِ ستہ سمیت 11 کتب، احیاء العلوم و حجۃ اللہ، اور اصولِ حدیث، طبقاتِ حدیث و محدثین و روات کا جامع باب۔',
    },
    salah: {
      kicker: 'فقہ ائمہ اربعہ',
      title: 'نماز و طہارت پورٹل',
      desc: 'وضو، غسل، تیمم، شرائط و واجباتِ نماز اور سجدۂ سہو کے مسائل ائمہ اربعہ کی روشنی میں۔',
    },
    fasting: {
      kicker: 'فقہ ائمہ اربعہ',
      title: 'روزہ، سحر و اعتکاف پورٹل',
      desc: 'صومِ رمضان، قضا، کفارہ، فدیہ، روزہ توڑنے والی چیزیں اور مسنون اعتکاف کا مکمل نصاب۔',
    },
    hajj: {
      kicker: 'مناسکِ حج و عمرہ',
      title: 'حج و عمرہ اور مناسکِ حرمین',
      desc: 'احرام، طواف، سعی، وقوفِ عرفہ، مزدلفہ، رمی جمار اور حاضریِ مدینۂ منورہ کی مرحلہ وار رہنمائی۔',
    },
    dars: {
      kicker: 'وفاق / دیوبند نصاب',
      title: 'درسِ نظامی (8 سالہ نصاب و شروحات)',
      desc: 'اولیٰ تا دورۂ حدیث + 17 تخصصات، اور ایک اسکرین پر متن کے ساتھ متعدد عربی، اردو و بنگلہ شروحات کا مطالعہ۔',
    },
    science: {
      kicker: 'قرآن و سائنس · کمپیوٹر',
      title: 'سائنس و ٹیکنالوجی پورٹل',
      desc: 'قرآن و جدید سائنس کا مستند تقابلی مطالعہ، کمپیوٹر و سائبر سیکیورٹی مضامین، فلکیاتِ نماز اور آف لائن ریڈر۔',
    },
    languages: {
      kicker: '8 زبانیں · قرآنی لغت',
      title: 'زبانیں سیکھیں اور لغت (ڈکشنری)',
      desc: 'عربی، اردو، انگریزی، بنگلہ، ہندی، ترکی، انڈونیشی و فارسی، قرآنی جذور، فلیش کارڈز، تلفظ اور انگلش ڈکشنری۔',
    },
    health: {
      kicker: 'قرآن و حدیث · طب · خبرداری',
      title: 'صحت و حفظانِ صحت پورٹل',
      desc: 'اولین ترجیح قرآن و حدیث اور صحابہؓ سے منقول علاج و حفظانِ صحت، پھر حکمت و آیوروید، ہومیوپیتھی اور ایلوپیتھی مع لازمی خبرداری۔',
    },
    literature: {
      kicker: 'عربی اولیت · شاعری · ای ریڈر',
      title: 'ادب و شاعری، تنقید، طنز و مزاح اور ناولز',
      desc: 'ترتیب: عربی، اردو، انگریزی اور بنگلہ و ہندی — تاریخ و تنقید، حلِ لغات و تشریح شاعری، مزاح، ناولز اور سموتھ 60fps آف لائن PDF ای ریڈر۔',
    },
    calculators: {
      kicker: 'ائمہ اربعہ · زمین کی پیمائش',
      title: 'میراث، زرعی زمین تقسیم اور زکوٰۃ و عشر کیلکولیٹر',
      desc: 'ائمہ اربعہ کے مطابق دقیق وراثت (عول/رد/اکدریہ)، انڈیا/پاکستان/بنگلہ دیش زمین تقسیم، زکوٰۃ، فطرہ و عشر۔',
    },
  },
  roadmapCards: {
    masajid: {
      title: 'مساجد مینجمنٹ سسٹم',
      desc: 'نماز کے اوقات، امام و مؤذن شیڈول، مسجد فنڈ/چندہ حساب اور اعلاناتی ڈسپلے کا جامع نظام۔',
    },
    madaris: {
      title: 'مدارس و دارالافتاء سافٹ ویئر',
      desc: 'طلبہ داخلہ، حاضری، حفظ و درسِ نظامی امتحانات، درجات اور فتاویٰ آرکائیو مینجمنٹ۔',
    },
    education: {
      title: 'تعلیمی و تحقیقی ای لرننگ',
      desc: 'کثیر اللسانی آن لائن و آف لائن مکتبہ، تجوید مشق اور تدریسی نصاب پلیٹ فارم۔',
    },
    security: {
      title: 'پرائیویسی و سیکیورٹی سافٹ ویئر',
      desc: 'لوکل-فرسٹ ڈیٹا تحفظ، خاندانی و ادارہ جاتی محفوظ بیک اپ اور آف لائن کمیونیکیشن ٹولز (عنقریب)۔',
    },
  },
  floatingPlayer: {
    title: 'مسلسل قرآن آڈیو پلیئر',
    subtitle: 'ہر صفحے پر پسِ منظر میں جاری رہتا ہے',
    expandAria: 'قرآن آڈیو پلیئر کھولیں',
    minimize: 'چھوٹا کریں',
    surahLabel: 'سورت منتخب کریں',
    reciterLabel: 'قاری منتخب کریں (16 قراء)',
    prevSurah: 'پچھلی سورت',
    nextSurah: 'اگلی سورت',
    play: 'چلائیں',
    pause: 'روکیں',
    stop: 'بند کریں',
    playingNow: 'تلاوت جاری ہے',
    pausedNow: 'موقوف / تیار',
    openAudioHub: 'آڈیو ہب کھولیں',
  },
  fontStudio: {
    buttonShort: 'خطوط',
    title: 'قرآن، حدیث اور اردو فونٹ اسٹوڈیو',
    subtitle: 'قرآن و حدیث کا عربی رسم الخط اور پورے براؤزر / تفسیر کا اردو فونٹ منتخب کریں',
    arabicLabel: 'قرآن و حدیث عربی خط',
    urduLabel: 'اردو تفسیر، ترجمہ اور براؤزر فونٹ',
    resetDefault: 'اصل فونٹ بحال کریں',
    done: 'محفوظ کریں',
    quranTip: 'منتخب کردہ فونٹ فوراً مصحف، تفاسیر، احادیث اور اردو انٹرفیس پر لاگو ہوگا۔',
  },
  fourImams: {
    badge: 'تقابلی فقہ — ائمہ اربعہ رحمہم اللہ کے مستند مواقف و دلائل',
    allImams: 'چاروں ائمہ',
    primaryEvidence: 'بنیادی دلیل (قرآن و حدیث): ',
    rulingLabel: 'حکم: ',
    referenceLabel: 'حوالہ: ',
    practicalSummary: 'عملی خلاصہ و تطبیق: ',
  },
  fiqhInner: {
    salahTaharahH2: 'طہارت، اقسامِ آب اور وضو کے مکمل مسائل',
    salahWuduBoxTitle: 'وضو (Wudu) — فرائض، سنتیں اور نواقضِ وضو',
    salahWuduBoxSub: 'قرآنِ کریم (المائدۃ: 6) اور صحاحِ ستہ کی روشنی میں وضو کا مکمل حکم',
    wuduFard: '4 فرائض',
    wuduSunnah: 'سنتیں',
    wuduNawaqidh: 'نواقضِ وضو',
    salahGhuslH2: 'غسل اور تیمم کے جامع احکام',
    salahArkanH2: 'نماز کی شرائط، ارکان، سجدۂ سہو اور قصر و مریض کی نماز',
    salahImamsH2: 'اختلافی مسائل میں ائمہ اربعہ کے دلائل اور مستند حوالے',
    salahMistakesH2: 'وضو اور نماز میں عام غلطیاں اور ان کی شرعی اصلاح',
    mistakePrefix: 'غلطی: ',
    correctionPrefix: 'اصلاح: ',
    salahDuasH2: 'وضو، اذان اور نماز کی مسنون و مستند دعائیں',
    salahNoMatch: 'تلاش کے مطابق کوئی فقہی مسئلہ نہیں ملا۔',
    copyBtn: 'کاپی',
    copiedBtn: 'کاپی ہو گئی',
    fastingTypesH2: 'روزے کی فرضیت و اہمیت اور شرعی اقسام',
    fastingBreakersH3: 'روزہ توڑنے والی چیزیں (مفسداتِ صوم)',
    fastingNonBreakersH3: 'جن چیزوں سے روزہ نہیں ٹوٹتا',
    fastingMedicalH2: 'روزے میں جدید طبی علاج و آلات کے فقہی احکام',
    fastingRukhsatH2: 'شرعی رخصتیں، فدیہ و کفارہ، سحر و افطار اور مکمل مسائلِ اعتکاف',
    fastingImamsH2: 'مختلف فیہ مسائل پر ائمہ اربعہ رحمہم اللہ کے مستند مواقف',
    fastingDuasH2: 'سحری، افطار اور شبِ قدر کی مسنون دعائیں',
    hajjTypesIhramH2: 'حج کی فرضیت، اقسام، میقات اور احرام کی پابندیاں',
    hajjManasikH2: 'مناسکِ حج کی روزانہ ترتیب (8 ذوالحجہ تا 13 ذوالحجہ)',
    hajjUmrahH2: 'عمرہ کا عملی طریقہ اور مدینۂ منورہ کی حاضری کے آداب',
    hajjImamsH2: 'مناسکِ حج پر ائمہ اربعہ رحمہم اللہ کے مواقف و دلائل',
    hajjDuasH2: 'تلبیہ، طواف اور وقوفِ عرفہ کی مسنون دعائیں',
  },
  darsInner: {
    syllabusSourceTitle: 'ماخذ و نظامِ درجات: ',
    syllabusSourceBody:
      'دارالعلوم دیوبند کے مستند «نصابِ تعلیم فاضل کورس» پر مبنی آٹھ سالہ نظام؛ چھ سالہ مدارس میں بھی تقریباً یہی کتب چند درجات میں ضم ہو کر پڑھائی جاتی ہیں۔ ہر کتاب پر کلک کر کے مصنف کا تعارف، مشہور عربی و اردو شروحات اور براہِ راست «مطالعۂ شروحات» کھولیں۔',
    yearPrefix: 'سال',
    searchPlaceholder: 'آٹھوں سالوں کی تمام کتب، مصنفین یا شروحات میں تلاش کریں (جیسے: ہدایہ، جلالین، فتح القدیر)...',
    noBookMatch: 'اس تلاش کے مطابق کوئی درسی کتاب نہیں ملی۔',
    completedBtn: 'مکمل شدہ',
    markCompleteBtn: 'مکمل نشان زد کریں',
    keyShuruhTitle: 'اہم شروحات و حواشی:',
    openInShuruhBtn: 'متن و متعدد شروحات میں پڑھیں',
    onlineArabicLibBtn: 'آن لائن عربی مکتبہ',
    takmilHeading: 'تکمیلات و تخصصات (دورۂ حدیث کے بعد کے 17 خصوصی درجات)',
    levelPrefix: 'درجہ',
    durationPrefix: 'مدت:',
    sciencesHeading: 'بنیادی علومِ اسلامیہ کا جامع تعارف (صرف و نحو سے فرائض تک)',
    keyMatnsLabel: 'اہم متون: ',
    benefitLabel: 'ثمرہ و فائدہ: ',
  },
  calcInner: {
    cautionTitle: 'اہم شرعی وضاحت: ',
    cautionBody:
      'یہ کیلکولیٹر ابتدائی شرعی حساب اور زمین کی پیمائش میں سہولت کے لیے تیار کیا گیا ہے۔ عملی تقسیم سے پہلے تمام زندہ ورثاء، میت کے قرض، بیوی کا مہر، وصیت اور اصل زمین کے کاغذات کی تصدیق کر کے کسی مستند دارالافتاء یا مفتیِ کرام سے تحریری فتویٰ ضرور حاصل کریں۔',
    zakatTabBtn: 'زکوٰۃ کیلکولیٹر (2.5%)',
    ushrTabBtn: 'کاشتکاری کا عُشر (5% / 10%)',
    madhhabSelectLabel: 'مسلک کا انتخاب (ائمہ اربعہ):',
    resetAllBtn: 'سب صاف کریں',
  },
  quranInner: {
    juzHeading: '30 پاروں کی مکمل فہرست اور حفظِ قرآن پروگریس ٹریکر',
    juzSub: 'کسی بھی پارے پر کلک کر کے براہِ راست اس کے مصحف صفحے سے تلاوت یا حفظ شروع کریں۔',
    juzPrefix: 'پارہ',
    pagesPrefix: 'صفحات',
    startsAt: 'آغاز',
    openInMushaf: 'مصحف میں کھولیں',
    statusNone: 'زیرِ ترتیب',
    statusReading: 'تلاوت جاری',
    statusMemorizing: 'زیرِ حفظ',
    statusMemorized: 'حفظ مکمل ✓',
    bookmarkNoteEmpty: 'ابھی کوئی بُک مارک محفوظ نہیں ہے۔',
    searchTitle: 'آف لائن قرآن سرچ (عربی بغیر اعراب، اردو، বাংলা اور انگریزی)',
    searchPlaceholder: 'مثال: رحمن، نماز، নামাজ یا mercy لکھیں...',
    openPage: 'صفحہ کھولیں',
    noMatches: 'کوئی نتیجہ نہیں ملا — مکمل 114 سورتیں آف لائن ڈاؤن لوڈ کر کے تلاش کریں۔',
    mushafMode: 'صفحہ وار مصحف',
    studyMode: 'آیت وار مطالعہ',
    scriptIndoPak: '15 سطری برصغیری',
    scriptMadani: 'رسمِ عثمانی مدنی',
    hifzNormal: 'عمومی',
    hifzBlur: 'دھندلا ٹیسٹ',
    hifzFirstWord: 'صرف پہلا لفظ',
    reciteBtn: 'تلاوت',
    tafsirBtn: 'تفسیر',
    prevPage: 'پچھلا صفحہ',
    nextPage: 'اگلا صفحہ',
    pageWord: 'صفحہ',
    repeatWord: 'تکرار',
    speedWord: 'رفتار',
    openMushafPage: 'مصحف صفحہ کھولیں:',
    saveTxt: 'محفوظ کریں (TXT)',
    printPdf: 'پرنٹ / PDF',
    transUrdu: 'اردو ترجمہ',
    transBangla: 'বাংলা অনুবাদ',
    transEnglish: 'English',
    transHindi: 'ہندی (हिन्दी)',
    transTurkish: 'ترکی (Türkçe)',
    transIndonesian: 'انڈونیشی (ID)',
    inlineTafsirBtn: 'ہر آیت کے نیچے مکمل تفسیر',
    hifzStatusLabel: 'حفظ/مطالعہ اسٹیٹس:',
    openFullWindow: 'مکمل ونڈو',
    tafsirModalTitle: 'تفسیرِ قرآن',
    tafsirAllLabel: 'تمام تفاسیر (13)',
    tafsirUnavailable: 'اس آیت کے لیے منتخب تفسیر دستیاب نہیں ہو سکی۔',
    tafsirModalUnavailable: 'اس آیت کی تفصیل منتخب تفسیر میں علیحدہ درج نہیں ہے، براہِ کرم قریبی آیت یا دوسری تفسیر منتخب کریں۔',
    loadMoreAyahs: 'مزید آیات دکھائیں',
    remainingAyahs: 'باقی',
    fullscreenEnter: 'مصحف فل اسکرین',
    fullscreenExit: 'معمول موڈ',
    bookmarkPageBtn: 'صفحہ بُک مارک',
    bookmarkedPageBtn: 'صفحہ محفوظ',
    saveFullQuranBtn: 'مکمل 604 صفحات آف لائن محفوظ کریں',
    hifzBannerTip: 'حفظ ٹیسٹ فعال ہے: کسی بھی آیت پر کلک کر کے اسے دیکھیں یا دوبارہ چھپائیں۔',
    hideAllAyahsBtn: 'تمام آیات دوبارہ چھپائیں',
    sajdaLabel: '۩ سجدۂ تلاوت',
    versesWord: 'آیات',
    meccanLabel: 'مکی سورت',
    medinanLabel: 'مدنی سورت',
    offlineReadyLabel: 'آف لائن دستیاب',
    networkCachedLabel: 'نیٹ ورک سے محفوظ',
    introThemesLabel: 'تعارف و مرکزی مضامین: ',
    virtueLabel: 'فضیلت و ہدایت: ',
    mushafTrHeading: 'صفحہ کے تراجم',
    tafsirClassicalNote: 'تلاوت اور آیت وار قرآنی تراجم 6+ زبانوں (عربی، اردو، بنگلہ، انگریزی، ہندی، ترکی، انڈونیشی) میں دستیاب ہیں؛ جبکہ 13 مستند کلاسیکی تفاسیر عربی، اردو، بنگلہ اور انگریزی میں شامل ہیں۔',
    tajweedLibTitle: 'علمِ تجوید و اصولِ قراءات کا کثیر اللسانی مکتبہ (عربی، اردو، বাংলা، English، فارسی)',
    tajweedLibSub: 'امام ابن الجزریؒ، علامہ جمزوریؒ، حکیم الامت تھانویؒ اور بنگلہ و انگریزی اصولِ تجوید کی کتب کو براہِ راست ایپ میں پڑھیں اور آف لائن محفوظ کریں۔',
    adabLibTitle: 'آدابِ تلاوت، فضائلِ قرآن اور احترامِ مصحف کی کتب (آن لائن و آف لائن مطالعہ)',
    adabLibSub: 'امام نوویؒ کی «التبیان»، فضائلِ قرآن و مصحف کے مسائل اور بنگلہ/انگریزی رہنمائی کو ایپ میں پڑھیں۔',
    loadingSurah: 'سورت اور تراجم لوڈ ہو رہے ہیں...',
    loadingPage: 'مصحف کا صفحہ لوڈ ہو رہا ہے...',
  },
  hadithInner: {
    byChapter: 'کتاب / باب کے مطابق',
    byNumber: 'حدیث نمبر کے مطابق',
    goBtn: 'جائیں',
    arabicBtn: 'عربی متن',
    urduBtn: 'اردو ترجمہ',
    banglaBtn: 'বাংলা অনুবাদ',
    englishBtn: 'English',
    gradesBtn: 'اسنادی درجہ',
    saveBookOffline: 'مکمل کتاب آف لائن کریں',
    loading: 'احادیثِ مبارکہ لوڈ ہو رہی ہیں...',
    emptyChapter: 'اس باب میں کوئی حدیث نہیں ملی۔',
    copyBtn: 'کاپی',
    copiedBtn: 'کاپی ہو گئی',
    loadMore: 'مزید احادیث دکھائیں',
    remaining: 'باقی',
    searchHeading: 'آف لائن حدیث سرچ (عربی بغیر اعراب، اردو، বাংলা، انگریزی یا حدیث نمبر)',
    searchPlaceholder: 'مثال: نیت، نماز، নামাজ، یا 1 لکھیں...',
    allBooks: 'تمام محفوظ کتب',
    openInReader: 'ریڈر میں کھولیں',
    savedHadiths: 'محفوظ احادیث',
    noBookmarks: 'ابھی کوئی حدیث بُک مارک نہیں کی گئی۔',
  },
};

const AR_INNER: InnerPortalLocale = {
  ...EN_INNER,
  prayers: {
    ...EN_INNER.prayers,
    fajr: 'الفجر',
    sunrise: 'الشروق',
    ishraq: 'الإشراق',
    dhuhr: 'الظهر',
    asr: 'العصر',
    maghrib: 'المغرب',
    isha: 'العشاء',
    jummah: 'الجمعة',
    zawalForbidden: 'الزوال (وقت نهي)',
    sunsetForbidden: 'الغروب (وقت نهي)',
    offlineAstroNote: 'حساب فلكي دقيق دون اتصال بالإنترنت',
    asrHanafi: 'العصر: الحنفي (مثلين)',
    asrMajority: 'العصر: الجمهور (مثل واحد)',
    useGps: 'موقعي الحالي (GPS)',
    currentGps: 'الموقع الجغرافي الحالي',
    fastingClockTitle: 'مواقيت السحور والإفطار والصلاة',
    salahClockTitle: 'مواقيت الصلاة والأوقات المنهي عنها',
    suhoorEnd: 'نهاية السحور (الفجر)',
    iftarTime: 'الإفطار (المغرب)',
    ishaTaraweeh: 'العشاء والتراويح',
    tahajjudNight: 'الثلث الأخير (التهجد)',
  },
  homeExtra: {
    ...EN_INNER.homeExtra,
    dailyWisdom: 'رسالة اليوم',
    refresh: 'تحديث',
    editorialLabel: 'المقالات والإعلانات العلمية',
    filterAll: 'الكل',
    filterArticles: 'مقالات',
    filterBooks: 'كتب وأصول',
    filterNotices: 'إعلانات',
    addNotice: 'إضافة إعلان',
    readNotice: 'اقرأ التفاصيل',
    openTreatise: 'فتح المقالة والمكتبة ←',
    publishNotice: 'نشر على الرئيسية',
    close: 'إغلاق',
    openPortal: 'فتح',
    play: 'تشغيل',
    pause: 'إيقاف مؤقت',
    stop: 'إيقاف',
    load: 'تحميل',
    startRec: 'بدء التسجيل',
    stopRec: 'إيقاف التسجيل',
    recEmpty: 'لا توجد تسجيلات بعد — سجّل مراجعة الحفظ والتجويد.',
    qarisBadge: '16 قارئًا · المصحف الكامل والصوتيات',
    mediaHint: 'ألصق رابط YouTube أو MP4 أو MP3 للمشاهدة والاستماع مباشرة',
    suiteLabel: 'مجموعة برامج القاسمي 360',
  },
  portalCards: {
    quran: {
      kicker: 'القرآن · التجويد · الآداب',
      title: 'بوابة القرآن الكريم والتفسير والتجويد',
      desc: 'مصحف 604 صفحات، اختبار الحفظ، 13 تفسيرًا، ومقالات مفصلة في التجويد وآداب حملة القرآن.',
    },
    hadith: {
      kicker: 'الحديث · الطبقات · الأصول',
      title: 'بوابة علوم الحديث والطبقات',
      desc: '11 كتابًا تشمل الصحاح الستة، الإحياء وحجة الله، مع أصول الحديث وطبقات الرواة الـ 12.',
    },
    salah: {
      kicker: 'الفقه على المذاهب الأربعة',
      title: 'بوابة الصلاة والطهارة',
      desc: 'أحكام الوضوء والغسل والتيمم وشروط وأركان الصلاة وسجود السهو وفق الأئمة الأربعة.',
    },
    fasting: {
      kicker: 'الفقه على المذاهب الأربعة',
      title: 'بوابة الصيام والاعتكاف',
      desc: 'أحكام القضاء والكفارة والفدية والمفطرات المعاصرة وآداب الاعتكاف المسنون.',
    },
    hajj: {
      kicker: 'المناسك والزيارة',
      title: 'بوابة الحج والعمرة وزيارة المدينة',
      desc: 'دليل شامل للإحرام والطواف والسعي والوقوف بعرفة والرمي وآداب الزيارة النبوية.',
    },
    dars: {
      kicker: 'المنهج الأكاديمي · درس نظامي',
      title: 'بوابة درس نظامي (المنهج والشروح)',
      desc: 'المنهج الثماني مع 17 تخصصًا وقارئ المتون والشروح المتعددة دون اتصال.',
    },
    science: {
      kicker: 'القرآن والعلم · الحاسوب',
      title: 'بوابة العلوم والتقنية',
      desc: 'مقارنة موثقة بين القرآن والعلم، وأدلة الحاسوب والأمن السيبراني وعلم الميقات مع حفظ المقالات دون اتصال.',
    },
    languages: {
      kicker: '8 لغات · المعجم القرآني',
      title: 'تعلّم اللغات والمعجم والقاموس',
      desc: 'العربية والأردية والإنجليزية والبنغالية وغيرها مع الجذور القرآنية والنطق الصوتي والبطاقات التعليمية.',
    },
    health: {
      kicker: 'القرآن والسنة · الطب · التنبيه',
      title: 'بوابة الصحة والوقاية',
      desc: 'الأولوية للقرآن والحديث وما نُقل عن الصحابة والصحابیات، ثم الحكمة والأيورفيدا والهوميوباثي والطب الحديث مع التنبيه الطبي.',
    },
    literature: {
      kicker: 'العربية أولاً · الشعر · القارئ السلس',
      title: 'الأدب والشعر والنقد والفكاهة والروايات',
      desc: 'العربية أولاً ثم الأردية والإنجليزية والبنغالية والهندية — النقد الأدبي، الشعر بالشرح والعروض، الفكاهة والروايات، مع قارئ PDF سلس دون إنترنت.',
    },
    calculators: {
      kicker: 'المذاهب الأربعة · قسمة الأراضي',
      title: 'حاسبة المواريث وتقسيم الأراضي والزكاة والعُشر',
      desc: 'حساب دقيق للفرائض (العول والرد والأكدرية) على المذاهب الأربعة وحساب الزكاة والأنصبة.',
    },
  },
  roadmapCards: {
    masajid: {
      title: 'نظام إدارة المساجد',
      desc: 'شاشات مواقيت الصلاة، جداول الأئمة والمؤذنين، وإدارة حسابات المسجد.',
    },
    madaris: {
      title: 'نظام المدارس الشرعية ودور الإفتاء',
      desc: 'إدارة القبول والحضور واختبارات الحفظ والمنهج وأرشيف الفتاوى.',
    },
    education: {
      title: 'منصة التعليم الشرعي',
      desc: 'مكتبات علمية متعددة اللغات وتدريبات التجويد عبر الإنترنت ودون اتصال.',
    },
    security: {
      title: 'أدوات الخصوصية والأمان',
      desc: 'حماية البيانات المحلية والنسخ الاحتياطي الآمن للمؤسسات (قريبًا).',
    },
  },
  floatingPlayer: {
    title: 'مشغّل التلاوة المستمر',
    subtitle: 'يستمر التشغيل أثناء تصفح جميع البوابات',
    expandAria: 'فتح مشغّل القرآن العائم',
    minimize: 'تصغير',
    surahLabel: 'اختر السورة',
    reciterLabel: 'اختر القارئ (16 قارئًا)',
    prevSurah: 'السورة السابقة',
    nextSurah: 'السورة التالية',
    play: 'تشغيل',
    pause: 'إيقاف مؤقت',
    stop: 'إيقاف',
    playingNow: 'قيد التشغيل',
    pausedNow: 'متوقف مؤقتًا',
    openAudioHub: 'فتح مركز الصوتيات',
  },
  fontStudio: {
    buttonShort: 'الخطوط',
    title: 'استوديو الخطوط القرآنية والعربية',
    subtitle: 'اختر خط المصحف والحديث وخط التفسير والواجهة',
    arabicLabel: 'خط المصحف والنصوص العربية',
    urduLabel: 'خط النستعليق والأردية في المتصفح',
    resetDefault: 'الافتراضي',
    done: 'حفظ وإغلاق',
    quranTip: 'يُطبّق فورًا على المصحف والتفاسير والحديث.',
  },
  fourImams: {
    badge: 'الفقه المقارن — مذاهب الأئمة الأربعة وأدلتهم',
    allImams: 'الأئمة الأربعة',
    primaryEvidence: 'الدليل الأصلي (القرآن والسنة): ',
    rulingLabel: 'الحكم: ',
    referenceLabel: 'المصدر: ',
    practicalSummary: 'الخلاصة العملية: ',
  },
  darsInner: {
    ...UR_INNER.darsInner,
    yearPrefix: 'السنة',
    completedBtn: 'مكتمل',
    markCompleteBtn: 'تحديد كمكتمل',
    openInShuruhBtn: 'القراءة مع الشروح المتعددة',
    onlineArabicLibBtn: 'المكتبة العربية',
    levelPrefix: 'التخصص',
    durationPrefix: 'المدة:',
  },
  calcInner: {
    cautionTitle: 'تنبيه فقهي مهم: ',
    cautionBody:
      'أُعدّت هذه الحاسبة لتسهيل الحسابات الشرعية الأولية وقسمة الأراضي. قبل التنفيذ الفعلي لأي تركة، يرجى مراجعة دار إفتاء معتمدة أو مفتٍ متخصّص للتحقق من جميع الورثة والديون والمهر المؤجل والوصية.',
    zakatTabBtn: 'حاسبة الزكاة (2.5%)',
    ushrTabBtn: 'عُشر الزروع (5% / 10%)',
    madhhabSelectLabel: 'اختر المذهب الفقهي:',
    resetAllBtn: 'إعادة تعيين',
  },
  quranInner: {
    ...UR_INNER.quranInner,
    juzHeading: 'فهرس الأجزاء الثلاثين ومتابع حفظ القرآن الكريم',
    juzSub: 'اضغط على أي جزء لفتح صفحته في المصحف مباشرة وحفظ تقدمك دون اتصال.',
    juzPrefix: 'الجزء',
    pagesPrefix: 'الصفحات',
    startsAt: 'يبدأ من',
    openInMushaf: 'فتح في المصحف',
    statusNone: 'قيد التخطيط',
    statusReading: 'قيد التلاوة',
    statusMemorizing: 'قيد الحفظ',
    statusMemorized: 'تم الحفظ ✓',
    bookmarkNoteEmpty: 'لا توجد إشارات مرجعية محفوظة بعد.',
    searchTitle: 'بحث القرآن دون اتصال (العربية، الأردية، البنغالية، الإنجليزية)',
    searchPlaceholder: 'مثال: رحمن، صلاة، أو mercy...',
    openPage: 'فتح الصفحة',
    noMatches: 'لم يتم العثور على نتائج — نزّل السور للتصفح دون اتصال.',
    mushafMode: 'عرض المصحف',
    studyMode: 'دراسة الآيات',
    scriptIndoPak: 'الرسم الباكستاني/الهندي (15 سطرًا)',
    scriptMadani: 'الرسم العثماني المدني',
    hifzNormal: 'عادي',
    hifzBlur: 'اختبار الإخفاء',
    hifzFirstWord: 'أول كلمة',
    reciteBtn: 'استماع',
    tafsirBtn: 'التفسير',
    prevPage: 'الصفحة السابقة',
    nextPage: 'الصفحة التالية',
    pageWord: 'صفحة',
    repeatWord: 'التكرار',
    speedWord: 'السرعة',
    openMushafPage: 'فتح في المصحف ص',
    saveTxt: 'حفظ (TXT)',
    printPdf: 'طباعة / PDF',
    transUrdu: 'الأردية',
    transBangla: 'البنغالية',
    transEnglish: 'الإنجليزية',
    transHindi: 'الهندية',
    transTurkish: 'التركية',
    transIndonesian: 'الإندونيسية',
    inlineTafsirBtn: 'عرض التفسير أسفل كل آية',
    hifzStatusLabel: 'حالة الحفظ / القراءة:',
    openFullWindow: 'نافذة كاملة',
    tafsirModalTitle: 'تفسير القرآن الكريم',
    tafsirAllLabel: 'جميع التفاسير (13)',
    tafsirUnavailable: 'التفسير المحدد غير متوفر لهذه الآية.',
    tafsirModalUnavailable: 'لا يوجد شرح منفصل لهذه الآية في هذا التفسير؛ يرجى اختيار آية قريبة أو تفسير آخر.',
    loadMoreAyahs: 'عرض المزيد من الآيات',
    remainingAyahs: 'متبقية',
    fullscreenEnter: 'ملء الشاشة',
    fullscreenExit: 'إلغاء ملء الشاشة',
    bookmarkPageBtn: 'حفظ الصفحة',
    bookmarkedPageBtn: 'الصفحة محفوظة',
    saveFullQuranBtn: 'حفظ المصحف كاملًا (604 صفحات) دون اتصال',
    hifzBannerTip: 'اختبار الحفظ مفعّل: اضغط على أي آية لإظهارها أو إخفائها.',
    hideAllAyahsBtn: 'إخفاء جميع الآيات',
    sajdaLabel: '۩ سجدة تلاوة',
    versesWord: 'آيات',
    meccanLabel: 'مكية',
    medinanLabel: 'مدنية',
    offlineReadyLabel: 'متاح دون اتصال',
    networkCachedLabel: 'محفوظ من الشبكة',
    introThemesLabel: 'مقدمة ومحاور السورة: ',
    virtueLabel: 'الفضل والهداية: ',
    mushafTrHeading: 'ترجمات الصفحة',
    tafsirClassicalNote: 'تتوفر ترجمات الآيات بـ 6+ لغات (العربية والأردية والبنغالية والإنجليزية والهندية والتركية والإندونيسية)، وتتوفر 13 كتابًا للتفسير بالعربية والأردية والبنغالية والإنجليزية.',
    tajweedLibTitle: 'مكتبة علم التجويد والقراءات متعددة اللغات',
    tajweedLibSub: 'اقرأ متون الإمام ابن الجزري والجمزوري وشروح التجويد مباشرة واحفظها دون اتصال.',
    adabLibTitle: 'آداب التلاوة وفضائل القرآن الكريم',
    adabLibSub: 'اقرأ التبيان في آداب حملة القرآن للإمام النووي ومصادر القراءات.',
    loadingSurah: 'جاري تحميل السورة والترجمات...',
    loadingPage: 'جاري تحميل صفحة المصحف...',
  },
  hadithInner: {
    ...UR_INNER.hadithInner,
    byChapter: 'حسب الكتاب / الباب',
    byNumber: 'حسب رقم الحديث',
    goBtn: 'انتقال',
    arabicBtn: 'النص العربي',
    urduBtn: 'الترجمة الأردية',
    banglaBtn: 'الترجمة البنغالية',
    englishBtn: 'English',
    gradesBtn: 'درجة الحديث',
    saveBookOffline: 'حفظ الكتاب بدون إنترنت',
    loading: 'جاري تحميل الأحاديث الشريفة...',
    emptyChapter: 'لم يُعثر على أحاديث في هذا الباب.',
    copyBtn: 'نسخ',
    copiedBtn: 'تم النسخ',
    loadMore: 'عرض المزيد',
    remaining: 'متبقي',
    searchHeading: 'بحث الأحاديث بدون إنترنت',
    allBooks: 'جميع الكتب المحفوظة',
    openInReader: 'فتح في القارئ',
    savedHadiths: 'الأحاديث المحفوظة',
    noBookmarks: 'لا توجد إشارات مرجعية بعد.',
  },
};

const BN_INNER: InnerPortalLocale = {
  ...EN_INNER,
  prayers: {
    ...EN_INNER.prayers,
    fajr: 'ফজর',
    sunrise: 'সূর্যোদয়',
    ishraq: 'ইশরাক',
    dhuhr: 'যোহর',
    asr: 'আসর',
    maghrib: 'মাগরিব',
    isha: 'এশা',
    jummah: 'জুমআ',
    zawalForbidden: 'যাওয়াল (নিষিদ্ধ সময়)',
    sunsetForbidden: 'সূর্যাস্ত (নিষিদ্ধ সময়)',
    offlineAstroNote: '১০০% অফলাইন জ্যোতির্বৈজ্ঞানিক হিসাব (Adhan.js)',
    asrHanafi: 'আসর: হানাফী (দ্বিগুণ ছায়া)',
    asrMajority: 'আসর: জমহুর (একগুণ ছায়া)',
    useGps: 'আমার অবস্থান (GPS)',
    currentGps: 'বর্তমান GPS অবস্থান',
    fastingClockTitle: 'সাহরী, ইফতার ও নামাযের সময়সূচি',
    salahClockTitle: 'নামায ও নিষিদ্ধ ওয়াক্ত ক্যালকুলেটর',
    suhoorEnd: 'সাহরীর শেষ সময় (ফজর)',
    iftarTime: 'ইফতার (মাগরিব)',
    ishaTaraweeh: 'এশা ও তারাবীহ',
    tahajjudNight: 'রাতের শেষ তৃতীয়াংশ (তাহাজ্জুদ)',
  },
  homeExtra: {
    ...EN_INNER.homeExtra,
    dailyWisdom: 'দৈনিক বাণী',
    refresh: 'পরিবর্তন',
    editorialLabel: 'বিশেষ নিবন্ধ ও বিজ্ঞপ্তি',
    filterAll: 'সবগুলো',
    filterArticles: 'নিবন্ধ',
    filterBooks: 'গ্রন্থাবলি',
    filterNotices: 'ঘোষণা',
    addNotice: 'নতুন ঘোষণা',
    readNotice: 'বিস্তারিত পড়ুন',
    openTreatise: 'সম্পূর্ণ নিবন্ধ ও বই খুলুন →',
    publishNotice: 'হোমপেজে প্রকাশ করুন',
    close: 'বন্ধ করুন',
    openPortal: 'খুলুন',
    play: 'চালান (Play)',
    pause: 'বিরতি (Pause)',
    stop: 'বন্ধ (Stop)',
    load: 'লোড করুন',
    startRec: 'রেকর্ডিং শুরু করুন',
    stopRec: 'রেকর্ডিং থামান',
    recEmpty: 'কোনো রেকর্ডিং নেই — হিফয ও তাজবীদ অনুশীলনের জন্য রেকর্ড করুন।',
    qarisBadge: '১৬ কারী · পূর্ণ কুরআন ও মিডিয়া',
    mediaHint: 'সরাসরি দেখতে বা শুনতে যেকোনো YouTube, MP4 বা MP3 লিংক দিন',
    suiteLabel: 'কাসেমী ইকোসিস্টেম ৩৬০ সফটওয়্যার স্যুট',
  },
  portalCards: {
    quran: {
      kicker: 'কুরআন · তাজবীদ · আদব',
      title: 'কুরআন, তাফসীর ও তাজবীদ পোর্টাল',
      desc: '৬০৪ পৃষ্ঠার মুসহাফ, হিফয, ১৩টি তাফসীর (বাংলা ও উর্দু), তাজবীদ ও কুরআনের আদবের পূর্ণাঙ্গ নিবন্ধ ও বই।',
    },
    hadith: {
      kicker: 'হাদীস · তাবাকাত · উসূল',
      title: 'হাদীস, তাবাকাত ও উসূলে হাদীস',
      desc: 'সিহাহ সিত্তাহসহ ১১টি হাদীস গ্রন্থ, ইহ্ইয়া ও হুজ্জাতুল্লাহ এবং হাদীস, মুহাদ্দিসীন ও রাবীদের ১২ স্তরের তাবাকাত।',
    },
    salah: {
      kicker: '৪ ইমামের ফিকহ',
      title: 'নামায ও পবিত্রতা পোর্টাল',
      desc: 'ওযু, গোসল, তায়াম্মুম ও চার মাযহাবের দলিলসহ পূর্ণাঙ্গ নামায শিক্ষা ও সিজদায়ে সাহু।',
    },
    fasting: {
      kicker: '৪ ইমামের ফিকহ',
      title: 'রোযা, সাহরী ও ইতিকাফ পোর্টাল',
      desc: 'রোযার ফরয, কাযা, কাফফারা, ফিদইয়া, আধুনিক চিকিৎসা ও ইতিকাফের পূর্ণাঙ্গ মাসআলা।',
    },
    hajj: {
      kicker: 'মানাসিক ও যিয়ারত',
      title: 'হজ্জ ও উমরাহ গাইড',
      desc: 'ইহরাম, তাওয়াফ, সাঈ, আরাফাত, রমি ও যিয়ারতে মদীনার ধাপে ধাপে নির্দেশিকা।',
    },
    dars: {
      kicker: 'বেফাক ও দেওবন্দ নেসাব',
      title: 'দারসে নেযামী ও শরাহ পোর্টাল',
      desc: 'বেফাক ও দেওবন্দ নেসাবের ৮ বছর, ১৭টি তাখাসসুস এবং মূল আরবী মতনের সাথে উর্দু-বাংলা-আরবী শরাহ।',
    },
    science: {
      kicker: 'কুরআন ও বিজ্ঞান · কম্পিউটার',
      title: 'বিজ্ঞান ও প্রযুক্তি পোর্টাল',
      desc: 'কুরআন ও আধুনিক বিজ্ঞানের তুলনামূলক অধ্যয়ন, কম্পিউটার ও সাইবার নিরাপত্তা, ফলিত বিজ্ঞান ও অফলাইন নিবন্ধ।',
    },
    languages: {
      kicker: '৮টি ভাষা · কুরআনিক অভিধান',
      title: 'ভাষা শিক্ষা ও বহুভাষিক অভিধান',
      desc: 'আরবি, উর্দু, ইংরেজি, বাংলা, হিন্দি, তুর্কি, ইন্দোনেশীয় ও ফারসি শেখা, কুরআনিক রুট, অডিও ও ইংরেজি ডিকশনারি।',
    },
    health: {
      kicker: 'কুরআন-হাদীস · চিকিৎসা · সতর্কতা',
      title: 'স্বাস্থ্য ও পরিচ্ছন্নতা পোর্টাল',
      desc: 'প্রথমে কুরআন-হাদীস ও সাহাবায়ে কেরামের চিকিৎসা ও স্বাস্থ্যবিধি, অতঃপর হিকমত-আয়ুর্বেদ, হোমিওপ্যাথি ও অ্যালোপ্যাথি ও জরুরি সতর্কবার্তা।',
    },
    literature: {
      kicker: 'আরবী প্রথম · কবিতা · ই-রিডার',
      title: 'সাহিত্য, কবিতা, সমালোচনা, রম্য ও উপন্যাস',
      desc: 'আরবী, উর্দু, ইংরেজি, বাংলা ও হিন্দি সাহিত্য — ইতিহাস ও সমালোচনা, ব্যাখ্যাসহ কবিতা ও ছন্দ, রম্য, উপন্যাস ও স্মুথ 60fps অফলাইন PDF রিডার।',
    },
    calculators: {
      kicker: '৪ মাযহাব · জমি বণ্টন',
      title: 'মীরাস (উত্তরাধিকার) ও যাকাত ক্যালকুলেটর',
      desc: 'চার মাযহাব অনুযায়ী নির্ভুল ফারায়েয, বাংলাদেশ-ভারত-পাকিস্তানের জমি বণ্টন, যাকাত, উশর ও ফিতরা।',
    },
  },
  roadmapCards: {
    masajid: {
      title: 'মসজিদ ম্যানেজমেন্ট স্যুট',
      desc: 'নামাযের সময় ডিসপ্লে, ইমাম-মুয়াজ্জিন রুটিন ও স্বচ্ছ মসজিদ হিসাব ব্যবস্থা।',
    },
    madaris: {
      title: 'মাদরাসা ও দারুল ইফতা ERP',
      desc: 'ভর্তি, হাজিরা, হিফয ও দারসে নেযামী পরীক্ষা এবং ফতোয়া আর্কাইভ ব্যবস্থাপনা।',
    },
    education: {
      title: 'ইসলামিক শিক্ষা ও ই-লার্নিং',
      desc: 'বহুভাষিক অফলাইন গ্রন্থাগার, তাজবীদ অনুশীলন ও পাঠ্যক্রম প্ল্যাটফর্ম।',
    },
    security: {
      title: 'প্রাইভেসি ও সিকিউরিটি টুলস',
      desc: 'লোকাল-ফার্স্ট ডেটা সুরক্ষা ও প্রাতিষ্ঠানিক নিরাপদ ব্যাকআপ (শীঘ্রই আসছে)।',
    },
  },
  floatingPlayer: {
    title: 'কুরআন তেলাওয়াত প্লেয়ার',
    subtitle: 'সব পেজে ব্যাকগ্রাউন্ডে চলতে থাকবে',
    expandAria: 'ভাসমান কুরআন প্লেয়ার খুলুন',
    minimize: 'ছোট করুন',
    surahLabel: 'সূরা নির্বাচন করুন',
    reciterLabel: 'কারী নির্বাচন করুন (১৬ জন)',
    prevSurah: 'পূর্ববর্তী সূরা',
    nextSurah: 'পরবর্তী সূরা',
    play: 'চালান',
    pause: 'বিরতি',
    stop: 'বন্ধ',
    playingNow: 'তেলাওয়াত চলছে',
    pausedNow: 'বিরতি / প্রস্তুত',
    openAudioHub: 'অডিও হাব খুলুন',
  },
  fontStudio: {
    buttonShort: 'ফন্ট',
    title: 'কুরআন ও বাংলা-উর্দু ফন্ট স্টুডিও',
    subtitle: 'কুরআন-হাদীসের আরবী ফন্ট এবং উর্দু তাফসীর ও ব্রাউজার ফন্ট পরিবর্তন করুন',
    arabicLabel: 'কুরআন ও হাদীস আরবী ফন্ট',
    urduLabel: 'উর্দু তাফসীর ও অ্যাপ ফন্ট',
    resetDefault: 'ডিফল্ট',
    done: 'সংরক্ষণ করুন',
    quranTip: 'মুসহাফ, তাফসীর ও হাদীস পাঠে তাৎক্ষণিকভাবে প্রয়োগ হয়।',
  },
  quranInner: {
    ...EN_INNER.quranInner,
    juzHeading: '৩০ পারার পূর্ণাঙ্গ তালিকা ও হিফয প্রোগ্রেস ট্র্যাকার',
    juzSub: 'যেকোনো পারায় ক্লিক করে সরাসরি মুসহাফের সেই পৃষ্ঠা থেকে তেলাওয়াত বা হিফয শুরু করুন।',
    juzPrefix: 'পারা',
    pagesPrefix: 'পৃষ্ঠা',
    startsAt: 'শুরু',
    openInMushaf: 'মুসহাফে খুলুন',
    statusNone: 'পরিকল্পিত',
    statusReading: 'তেলাওয়াত চলছে',
    statusMemorizing: 'হিফয চলছে',
    statusMemorized: 'হিফয সম্পন্ন ✓',
    bookmarkNoteEmpty: 'এখনো কোনো বুকমার্ক সংরক্ষিত নেই।',
    searchTitle: 'অফলাইন কুরআন অনুসন্ধান (আরবী, বাংলা, উর্দু, ইংরেজি)',
    searchPlaceholder: 'উদাহরণ: رحمن, নামাজ, نماز অথবা mercy...',
    openPage: 'পৃষ্ঠা খুলুন',
    noMatches: 'কোনো মিল পাওয়া যায়নি — সম্পূর্ণ কুরআন অফলাইন ডাউনলোড করুন।',
    mushafMode: 'মুসহাফ পৃষ্ঠা',
    studyMode: 'আয়াতভিত্তিক পাঠ',
    scriptIndoPak: '১৫-লাইন হাফেযী',
    scriptMadani: 'উসমানী মাদানী',
    hifzNormal: 'সাধারণ',
    hifzBlur: 'ব্লার টেস্ট',
    hifzFirstWord: 'প্রথম শব্দ',
    reciteBtn: 'তেলাওয়াত',
    tafsirBtn: 'তাফসীর',
    prevPage: 'পূর্ববর্তী পৃষ্ঠা',
    nextPage: 'পরবর্তী পৃষ্ঠা',
    pageWord: 'পৃষ্ঠা',
    repeatWord: 'পুনরাবৃত্তি',
    speedWord: 'গতি',
    openMushafPage: 'মুসহাফ পৃষ্ঠা খুলুন:',
    saveTxt: 'সংরক্ষণ (TXT)',
    printPdf: 'প্রিন্ট / PDF',
    transUrdu: 'উর্দু অনুবাদ',
    transBangla: 'বাংলা অনুবাদ',
    transEnglish: 'English',
    transHindi: 'হিন্দি (हिन्दी)',
    transTurkish: 'তুর্কি (Türkçe)',
    transIndonesian: 'ইন্দোনেশীয় (ID)',
    inlineTafsirBtn: 'প্রতি আয়াতের নিচে সম্পূর্ণ তাফসীর',
    hifzStatusLabel: 'হিফয / পাঠ অবস্থা:',
    openFullWindow: 'পূর্ণ উইন্ডো',
    tafsirModalTitle: 'তাফসীরুল কুরআন',
    tafsirAllLabel: 'সব তাফসীর (১৩)',
    tafsirUnavailable: 'এই আয়াতের জন্য নির্বাচিত তাফসীর পাওয়া যায়নি।',
    tafsirModalUnavailable: 'এই তাফসীর গ্রন্থে এই আয়াতের আলাদা ব্যাখ্যা নেই; অনুগ্রহ করে নিকটবর্তী আয়াত বা অন্য তাফসীর দেখুন।',
    loadMoreAyahs: 'আরও আয়াত দেখুন',
    remainingAyahs: 'বাকি',
    fullscreenEnter: 'ফুল স্ক্রিন মুসহাফ',
    fullscreenExit: 'স্বাভাবিক মোড',
    bookmarkPageBtn: 'পৃষ্ঠা বুকমার্ক',
    bookmarkedPageBtn: 'পৃষ্ঠা সংরক্ষিত',
    saveFullQuranBtn: 'সম্পূর্ণ ৬০৪ পৃষ্ঠা অফলাইন সংরক্ষণ করুন',
    hifzBannerTip: 'হিফয পরীক্ষা চালু আছে: যেকোনো আয়াতে ক্লিক করে দেখুন বা লুকান।',
    hideAllAyahsBtn: 'সব আয়াত আবার লুকান',
    sajdaLabel: '۩ তিলাওয়াতের সিজদা',
    versesWord: 'আয়াত',
    meccanLabel: 'মক্কী সূরা',
    medinanLabel: 'মাদানী সূরা',
    offlineReadyLabel: 'অফলাইনে প্রস্তুত',
    networkCachedLabel: 'অনলাইন থেকে ক্যাশড',
    introThemesLabel: 'ভূমিকা ও মূল বিষয়বস্তু: ',
    virtueLabel: 'ফযীলত ও নির্দেশনা: ',
    mushafTrHeading: 'পৃষ্ঠার অনুবাদসমূহ',
    tafsirClassicalNote: 'আয়াতভিত্তিক অনুবাদ ৬+ ভাষায় (আরবী, বাংলা, উর্দু, ইংরেজি, হিন্দি, তুর্কি, ইন্দোনেশীয়) উপলব্ধ; এবং ১৩টি নির্ভরযোগ্য তাফসীর বাংলা, উর্দু, আরবী ও ইংরেজিতে রয়েছে।',
    tajweedLibTitle: 'ইলমে তাজবীদ ও কিরাআতের বহুভাষিক গ্রন্থাগার (আরবী, বাংলা, উর্দু, English, ফারসি)',
    tajweedLibSub: 'ইমাম ইবনুল জাযারী (রহ.), আল্লামা জামযূরী ও মাওলানা আশরাফ আলী থানভী (রহ.)-এর কিতাবসমূহ সরাসরি পড়ুন ও অফলাইনে সংরক্ষণ করুন।',
    adabLibTitle: 'তেলাওয়াতের আদব, ফাযায়েলে কুরআন ও মুসহাফের সম্মান',
    adabLibSub: 'ইমাম নববী (রহ.)-এর আত-তিবয়ান এবং তিলাওয়াতের আদব বিষয়ক নির্ভরযোগ্য গ্রন্থসমূহ পড়ুন।',
    loadingSurah: 'সূরা ও অনুবাদ লোড হচ্ছে...',
    loadingPage: 'মুসহাফের পৃষ্ঠা লোড হচ্ছে...',
  },
  hadithInner: {
    ...EN_INNER.hadithInner,
    byChapter: 'অধ্যায় / বাব অনুযায়ী',
    byNumber: 'হাদীস নম্বর অনুযায়ী',
    goBtn: 'যান',
    arabicBtn: 'আরবী মতন',
    urduBtn: 'উর্দু অনুবাদ',
    banglaBtn: 'বাংলা অনুবাদ',
    englishBtn: 'English',
    gradesBtn: 'হাদীসের মান',
    saveBookOffline: 'সম্পূর্ণ কিতাব অফলাইন করুন',
    loading: 'হাদীস লোড হচ্ছে...',
    copyBtn: 'কপি',
    copiedBtn: 'কপি হয়েছে',
    loadMore: 'আরও হাদীস দেখুন',
    remaining: 'বাকি',
  },
  darsInner: {
    ...EN_INNER.darsInner,
    syllabusSourceTitle: 'সূত্র ও জামাত ব্যবস্থা: ',
    yearPrefix: 'সাল',
    completedBtn: 'সম্পন্ন',
    markCompleteBtn: 'সম্পন্ন হিসেবে চিহ্নিত করুন',
    keyShuruhTitle: 'গুরুত্বপূর্ণ শরাহ ও হাশিয়া:',
    openInShuruhBtn: 'মতন ও শরাহ ভিউয়ারে পড়ুন',
    onlineArabicLibBtn: 'অনলাইন আরবী মাকতাবা',
    levelPrefix: 'স্তর',
    durationPrefix: 'মেয়াদ:',
  },
  calcInner: {
    cautionTitle: 'জরুরি ফিকহি সতর্কতা: ',
    cautionBody:
      'এই ক্যালকুলেটরটি প্রাথমিক শরয়ি হিসাব ও জমির পরিমাপ সহায়তার জন্য তৈরি। কোনো বাস্তব বণ্টন চূড়ান্ত করার আগে সকল জীবিত ওয়ারিশ, মৃতের ঋণ, স্ত্রীর বকেয়া মোহরানা, অসিয়ত এবং জমির আসল খতিয়ান যাচাই করে নির্ভরযোগ্য দারুল ইফতা বা মুফতির থেকে লিখিত ফতোয়া গ্রহণ করুন।',
    zakatTabBtn: 'যাকাত ক্যালকুলেটর (২.৫%)',
    ushrTabBtn: 'কৃষি ফসলের উশর (৫% / ১০%)',
    madhhabSelectLabel: 'মাযহাব নির্বাচন:',
    resetAllBtn: 'রিসেট করুন',
  },
};

const HI_INNER: InnerPortalLocale = {
  ...EN_INNER,
  prayers: {
    ...EN_INNER.prayers,
    fajr: 'फज्र',
    sunrise: 'सूर्योदय',
    ishraq: 'इशराक़',
    dhuhr: 'ज़ुहर',
    asr: 'अस्र',
    maghrib: 'मग़रिब',
    isha: 'इशा',
    jummah: 'जुमा',
    useGps: 'मेरा स्थान (GPS)',
    asrHanafi: 'अस्र: हनफ़ी',
    asrMajority: 'अस्र: जम्हूर',
  },
  homeExtra: {
    ...EN_INNER.homeExtra,
    dailyWisdom: 'आज की हिकमत',
    refresh: 'बदलें',
    filterAll: 'सभी',
    filterArticles: 'लेख',
    filterBooks: 'किताबें',
    filterNotices: 'सूचनाएं',
    addNotice: 'नई सूचना',
    readNotice: 'विस्तार से पढ़ें',
    close: 'बंद करें',
    play: 'सुनें (Play)',
    pause: 'रोकें (Pause)',
    stop: 'बंद (Stop)',
  },
  floatingPlayer: {
    ...EN_INNER.floatingPlayer,
    title: 'निरंतर क़ुरआन ऑडियो प्लेयर',
    subtitle: 'हर पेज पर बैकग्राउंड में चलता रहेगा',
    minimize: 'छोटा करें',
  },
  fontStudio: {
    ...EN_INNER.fontStudio,
    buttonShort: 'फ़ॉन्ट',
    title: 'क़ुरआन, हदीस और उर्दू फ़ॉन्ट स्टूडियो',
  },
  quranInner: {
    ...EN_INNER.quranInner,
    juzHeading: '30 पारे और हिफ़्ज़ प्रगति ट्रैकर',
    juzSub: 'सीधे मुसहफ़ का पृष्ठ खोलने के लिए किसी भी पारे पर टैप करें।',
    juzPrefix: 'पारा',
    pagesPrefix: 'पृष्ठ',
    startsAt: 'शुरुआत',
    openInMushaf: 'मुसहफ़ में खोलें',
    statusNone: 'योजनाबद्ध',
    statusReading: 'पठन जारी',
    statusMemorizing: 'हिफ़्ज़ जारी',
    statusMemorized: 'हिफ़्ज़ पूर्ण ✓',
    mushafMode: 'मुसहफ़ पृष्ठ',
    studyMode: 'आयत अध्ययन',
    scriptIndoPak: '15-लाइन इंडो-पाक',
    scriptMadani: 'उस्मानी मदनी',
    hifzNormal: 'सामान्य',
    hifzBlur: 'धुंधला टेस्ट',
    hifzFirstWord: 'पहला शब्द',
    reciteBtn: 'तिलावत',
    tafsirBtn: 'तफ़सीर',
    prevPage: 'पिछला पृष्ठ',
    nextPage: 'अगला पृष्ठ',
    pageWord: 'पृष्ठ',
    repeatWord: 'दोहराव',
    speedWord: 'गति',
    openMushafPage: 'मुसहफ़ पृष्ठ खोलें:',
    saveTxt: 'सहेजें (TXT)',
    printPdf: 'प्रिंट / PDF',
    transUrdu: 'उर्दू',
    transBangla: 'बंगाली',
    transEnglish: 'English',
    transHindi: 'हिन्दी अनुवाद',
    transTurkish: 'तुर्की (TR)',
    transIndonesian: 'इंडोनेशियाई (ID)',
    inlineTafsirBtn: 'हर आयत के नीचे पूरी तफ़सीर',
    hifzStatusLabel: 'हिफ़्ज़ / अध्ययन स्थिति:',
    openFullWindow: 'पूरी विंडो',
    tafsirModalTitle: 'क़ुरआन तफ़सीर',
    tafsirAllLabel: 'सभी तफ़सीर (13)',
    tafsirUnavailable: 'इस आयत के लिए चुनी गई तफ़सीर उपलब्ध नहीं है।',
    tafsirModalUnavailable: 'इस संस्करण में इस आयत की अलग व्याख्या सूचीबद्ध नहीं है; कृपया दूसरी तफ़सीर चुनें।',
    loadMoreAyahs: 'और आयतें दिखाएं',
    remainingAyahs: 'शेष',
    fullscreenEnter: 'फ़ुल स्क्रीन',
    fullscreenExit: 'सामान्य मोड',
    bookmarkPageBtn: 'पृष्ठ बुकमार्क',
    bookmarkedPageBtn: 'पृष्ठ सहेजा गया',
    saveFullQuranBtn: 'सभी 604 पृष्ठ ऑफ़लाइन सहेजें',
    hifzBannerTip: 'हिफ़्ज़ टेस्ट सक्रिय: देखने या छिपाने के लिए किसी भी आयत पर टैप करें।',
    hideAllAyahsBtn: 'सभी आयतें छिपाएं',
    sajdaLabel: '۩ सजदा तिलावत',
    versesWord: 'आयतें',
    meccanLabel: 'मक्की सूरत',
    medinanLabel: 'मदनी सूरत',
    offlineReadyLabel: 'ऑफ़लाइन तैयार',
    networkCachedLabel: 'नेटवर्क से सहेजा गया',
    introThemesLabel: 'परिचय व मुख्य विषय: ',
    virtueLabel: 'फ़ज़ीलत व मार्गदर्शन: ',
    mushafTrHeading: 'पृष्ठ अनुवाद',
    tafsirClassicalNote: 'आयत-दर-आयत क़ुरआन अनुवाद 6+ भाषाओं (अरबी, उर्दू, बंगाली, अंग्रेज़ी, हिन्दी, तुर्की, इंडोनेशियाई) में उपलब्ध हैं; 13 शास्त्रीय तफ़सीर ग्रंथ अरबी, उर्दू, बंगाली और अंग्रेज़ी में उपलब्ध हैं।',
    loadingSurah: 'सूरत और अनुवाद लोड हो रहे हैं...',
    loadingPage: 'मुसहफ़ पृष्ठ लोड हो रहा है...',
  },
  hadithInner: {
    ...EN_INNER.hadithInner,
    byChapter: 'अध्याय / किताब के अनुसार',
    byNumber: 'हदीस नंबर से',
    goBtn: 'खोलें',
    arabicBtn: 'अरबी पाठ',
    urduBtn: 'उर्दू अनुवाद',
    banglaBtn: 'बंगाली',
    englishBtn: 'English',
    gradesBtn: 'सनद दर्जा',
    saveBookOffline: 'किताब ऑफ़लाइन सहेजें',
    loading: 'हदीस लोड हो रही हैं...',
    copyBtn: 'कॉपी',
    copiedBtn: 'कॉपी हुआ',
    loadMore: 'और हदीस दिखाएं',
    remaining: 'शेष',
  },
};

const TR_INNER: InnerPortalLocale = {
  ...EN_INNER,
  prayers: {
    ...EN_INNER.prayers,
    fajr: 'İmsak / Sabah',
    sunrise: 'Güneş',
    ishraq: 'İşrak',
    dhuhr: 'Öğle',
    asr: 'İkindi',
    maghrib: 'Akşam',
    isha: 'Yatsı',
    jummah: 'Cuma',
    asrHanafi: 'İkindi: Hanefi',
    asrMajority: 'İkindi: Cumhur',
    useGps: 'Konumum (GPS)',
    fastingClockTitle: 'İmsak, İftar ve Namaz Vakitleri',
    salahClockTitle: 'Resmi Namaz ve Kerahat Vakitleri',
  },
  homeExtra: {
    ...EN_INNER.homeExtra,
    dailyWisdom: 'Günün Hikmeti',
    refresh: 'Yenile',
    filterAll: 'Tümü',
    filterArticles: 'Makaleler',
    filterBooks: 'Kitaplar',
    filterNotices: 'Duyurular',
    addNotice: 'Duyuru Ekle',
    readNotice: 'Detayı Oku',
    close: 'Kapat',
    play: 'Oynat',
    pause: 'Duraklat',
    stop: 'Durdur',
  },
  floatingPlayer: {
    ...EN_INNER.floatingPlayer,
    title: 'Sürekli Kur’an Dinleme',
    subtitle: 'Tüm sayfalarda arka planda devam eder',
    minimize: 'Küçült',
    surahLabel: 'Sure',
    reciterLabel: 'Kari (16 Okuyucu)',
  },
  fontStudio: {
    ...EN_INNER.fontStudio,
    buttonShort: 'Yazı Tipi',
    title: 'Kur’an ve Hat Yazı Tipi Stüdyosu',
    done: 'Uygula ve Kapat',
  },
  quranInner: {
    ...EN_INNER.quranInner,
    juzHeading: '30 Cüz Dizini ve Hıfz Takipçisi',
    juzSub: 'Doğrudan o sayfanın Mushaf görünümünü açmak için herhangi bir cüze tıklayın.',
    juzPrefix: 'Cüz',
    pagesPrefix: 'Sayfalar',
    startsAt: 'Başlangıç',
    openInMushaf: 'Mushaf’ta Aç',
    statusNone: 'Planlandı',
    statusReading: 'Okunuyor',
    statusMemorizing: 'Ezberleniyor',
    statusMemorized: 'Ezberlendi ✓',
    mushafMode: 'Mushaf Sayfası',
    studyMode: 'Ayet Çalışma Modu',
    scriptIndoPak: '15 Satır Hâfızî',
    scriptMadani: 'Osmânî Medenî',
    hifzNormal: 'Normal',
    hifzBlur: 'Bulanık Test',
    hifzFirstWord: 'İlk Kelime',
    reciteBtn: 'Dinle',
    tafsirBtn: 'Tefsir',
    prevPage: 'Önceki Sayfa',
    nextPage: 'Sonraki Sayfa',
    pageWord: 'Sayfa',
    repeatWord: 'Tekrar',
    speedWord: 'Hız',
    openMushafPage: 'Mushaf Sayfasını Aç:',
    saveTxt: 'Kaydet (TXT)',
    printPdf: 'Yazdır / PDF',
    transUrdu: 'Urduca',
    transBangla: 'Bengalce',
    transEnglish: 'English',
    transHindi: 'Hintçe (HI)',
    transTurkish: 'Türkçe Meal',
    transIndonesian: 'Endonezce (ID)',
    inlineTafsirBtn: 'Her Ayetin Altında Tam Tefsir',
    hifzStatusLabel: 'Hıfz / Çalışma Durumu:',
    openFullWindow: 'Tam Pencere',
    tafsirModalTitle: 'Kur’an Tefsiri',
    tafsirAllLabel: 'Tüm Tefsirler (13)',
    tafsirUnavailable: 'Bu ayet için seçili tefsir bulunamadı.',
    tafsirModalUnavailable: 'Bu tefsirde bu ayet için ayrı açıklama yer almıyor; yakın bir ayeti veya başka bir tefsiri seçin.',
    loadMoreAyahs: 'Daha Fazla Ayet Göster',
    remainingAyahs: 'kaldı',
    fullscreenEnter: 'Tam Ekran',
    fullscreenExit: 'Tam Ekrandan Çık',
    bookmarkPageBtn: 'Sayfayı Kaydet',
    bookmarkedPageBtn: 'Sayfa Kaydedildi',
    saveFullQuranBtn: '604 Sayfanın Tamamını Çevrimdışı Kaydet',
    hifzBannerTip: 'Hıfz Testi Etkin: Görmek veya gizlemek için herhangi bir ayete dokunun.',
    hideAllAyahsBtn: 'Tüm Ayetleri Gizle',
    sajdaLabel: '۩ Tilavet Secdesi',
    versesWord: 'Ayet',
    meccanLabel: 'Mekkî Sure',
    medinanLabel: 'Medenî Sure',
    offlineReadyLabel: 'Çevrimdışı Hazır',
    networkCachedLabel: 'Önbellekten Yüklendi',
    introThemesLabel: 'Sure Özeti ve Ana Konular: ',
    virtueLabel: 'Fazilet ve Mesaj: ',
    mushafTrHeading: 'Sayfa Mealleri',
    tafsirClassicalNote: 'Ayet mealleri 6+ dilde (Arapça, Urduca, Bengalce, İngilizce, Hintçe, Türkçe, Endonezce) sunulmaktadır; 13 klasik tefsir kitabı Arapça, Urduca, Bengalce ve İngilizce dillerindedir.',
    loadingSurah: 'Sure ve mealler yükleniyor...',
    loadingPage: 'Mushaf sayfası yükleniyor...',
  },
  hadithInner: {
    ...EN_INNER.hadithInner,
    byChapter: 'Bölüme / Kitaba Göre',
    byNumber: 'Hadis Numarasına Göre',
    goBtn: 'Git',
    arabicBtn: 'Arapça Metin',
    urduBtn: 'Urduca',
    banglaBtn: 'Bengalce',
    englishBtn: 'English',
    gradesBtn: 'Sened Derecesi',
    saveBookOffline: 'Kitabı Çevrimdışı Kaydet',
    loading: 'Hadisler yükleniyor...',
    copyBtn: 'Kopyala',
    copiedBtn: 'Kopyalandı',
    loadMore: 'Daha Fazla Hadis',
    remaining: 'kaldı',
  },
};

const ID_INNER: InnerPortalLocale = {
  ...EN_INNER,
  prayers: {
    ...EN_INNER.prayers,
    fajr: 'Subuh',
    sunrise: 'Terbit',
    ishraq: 'Isyraq',
    dhuhr: 'Dzuhur',
    asr: 'Ashar',
    maghrib: 'Maghrib',
    isha: 'Isya',
    jummah: 'Jumat',
    asrHanafi: 'Ashar: Hanafi',
    asrMajority: 'Ashar: Jumhur',
    useGps: 'Lokasi Saya (GPS)',
    fastingClockTitle: 'Jadwal Sahur, Berbuka & Shalat',
    salahClockTitle: 'Jadwal Shalat & Waktu Terlarang',
  },
  homeExtra: {
    ...EN_INNER.homeExtra,
    dailyWisdom: 'Hikmah Harian',
    refresh: 'Ganti',
    filterAll: 'Semua',
    filterArticles: 'Artikel',
    filterBooks: 'Kitab',
    filterNotices: 'Pengumuman',
    addNotice: 'Tambah Info',
    readNotice: 'Baca Detail',
    close: 'Tutup',
    play: 'Putar',
    pause: 'Jeda',
    stop: 'Berhenti',
  },
  floatingPlayer: {
    ...EN_INNER.floatingPlayer,
    title: 'Pemutar Murottal Global',
    subtitle: 'Tetap berputar di semua halaman',
    minimize: 'Perkecil',
    surahLabel: 'Surah',
    reciterLabel: 'Qari (16 Pilihan)',
  },
  fontStudio: {
    ...EN_INNER.fontStudio,
    buttonShort: 'Font',
    title: 'Pengaturan Font Al-Qur’an & Kitab',
    done: 'Terapkan',
  },
  quranInner: {
    ...EN_INNER.quranInner,
    juzHeading: 'Daftar 30 Juz & Pelacak Hafalan',
    juzSub: 'Ketuk juz mana saja untuk langsung membuka halaman Mushaf terkait.',
    juzPrefix: 'Juz',
    pagesPrefix: 'Halaman',
    startsAt: 'Dimulai di',
    openInMushaf: 'Buka di Mushaf',
    statusNone: 'Direncanakan',
    statusReading: 'Dibaca',
    statusMemorizing: 'Dihafal',
    statusMemorized: 'Hafal ✓',
    mushafMode: 'Halaman Mushaf',
    studyMode: 'Studi Per Ayat',
    scriptIndoPak: '15 Baris Indo-Pak',
    scriptMadani: 'Utsmani Madinah',
    hifzNormal: 'Normal',
    hifzBlur: 'Uji Samaran',
    hifzFirstWord: 'Kata Pertama',
    reciteBtn: 'Putar',
    tafsirBtn: 'Tafsir',
    prevPage: 'Halaman Seb.',
    nextPage: 'Halaman Ber.',
    pageWord: 'Hal.',
    repeatWord: 'Ulang',
    speedWord: 'Kecepatan',
    openMushafPage: 'Buka Mushaf Hal.',
    saveTxt: 'Simpan (TXT)',
    printPdf: 'Cetak / PDF',
    transUrdu: 'Urdu',
    transBangla: 'Bangla',
    transEnglish: 'English',
    transHindi: 'Hindi (HI)',
    transTurkish: 'Turki (TR)',
    transIndonesian: 'Terjemahan Indonesia',
    inlineTafsirBtn: 'Tafsir Lengkap di Bawah Setiap Ayat',
    hifzStatusLabel: 'Status Hafalan / Bacaan:',
    openFullWindow: 'Jendela Penuh',
    tafsirModalTitle: 'Tafsir Al-Qur’an',
    tafsirAllLabel: 'Semua Tafsir (13)',
    tafsirUnavailable: 'Tafsir yang dipilih tidak tersedia untuk ayat ini.',
    tafsirModalUnavailable: 'Penjelasan terpisah untuk ayat ini tidak tercantum; silakan pilih ayat terdekat atau kitab tafsir lain.',
    loadMoreAyahs: 'Tampilkan Ayat Lainnya',
    remainingAyahs: 'tersisa',
    fullscreenEnter: 'Layar Penuh',
    fullscreenExit: 'Keluar Layar Penuh',
    bookmarkPageBtn: 'Tandai Halaman',
    bookmarkedPageBtn: 'Halaman Ditandai',
    saveFullQuranBtn: 'Simpan Semua 604 Halaman Offline',
    hifzBannerTip: 'Uji Hafalan Aktif: Ketuk ayat mana saja untuk menampilkan atau menyembunyikan.',
    hideAllAyahsBtn: 'Sembunyikan Semua Ayat',
    sajdaLabel: '۩ Ayat Sajdah',
    versesWord: 'Ayat',
    meccanLabel: 'Surah Makkiyah',
    medinanLabel: 'Surah Madaniyah',
    offlineReadyLabel: 'Siap Offline',
    networkCachedLabel: 'Tersimpan dari Jaringan',
    introThemesLabel: 'Pengantar & Tema Utama: ',
    virtueLabel: 'Keutamaan & Hikmah: ',
    mushafTrHeading: 'Terjemahan Halaman',
    tafsirClassicalNote: 'Terjemahan ayat tersedia dalam 6+ bahasa (Arab, Urdu, Bangla, Inggris, Hindi, Turki, Indonesia); 13 kitab tafsir klasik tersedia dalam bahasa Arab, Urdu, Bangla & Inggris.',
    loadingSurah: 'Memuat Surah & terjemahan...',
    loadingPage: 'Memuat halaman Mushaf...',
  },
  hadithInner: {
    ...EN_INNER.hadithInner,
    byChapter: 'Per Bab / Kitab',
    byNumber: 'Nomor Hadits',
    goBtn: 'Buka',
    arabicBtn: 'Teks Arab',
    urduBtn: 'Urdu',
    banglaBtn: 'Bangla',
    englishBtn: 'English',
    gradesBtn: 'Derajat Sanad',
    saveBookOffline: 'Simpan Kitab Offline',
    loading: 'Memuat hadits mulia...',
    copyBtn: 'Salin',
    copiedBtn: 'Tersalin',
    loadMore: 'Muat Hadits Lainnya',
    remaining: 'tersisa',
  },
};

const INNER_MAP: Record<InnerLangBucket, InnerPortalLocale> = {
  en: EN_INNER,
  ur: UR_INNER,
  ar: AR_INNER,
  bn: BN_INNER,
  hi: HI_INNER,
  tr: TR_INNER,
  id: ID_INNER,
};

export function getInnerLocale(lang: UiLang): InnerPortalLocale {
  return INNER_MAP[resolveInnerLangBucket(lang)];
}
