import { startTransition, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Download, HardDrive, Menu, Type, WifiOff, X } from 'lucide-react';
import { CalculatorsPortal } from './components/calculators/CalculatorsPortal';
import { DarsNizamiPortal } from './components/dars/DarsNizamiPortal';
import { FastingPortal } from './components/fiqh/FastingPortal';
import { HajjPortal } from './components/fiqh/HajjPortal';
import { SalahPortal } from './components/fiqh/SalahPortal';
import { HadithHub, HadithTab } from './components/hadith/HadithHub';
import { CosmicTopBar } from './components/home/CosmicTopBar';
import { EcosystemHomeView, PortalTarget } from './components/home/EcosystemHomeView';
import { OfflineLibraryModal } from './components/quran/OfflineLibraryModal';
import { QuranHub, ReadingTheme, WorkspaceTab } from './components/quran/QuranHub';
import {
  LanguagesDictionaryPortal,
  LanguagesTab,
} from './components/languages/LanguagesDictionaryPortal';
import { HealthHygienePortal, HealthTab } from './components/health/HealthHygienePortal';
import { LiteraturePortal, LiteratureTab } from './components/literature/LiteraturePortal';
import { SciencePortal, ScienceTab } from './components/science/SciencePortal';
import { FloatingQuranPlayer } from './components/shared/FloatingQuranPlayer';
import { FontStudioControls } from './components/shared/FontStudioPopover';
import {
  ALL_LANGUAGE_CODES,
  CITY_PRESETS,
  CORE_LANGUAGE_OPTIONS,
  MORE_LANGUAGE_OPTIONS,
  STREAM_RECITERS,
  UiLang,
  computeCityPrayerTimes,
  getLocalizedHomeStrings,
  isRtlLang,
} from './data/ecosystemHomeData';
import {
  QURAN_FONT_STORAGE_KEY,
  QuranArabicFontId,
  URDU_FONT_STORAGE_KEY,
  UrduReadingFontId,
  getQuranFontPreset,
  getUrduFontPreset,
} from './data/fontPresets';
import { getInnerLocale, resolveInnerLangBucket } from './data/innerPortalLocales';
import { getPortalLocale } from './data/portalLocales';
import { useOnlineStatus, usePWAInstall } from './hooks/usePWA';

type HubSectionId = PortalTarget;
type FontScaleMode = 'small' | 'normal' | 'large';
type HomeSubAnchor =
  | 'top'
  | 'bulletin-section'
  | 'prayer-section'
  | 'audio-hub'
  | 'currency-section'
  | 'universal-search'
  | 'section-ecosystem'
  | 'founder-section';

interface NavDropdownChild {
  label: string;
  section: HubSectionId;
  anchor?: HomeSubAnchor;
  subTab?: string;
}

interface NavGroupConfig {
  key: string;
  label: string;
  section: HubSectionId;
  anchor?: HomeSubAnchor;
  goldHighlight?: boolean;
  isActive: boolean;
  children?: NavDropdownChild[];
}

export default function App() {
  const [activeSection, setActiveSection] = useState<HubSectionId>('home');
  const [homeAnchor, setHomeAnchor] = useState<HomeSubAnchor>('top');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [quranInitialTab, setQuranInitialTab] = useState<WorkspaceTab | undefined>(undefined);
  const [hadithInitialTab, setHadithInitialTab] = useState<HadithTab | undefined>(undefined);
  const [scienceInitialTab, setScienceInitialTab] = useState<ScienceTab | undefined>(undefined);
  const [languagesInitialTab, setLanguagesInitialTab] = useState<LanguagesTab | undefined>(
    undefined
  );
  const [healthInitialTab, setHealthInitialTab] = useState<HealthTab | undefined>(undefined);
  const [literatureInitialTab, setLiteratureInitialTab] = useState<LiteratureTab | undefined>(
    undefined
  );

  const [uiLang, setUiLang] = useState<UiLang>(() => {
    const saved = localStorage.getItem('qasmi_ui_lang') as UiLang | null;
    return saved && ALL_LANGUAGE_CODES.includes(saved) ? saved : 'en';
  });

  const [fontScale, setFontScale] = useState<FontScaleMode>(() => {
    const saved = localStorage.getItem('qasmi_font_scale');
    return saved === 'small' || saved === 'large' ? saved : 'normal';
  });

  const [selectedCityId, setSelectedCityId] = useState<string>(() => {
    return localStorage.getItem('qasmi_prayer_city') || 'madinat-zayed';
  });

  const [asrSchool, setAsrSchool] = useState<'hanafi' | 'shafii'>(() => {
    return localStorage.getItem('qasmi_asr_school') === 'shafii' ? 'shafii' : 'hanafi';
  });

  const [customCoords, setCustomCoords] = useState<{
    lat: number;
    lng: number;
    label: string;
  } | null>(null);

  const [theme, setTheme] = useState<ReadingTheme>(() => {
    const saved = localStorage.getItem('qasmi_reading_theme');
    return saved === 'parchment' || saved === 'paper' ? saved : 'night';
  });
  const [openOfflineModal, setOpenOfflineModal] = useState(false);
  const [offlineDataVersion, setOfflineDataVersion] = useState(0);
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [fontMenuOpen, setFontMenuOpen] = useState(false);
  const [openNavKey, setOpenNavKey] = useState<string | null>(null);
  const [suppressedNavKey, setSuppressedNavKey] = useState<string | null>(null);
  const [openMobileGroupKey, setOpenMobileGroupKey] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  // Typography / Script customization (Quran Arabic, Hadith, & Browser-wide Urdu)
  const [quranFontId, setQuranFontId] = useState<QuranArabicFontId>(() => {
    const saved = localStorage.getItem(QURAN_FONT_STORAGE_KEY) as QuranArabicFontId | null;
    return getQuranFontPreset(saved).id;
  });
  const [urduFontId, setUrduFontId] = useState<UrduReadingFontId>(() => {
    const saved = localStorage.getItem(URDU_FONT_STORAGE_KEY) as UrduReadingFontId | null;
    return getUrduFontPreset(saved).id;
  });

  // Persistent Global Quran Audio Player State (continues across all portals)
  const globalAudioRef = useRef<HTMLAudioElement | null>(null);
  const [streamSurah, setStreamSurah] = useState<number>(1);
  const [streamReciter, setStreamReciter] = useState<string>(STREAM_RECITERS[0].id);
  const [isStreamPlaying, setIsStreamPlaying] = useState<boolean>(false);
  const [streamError, setStreamError] = useState<string | null>(null);

  const isOnline = useOnlineStatus();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

  useEffect(() => {
    localStorage.setItem('qasmi_reading_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('qasmi_ui_lang', uiLang);
    document.documentElement.lang = uiLang;
    document.documentElement.dir = isRtlLang(uiLang) ? 'rtl' : 'ltr';
  }, [uiLang]);

  useEffect(() => {
    localStorage.setItem(QURAN_FONT_STORAGE_KEY, quranFontId);
    const preset = getQuranFontPreset(quranFontId);
    if (quranFontId === 'auto' || !preset.cssFamily) {
      document.documentElement.style.removeProperty('--font-arabic-script');
    } else {
      document.documentElement.style.setProperty('--font-arabic-script', preset.cssFamily);
    }
  }, [quranFontId]);

  useEffect(() => {
    localStorage.setItem(URDU_FONT_STORAGE_KEY, urduFontId);
    const preset = getUrduFontPreset(urduFontId);
    document.documentElement.style.setProperty('--font-urdu-app', preset.cssFamily);
  }, [urduFontId]);

  useEffect(() => {
    localStorage.setItem('qasmi_font_scale', fontScale);
    const rootSize =
      fontScale === 'large' ? '18px' : fontScale === 'small' ? '14.5px' : '16px';
    document.documentElement.style.fontSize = rootSize;
  }, [fontScale]);

  useEffect(() => {
    localStorage.setItem('qasmi_prayer_city', selectedCityId);
  }, [selectedCityId]);

  useEffect(() => {
    localStorage.setItem('qasmi_asr_school', asrSchool);
  }, [asrSchool]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenNavKey(null);
        setFontMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenNavKey(null);
        setFontMenuOpen(false);
        setMobileMenuOpen(false);
        setShowIOSGuide(false);
        setOpenOfflineModal(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside, { passive: true });
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const buildSurahMp3Url = (surah: number, reciterId: string): string => {
    const reciterObj =
      STREAM_RECITERS.find(r => r.id === reciterId) || STREAM_RECITERS[0];
    return `${reciterObj.baseUrl}/${String(surah).padStart(3, '0')}.mp3`;
  };

  const langBucket = resolveInnerLangBucket(uiLang);

  const startSurahStream = (surah = streamSurah, reciter = streamReciter) => {
    const el = globalAudioRef.current;
    if (!el) return;
    setStreamError(null);
    el.src = buildSurahMp3Url(surah, reciter);
    el.play()
      .then(() => setIsStreamPlaying(true))
      .catch(() => {
        setIsStreamPlaying(false);
        setStreamError(
          langBucket === 'ur'
            ? 'آڈیو چلانے کے لیے انٹرنیٹ کنکشن درکار ہے یا منتخب سرور عارضی مصروف ہے۔'
            : langBucket === 'ar'
            ? 'يلزم الاتصال بالإنترنت لتشغيل التلاوة أو جرّب قارئًا آخر.'
            : langBucket === 'bn'
            ? 'তেলাওয়াত চালাতে ইন্টারনেট সংযোগ প্রয়োজন অথবা অন্য কারী নির্বাচন করুন।'
            : 'Internet connection required to stream recitation, or try another Qari.'
        );
      });
  };

  const handleSelectStreamSurah = (nextSurah: number) => {
    const bounded = Math.max(1, Math.min(114, nextSurah));
    setStreamSurah(bounded);
    if (isStreamPlaying) startSurahStream(bounded, streamReciter);
  };

  const handleSelectStreamReciter = (nextReciter: string) => {
    setStreamReciter(nextReciter);
    if (isStreamPlaying) startSurahStream(streamSurah, nextReciter);
  };

  const toggleStreamPlay = () => {
    const el = globalAudioRef.current;
    if (!el) return;
    if (isStreamPlaying) {
      el.pause();
      setIsStreamPlaying(false);
    } else if (el.src) {
      el.play()
        .then(() => setIsStreamPlaying(true))
        .catch(() => startSurahStream());
    } else {
      startSurahStream();
    }
  };

  const stopStream = () => {
    const el = globalAudioRef.current;
    if (!el) return;
    el.pause();
    el.currentTime = 0;
    setIsStreamPlaying(false);
  };

  const activeCity = useMemo(
    () => CITY_PRESETS.find(c => c.id === selectedCityId) || CITY_PRESETS[0],
    [selectedCityId]
  );

  const prayerSchedule = useMemo(() => {
    if (customCoords) {
      return computeCityPrayerTimes(
        customCoords.lat,
        customCoords.lng,
        activeCity.method,
        asrSchool
      );
    }
    return computeCityPrayerTimes(
      activeCity.lat,
      activeCity.lng,
      activeCity.method,
      asrSchool,
      new Date(),
      activeCity.timeZone
    );
  }, [activeCity, asrSchool, customCoords]);

  const themeClass =
    theme === 'parchment'
      ? 'theme-parchment'
      : theme === 'paper'
      ? 'theme-paper'
      : 'theme-night';

  const strings = getLocalizedHomeStrings(uiLang);
  const loc = getPortalLocale(uiLang);
  const innerLoc = getInnerLocale(uiLang);

  const navigateToSection = (
    section: HubSectionId,
    anchor: HomeSubAnchor = 'top',
    subTab?: string
  ) => {
    setOpenNavKey(null);
    setSuppressedNavKey(null);
    setFontMenuOpen(false);
    setMobileMenuOpen(false);
    setOpenOfflineModal(false);

    startTransition(() => {
      if (section === 'quran') {
        setQuranInitialTab((subTab as WorkspaceTab | undefined) || 'mushaf');
      } else if (section === 'hadith') {
        setHadithInitialTab((subTab as HadithTab | undefined) || 'reader');
      } else if (section === 'science') {
        setScienceInitialTab((subTab as ScienceTab | undefined) || 'all');
      } else if (section === 'languages') {
        setLanguagesInitialTab((subTab as LanguagesTab | undefined) || 'dictionary');
      } else if (section === 'health') {
        setHealthInitialTab((subTab as HealthTab | undefined) || 'all');
      } else if (section === 'literature') {
        setLiteratureInitialTab((subTab as LiteratureTab | undefined) || 'all');
      }

      setActiveSection(section);
      setHomeAnchor(section === 'home' ? anchor : 'top');
    });

    if (section === 'home' && anchor !== 'top') {
      window.setTimeout(() => {
        document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const navGroups: NavGroupConfig[] = [
    {
      key: 'bulletin',
      label: loc.navExtra.articles,
      section: 'home',
      anchor: 'bulletin-section',
      isActive: activeSection === 'home' && homeAnchor === 'bulletin-section',
    },
    {
      key: 'prayer',
      label: strings.nav.prayer,
      section: 'home',
      anchor: 'prayer-section',
      isActive: activeSection === 'home' && homeAnchor === 'prayer-section',
    },
    {
      key: 'quran',
      label: strings.nav.quran,
      section: 'quran',
      isActive: activeSection === 'quran',
      children: [
        {
          label: loc.navExtra.mushafTafsirs,
          section: 'quran',
          subTab: 'mushaf',
        },
        {
          label: loc.navExtra.tajweedUsul,
          section: 'quran',
          subTab: 'tajweed',
        },
        {
          label: loc.navExtra.adabQuran,
          section: 'quran',
          subTab: 'adab-quran',
        },
        {
          label: loc.navExtra.recitationMedia,
          section: 'home',
          anchor: 'audio-hub',
        },
      ],
    },
    {
      key: 'hadith',
      label: strings.nav.hadith,
      section: 'hadith',
      isActive: activeSection === 'hadith',
      children: [
        {
          label: loc.navExtra.hadithCollections,
          section: 'hadith',
          subTab: 'reader',
        },
        {
          label: loc.navExtra.usulTabaqat,
          section: 'hadith',
          subTab: 'usul',
        },
        {
          label: loc.navExtra.audioVideoPlayer,
          section: 'home',
          anchor: 'audio-hub',
        },
      ],
    },
    {
      key: 'salah',
      label: strings.nav.salah,
      section: 'salah',
      isActive: activeSection === 'salah',
    },
    {
      key: 'fasting',
      label: strings.nav.fasting,
      section: 'fasting',
      isActive: activeSection === 'fasting',
    },
    {
      key: 'hajj',
      label: strings.nav.hajj,
      section: 'hajj',
      isActive: activeSection === 'hajj',
    },
    {
      key: 'dars',
      label: strings.nav.dars,
      section: 'dars',
      isActive: activeSection === 'dars',
    },
    {
      key: 'science',
      label: strings.nav.science,
      section: 'science',
      isActive: activeSection === 'science',
      children: [
        {
          label: loc.navExtra.quranScience,
          section: 'science',
          subTab: 'quran-science',
        },
        {
          label: loc.navExtra.computerTech,
          section: 'science',
          subTab: 'computer-tech',
        },
        {
          label: loc.navExtra.appliedScience,
          section: 'science',
          subTab: 'applied-science',
        },
        {
          label: loc.navExtra.offlineScience,
          section: 'science',
          subTab: 'offline',
        },
      ],
    },
    {
      key: 'languages',
      label: strings.nav.languages,
      section: 'languages',
      isActive: activeSection === 'languages',
      children: [
        {
          label: loc.navExtra.dictionaryLexicon,
          section: 'languages',
          subTab: 'dictionary',
        },
        {
          label: loc.navExtra.languageStudio,
          section: 'languages',
          subTab: 'learn-languages',
        },
        {
          label: loc.navExtra.quranicRoots,
          section: 'languages',
          subTab: 'quran-roots',
        },
      ],
    },
    {
      key: 'health',
      label: strings.nav.health,
      section: 'health',
      isActive: activeSection === 'health',
      children: [
        {
          label: loc.navExtra.healthQuranHadith,
          section: 'health',
          subTab: 'quran-hadith',
        },
        {
          label: loc.navExtra.healthHikmahAyurveda,
          section: 'health',
          subTab: 'hikmah-ayurveda',
        },
        {
          label: loc.navExtra.healthHomeopathy,
          section: 'health',
          subTab: 'homeopathy',
        },
        {
          label: loc.navExtra.healthAllopathy,
          section: 'health',
          subTab: 'allopathy',
        },
        {
          label: loc.navExtra.healthOffline,
          section: 'health',
          subTab: 'offline',
        },
      ],
    },
    {
      key: 'literature',
      label: strings.nav.literature,
      section: 'literature',
      isActive: activeSection === 'literature',
      children: [
        {
          label: loc.navExtra.litHistoryCriticism,
          section: 'literature',
          subTab: 'history-criticism',
        },
        {
          label: loc.navExtra.litPoetrySharh,
          section: 'literature',
          subTab: 'poetry-sharh',
        },
        {
          label: loc.navExtra.litSatireHumor,
          section: 'literature',
          subTab: 'satire-humor',
        },
        {
          label: loc.navExtra.litNovels,
          section: 'literature',
          subTab: 'novels',
        },
        {
          label: loc.navExtra.litSmoothReader,
          section: 'literature',
          subTab: 'ereader',
        },
        {
          label: loc.navExtra.litOffline,
          section: 'literature',
          subTab: 'offline',
        },
      ],
    },
    {
      key: 'calculators',
      label: strings.nav.calculators,
      section: 'calculators',
      isActive: activeSection === 'calculators',
      children: [
        {
          label: loc.navExtra.inheritanceZakat,
          section: 'calculators',
        },
        {
          label: loc.navExtra.currencyConverter,
          section: 'home',
          anchor: 'currency-section',
        },
      ],
    },
    {
      key: 'search',
      label: strings.nav.search,
      section: 'home',
      anchor: 'universal-search',
      isActive: activeSection === 'home' && homeAnchor === 'universal-search',
    },
    {
      key: 'founder',
      label: strings.nav.ecosystem,
      section: 'home',
      anchor: 'founder-section',
      goldHighlight: true,
      isActive:
        activeSection === 'home' &&
        (homeAnchor === 'founder-section' || homeAnchor === 'section-ecosystem'),
      children: [
        {
          label: loc.navExtra.founderBio,
          section: 'home',
          anchor: 'founder-section',
        },
        {
          label: loc.navExtra.ecosystemRoadmap,
          section: 'home',
          anchor: 'section-ecosystem',
        },
      ],
    },
  ];

  return (
    <div className={`${themeClass} circuit-bg min-h-screen bg-[var(--canvas)] text-[var(--ink)] flex flex-col relative`}>
      {/* Persistent Global Audio Element (survives portal navigation) */}
      <audio
        ref={globalAudioRef}
        onEnded={() => {
          if (streamSurah < 114) {
            const next = streamSurah + 1;
            setStreamSurah(next);
            startSurahStream(next, streamReciter);
          } else {
            setIsStreamPlaying(false);
          }
        }}
        onError={() => {
          setIsStreamPlaying(false);
          setStreamError(
            langBucket === 'ur'
              ? 'آڈیو فائل لوڈ کرنے میں رکاوٹ — انٹرنیٹ چیک کریں یا دوسرا قاری منتخب کریں۔'
              : langBucket === 'ar'
              ? 'تعذر تحميل الصوت — تحقق من الاتصال أو جرّب قارئًا آخر.'
              : 'Unable to load audio stream — check connection or try another Qari.'
          );
        }}
        preload="none"
      />

      {/* Non-sticky Devotional Invocations + Hijri/Clock/Suhoor-Iftar Circuit Strip */}
      <CosmicTopBar
        uiLang={uiLang}
        suhoorTime={prayerSchedule.fajr}
        iftarTime={prayerSchedule.maghrib}
      />

      {/* Sticky Floating Golden-Glow Rounded Pill Header */}
      <header
        ref={headerRef}
        id="siteHeader"
        className="sticky top-0 z-50 py-2 sm:py-2.5 px-2.5 sm:px-4 bg-[var(--canvas)]/95 no-print"
      >
        <div className="max-w-6xl mx-auto header-nav-pill">
          {/* Top Brand + Controls Row */}
          <div className="flex items-center justify-between gap-2 sm:gap-3 flex-wrap">
            {/* Brand Wordmark + Gradient Ring Logo */}
            <button
              type="button"
              onClick={() => navigateToSection('home', 'top')}
              className="flex items-center gap-2 sm:gap-3 shrink-0 text-start"
            >
              <div className="header-logo-container">
                <div className="logo-inner-ring">
                  <img
                    src="/logo.png"
                    alt="Qasmi Ecosystem 360 Logo"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-display font-extrabold text-[11px] sm:text-base tracking-wide gold-text whitespace-nowrap">
                  QASMI ECOSYSTEM 360
                </span>
                <span className="text-[9px] sm:text-xs text-[var(--emerald-ink)] font-bold tracking-wider whitespace-nowrap">
                  &amp; ISLAMIC HUB
                </span>
              </div>
            </button>

            {/* Controls: Mobile Menu Button, A+ / A / A-, 20-Language Selector, PWA Install & Offline Library */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 flex-wrap">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(prev => !prev)}
                className="lg:hidden inline-flex items-center gap-1 px-2 py-1 rounded-full border border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent)] text-[11px] font-bold whitespace-nowrap"
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
                <span>{loc.common.menu}</span>
              </button>

              {/* A+ | A | A- Font Scale Pill */}
              <div
                role="group"
                aria-label="Font size"
                className="hidden sm:flex items-center lang-pill rounded-full px-1.5 py-0.5 text-[11px] font-bold"
              >
                <button
                  type="button"
                  onClick={() => setFontScale('large')}
                  className={`px-1.5 py-0.5 rounded-full transition-colors ${
                    fontScale === 'large' ? 'text-[var(--accent)] underline' : 'hover:text-[var(--accent)]'
                  }`}
                >
                  A+
                </button>
                <button
                  type="button"
                  onClick={() => setFontScale('normal')}
                  className={`px-1.5 py-0.5 border-x border-white/10 transition-colors ${
                    fontScale === 'normal' ? 'text-[var(--accent)] underline' : 'hover:text-[var(--accent)]'
                  }`}
                >
                  A
                </button>
                <button
                  type="button"
                  onClick={() => setFontScale('small')}
                  className={`px-1.5 py-0.5 rounded-full transition-colors ${
                    fontScale === 'small' ? 'text-[var(--accent)] underline' : 'hover:text-[var(--accent)]'
                  }`}
                >
                  A-
                </button>
              </div>

              {/* Font Studio Popover Button (Quran, Hadith & Browser Urdu Fonts) */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setFontMenuOpen(prev => !prev)}
                  className={`lang-pill rounded-full py-1 sm:py-1.5 px-2 sm:px-2.5 text-[11px] sm:text-xs font-bold flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors ${
                    fontMenuOpen
                      ? 'border-[var(--accent)] text-[var(--accent)]'
                      : 'hover:border-[var(--accent)] hover:text-[var(--accent)]'
                  }`}
                  aria-expanded={fontMenuOpen}
                  title={innerLoc.fontStudio.title}
                >
                  <Type className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span className="hidden sm:inline">{innerLoc.fontStudio.buttonShort}</span>
                </button>

                {fontMenuOpen && (
                  <div className="absolute end-0 top-full mt-2 w-[min(calc(100vw-2rem),21rem)] rounded-2xl border border-[var(--accent)]/50 bg-[var(--surface)] p-4 shadow-2xl z-60">
                    <FontStudioControls
                      uiLang={uiLang}
                      quranFontId={quranFontId}
                      urduFontId={urduFontId}
                      onQuranFontChange={setQuranFontId}
                      onUrduFontChange={setUrduFontId}
                      onClose={() => setFontMenuOpen(false)}
                    />
                  </div>
                )}
              </div>

              {/* 20-Language Selector (10 Core + 10 More) */}
              <select
                aria-label="Interface Language"
                value={uiLang}
                onChange={e => setUiLang(e.target.value as UiLang)}
                className="lang-pill text-[11px] sm:text-xs rounded-full py-1 sm:py-1.5 px-2 sm:px-2.5 outline-none cursor-pointer font-bold whitespace-nowrap shrink-0 max-w-[140px] sm:max-w-none"
              >
                <optgroup label="Core (10 Languages)">
                  {CORE_LANGUAGE_OPTIONS.map(opt => (
                    <option key={opt.code} value={opt.code}>
                      {opt.label}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="More Global & Regional (10)">
                  {MORE_LANGUAGE_OPTIONS.map(opt => (
                    <option key={opt.code} value={opt.code}>
                      {opt.label}
                    </option>
                  ))}
                </optgroup>
              </select>

              {!isInstalled && isInstallable && (
                <button
                  type="button"
                  onClick={install}
                  className="hidden sm:inline-flex px-2.5 py-1.5 rounded-full lang-pill text-xs font-medium hover:border-[var(--accent)] items-center gap-1 whitespace-nowrap shrink-0"
                >
                  <Download className="w-3.5 h-3.5 text-[var(--accent)]" />
                </button>
              )}
              {!isInstalled && !isInstallable && isIOS && (
                <button
                  type="button"
                  aria-expanded={showIOSGuide}
                  onClick={() => setShowIOSGuide(prev => !prev)}
                  className={`hidden sm:inline-flex px-2.5 py-1.5 rounded-full lang-pill text-xs font-medium whitespace-nowrap shrink-0 ${
                    showIOSGuide ? 'border-[var(--accent)] text-[var(--accent)]' : ''
                  }`}
                >
                  iOS
                </button>
              )}

              <button
                type="button"
                aria-expanded={openOfflineModal}
                onClick={() => {
                  setOpenNavKey(null);
                  setFontMenuOpen(false);
                  setMobileMenuOpen(false);
                  setOpenOfflineModal(prev => !prev);
                }}
                className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs font-bold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                  openOfflineModal
                    ? 'border border-[var(--accent)] bg-[var(--surface)] text-[var(--accent)] ring-2 ring-[var(--accent)]/50'
                    : 'bg-[var(--accent)] text-[#0A0F1D] hover:opacity-90'
                }`}
                title={openOfflineModal ? innerLoc.homeExtra.close : loc.common.offlineLibrary}
              >
                {openOfflineModal ? (
                  <X className="w-3.5 h-3.5" />
                ) : (
                  <HardDrive className="w-3.5 h-3.5" />
                )}
                <span className="hidden sm:inline">
                  {openOfflineModal ? innerLoc.homeExtra.close : loc.common.offlineBadge}
                </span>
              </button>
            </div>
          </div>

          {/* Desktop Centered Dropdown Navigation Row */}
          <nav
            aria-label="Main Portal Navigation"
            className="hidden lg:flex flex-wrap justify-center items-center gap-1 pt-2 mt-2 border-t border-white/10"
          >
            {navGroups.map(group =>
              group.children && group.children.length > 0 ? (
                <div
                  key={group.key}
                  className={`nav-group ${openNavKey === group.key ? 'open' : ''} ${
                    suppressedNavKey === group.key ? 'suppressed' : ''
                  }`}
                  onMouseLeave={() => {
                    if (suppressedNavKey === group.key) setSuppressedNavKey(null);
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={openNavKey === group.key}
                    onClick={() => {
                      if (openNavKey === group.key) {
                        setOpenNavKey(null);
                        setSuppressedNavKey(group.key);
                      } else {
                        setOpenNavKey(group.key);
                        setSuppressedNavKey(null);
                      }
                    }}
                    className={`nav-top ${group.isActive ? 'is-active font-bold' : ''} ${
                      group.goldHighlight ? 'text-[var(--accent)] font-bold' : ''
                    }`}
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`w-3 h-3 opacity-75 transition-transform duration-150 ${
                        openNavKey === group.key ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div className="nav-drop">
                    {group.children.map(child => (
                      <button
                        key={child.label}
                        type="button"
                        onClick={() =>
                          navigateToSection(child.section, child.anchor || 'top', child.subTab)
                        }
                        className="nav-sub"
                      >
                        {child.label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <button
                  key={group.key}
                  type="button"
                  onClick={() => {
                    if (group.isActive) {
                      navigateToSection('home', 'top');
                    } else {
                      navigateToSection(group.section, group.anchor || 'top');
                    }
                  }}
                  className={`nav-top ${group.isActive ? 'is-active font-bold' : ''} ${
                    group.goldHighlight ? 'text-[var(--accent)] font-bold' : ''
                  }`}
                >
                  {group.label}
                </button>
              )
            )}
          </nav>
        </div>

        {/* Collapsible Mobile / Tablet Menu Drawer (< 1024px) */}
        {mobileMenuOpen && (
          <div className="lg:hidden max-w-6xl mx-auto mt-2 rounded-2xl border border-[var(--accent)]/40 bg-[var(--surface)]/98 p-3 shadow-2xl space-y-1 max-h-[65vh] overflow-y-auto">
            <div className="flex items-center justify-between px-3 py-1.5 mb-1 border-b border-white/10">
              <span className="text-[11px] font-bold text-[var(--ink-muted)]">
                {loc.common.textSize}
              </span>
              <div className="flex items-center lang-pill rounded-full px-1.5 py-0.5 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setFontScale('large')}
                  className={`px-2 py-0.5 rounded-full ${
                    fontScale === 'large' ? 'text-[var(--accent)] underline' : ''
                  }`}
                >
                  A+
                </button>
                <button
                  type="button"
                  onClick={() => setFontScale('normal')}
                  className={`px-2 py-0.5 border-x border-white/10 ${
                    fontScale === 'normal' ? 'text-[var(--accent)] underline' : ''
                  }`}
                >
                  A
                </button>
                <button
                  type="button"
                  onClick={() => setFontScale('small')}
                  className={`px-2 py-0.5 rounded-full ${
                    fontScale === 'small' ? 'text-[var(--accent)] underline' : ''
                  }`}
                >
                  A-
                </button>
              </div>
            </div>
            <div className="px-3 py-2 mb-1 border-b border-white/10">
              <FontStudioControls
                uiLang={uiLang}
                quranFontId={quranFontId}
                urduFontId={urduFontId}
                onQuranFontChange={setQuranFontId}
                onUrduFontChange={setUrduFontId}
                compact
              />
            </div>
            {navGroups.map(group => {
              const hasChildren = Boolean(group.children && group.children.length > 0);
              const isExpanded = openMobileGroupKey === group.key;
              return (
                <div key={group.key} className="border-b border-white/5 last:border-0 pb-1">
                  <button
                    type="button"
                    aria-expanded={hasChildren ? isExpanded : undefined}
                    onClick={() => {
                      if (hasChildren) {
                        setOpenMobileGroupKey(prev => (prev === group.key ? null : group.key));
                      } else if (group.isActive) {
                        navigateToSection('home', 'top');
                      } else {
                        navigateToSection(group.section, group.anchor || 'top');
                      }
                    }}
                    className={`w-full text-start px-3 py-2 rounded-lg text-xs font-bold flex items-center justify-between ${
                      group.isActive || isExpanded
                        ? 'bg-[var(--accent)]/15 text-[var(--accent)]'
                        : 'text-[var(--ink)] hover:bg-white/5'
                    }`}
                  >
                    <span>{group.label}</span>
                    {hasChildren && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    )}
                  </button>
                  {hasChildren && isExpanded && group.children && (
                    <div className="ps-4 space-y-0.5 pb-1 pt-0.5">
                      {group.children.map(ch => (
                        <button
                          key={ch.label}
                          type="button"
                          onClick={() =>
                            navigateToSection(ch.section, ch.anchor || 'top', ch.subTab)
                          }
                          className="block w-full text-start px-3 py-1.5 rounded text-[11px] text-[var(--ink-muted)] hover:text-[var(--accent)]"
                        >
                          {ch.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 relative">
        {activeSection === 'home' ? (
          <EcosystemHomeView
            uiLang={uiLang}
            selectedCityId={selectedCityId}
            onSelectCityId={setSelectedCityId}
            asrSchool={asrSchool}
            onAsrSchoolChange={setAsrSchool}
            customCoords={customCoords}
            onCustomCoordsChange={setCustomCoords}
            prayerSchedule={prayerSchedule}
            onOpenPortal={(sec, subTab) => navigateToSection(sec, 'top', subTab)}
            streamSurah={streamSurah}
            streamReciter={streamReciter}
            isStreamPlaying={isStreamPlaying}
            streamError={streamError}
            onSelectStreamSurah={handleSelectStreamSurah}
            onSelectStreamReciter={handleSelectStreamReciter}
            onToggleStreamPlay={toggleStreamPlay}
            onStopStream={stopStream}
          />
        ) : activeSection === 'quran' ? (
          <QuranHub
            uiLang={uiLang}
            theme={theme}
            onThemeChange={setTheme}
            offlineModalOpen={openOfflineModal}
            onToggleOfflineModal={() => setOpenOfflineModal(prev => !prev)}
            offlineDataVersion={offlineDataVersion}
            initialTab={quranInitialTab}
            onConsumeInitialTab={() => setQuranInitialTab(undefined)}
            quranFontId={quranFontId}
            urduFontId={urduFontId}
            onQuranFontChange={setQuranFontId}
            onUrduFontChange={setUrduFontId}
          />
        ) : activeSection === 'hadith' ? (
          <HadithHub
            uiLang={uiLang}
            initialTab={hadithInitialTab}
            onConsumeInitialTab={() => setHadithInitialTab(undefined)}
            quranFontId={quranFontId}
            urduFontId={urduFontId}
            onQuranFontChange={setQuranFontId}
            onUrduFontChange={setUrduFontId}
          />
        ) : activeSection === 'salah' ? (
          <SalahPortal uiLang={uiLang} />
        ) : activeSection === 'fasting' ? (
          <FastingPortal uiLang={uiLang} />
        ) : activeSection === 'hajj' ? (
          <HajjPortal uiLang={uiLang} />
        ) : activeSection === 'calculators' ? (
          <CalculatorsPortal uiLang={uiLang} />
        ) : activeSection === 'science' ? (
          <SciencePortal
            uiLang={uiLang}
            initialTab={scienceInitialTab}
            onConsumeInitialTab={() => setScienceInitialTab(undefined)}
          />
        ) : activeSection === 'languages' ? (
          <LanguagesDictionaryPortal
            uiLang={uiLang}
            initialTab={languagesInitialTab}
            onConsumeInitialTab={() => setLanguagesInitialTab(undefined)}
          />
        ) : activeSection === 'health' ? (
          <HealthHygienePortal
            uiLang={uiLang}
            initialTab={healthInitialTab}
            onConsumeInitialTab={() => setHealthInitialTab(undefined)}
          />
        ) : activeSection === 'literature' ? (
          <LiteraturePortal
            uiLang={uiLang}
            initialTab={literatureInitialTab}
            onConsumeInitialTab={() => setLiteratureInitialTab(undefined)}
          />
        ) : (
          <DarsNizamiPortal
            uiLang={uiLang}
            onNavigateHub={sec => navigateToSection(sec, 'top')}
          />
        )}
      </main>

      {/* Institutional Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#0A0F1D] py-8 px-4 text-center text-xs text-[var(--ink-muted)] no-print">
        {loc.common.footerRights}
      </footer>

      {/* Persistent Global Floating Quran Player FAB across all pages */}
      <FloatingQuranPlayer
        uiLang={uiLang}
        streamSurah={streamSurah}
        streamReciter={streamReciter}
        isStreamPlaying={isStreamPlaying}
        streamError={streamError}
        onSelectSurah={handleSelectStreamSurah}
        onSelectReciter={handleSelectStreamReciter}
        onTogglePlay={toggleStreamPlay}
        onStop={stopStream}
        onPrevSurah={() => handleSelectStreamSurah(streamSurah - 1)}
        onNextSurah={() => handleSelectStreamSurah(streamSurah + 1)}
        onOpenAudioHub={() => navigateToSection('home', 'audio-hub')}
      />

      {/* Offline Status Toast */}
      {!isOnline && (
        <div className="fixed bottom-24 end-4 z-50 flex items-center gap-2 rounded-lg bg-amber-600 px-3 py-2 text-xs font-bold text-white shadow-lg no-print">
          <WifiOff className="w-3.5 h-3.5" />
          <span>{loc.common.offlineToast}</span>
        </div>
      )}

      {/* Global Offline Library Modal (toggled ON/OFF from header or QuranHub) */}
      <OfflineLibraryModal
        uiLang={uiLang}
        isOpen={openOfflineModal}
        onClose={() => setOpenOfflineModal(false)}
        onDataUpdated={() => setOfflineDataVersion(v => v + 1)}
      />

      {/* iOS Safari Install Guide Modal */}
      {showIOSGuide && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 no-print"
          onClick={() => setShowIOSGuide(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-6 space-y-3"
            onClick={e => e.stopPropagation()}
          >
            <h3 className="text-base font-bold text-[var(--ink)]">Install on iPhone / iPad</h3>
            <p className="text-xs text-[var(--ink-muted)] leading-loose">
              1. Tap <strong>Share</strong> in Safari.
              <br />
              2. Scroll and select <strong>Add to Home Screen</strong>.
            </p>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="w-full py-2 rounded-lg bg-[var(--accent)] text-[#0A0F1D] text-xs font-bold"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
