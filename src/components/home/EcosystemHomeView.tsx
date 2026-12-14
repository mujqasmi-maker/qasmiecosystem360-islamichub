import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  Atom,
  Award,
  BookMarked,
  BookOpen,
  Calculator,
  Compass,
  Feather,
  Film,
  GraduationCap,
  Headphones,
  HeartPulse,
  Languages,
  Layers,
  MapPin,
  Megaphone,
  Mic,
  Pause,
  Play,
  Plus,
  Scale,
  ScrollText,
  Search,
  Square,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { DARS_SHURUH_PACKS } from '../../data/darsShuruhPacks';
import {
  BulletinItem,
  CITY_PRESETS,
  CURRENCY_OPTIONS,
  ComputedPrayerSchedule,
  DAILY_WISDOM_ITEMS,
  ECOSYSTEM_SOFTWARE_ROADMAP,
  FEATURED_BULLETIN_ITEMS,
  STREAM_RECITERS,
  UiLang,
  getLocalizedHomeStrings,
  isRtlLang,
} from '../../data/ecosystemHomeData';
import { HEALTH_ARTICLES } from '../../data/healthHygieneData';
import { getInnerLocale } from '../../data/innerPortalLocales';
import { DICTIONARY_ENTRIES } from '../../data/languagesDictionaryData';
import { LITERATURE_WORKS } from '../../data/literaturePoetryData';
import { SCIENCE_ARTICLES } from '../../data/scienceTechData';
import { SURAH_LIST } from '../../data/surahMetadata';
import {
  ADAB_QURAN_TREATISE,
  TAJWEED_AND_QURAN_BOOKS,
  TAJWEED_TREATISE,
} from '../../data/tajweedAndQuranTreatisesData';
import {
  USUL_HADITH_BOOKS,
  USUL_HADITH_TREATISE_SECTIONS,
} from '../../data/usulHadithTreatiseData';
import { searchOfflineHadith, searchOfflineQuran } from '../../services/offlineDb';

export type PortalTarget =
  | 'home'
  | 'quran'
  | 'hadith'
  | 'salah'
  | 'fasting'
  | 'hajj'
  | 'dars'
  | 'science'
  | 'languages'
  | 'health'
  | 'literature'
  | 'calculators';

interface EcosystemHomeViewProps {
  uiLang: UiLang;
  selectedCityId: string;
  onSelectCityId: (id: string) => void;
  asrSchool: 'hanafi' | 'shafii';
  onAsrSchoolChange: (school: 'hanafi' | 'shafii') => void;
  customCoords: { lat: number; lng: number; label: string } | null;
  onCustomCoordsChange: (coords: { lat: number; lng: number; label: string } | null) => void;
  prayerSchedule: ComputedPrayerSchedule;
  onOpenPortal: (section: PortalTarget, subTab?: string) => void;
  streamSurah: number;
  streamReciter: string;
  isStreamPlaying: boolean;
  streamError: string | null;
  onSelectStreamSurah: (surah: number) => void;
  onSelectStreamReciter: (reciterId: string) => void;
  onToggleStreamPlay: () => void;
  onStopStream: () => void;
}

interface UniversalHit {
  id: string;
  portal: PortalTarget;
  subTab?: string;
  portalLabel: string;
  title: string;
  snippet: string;
}

type BulletinFilter = 'all' | 'article' | 'books' | 'announcement';
type MediaModePref = 'auto' | 'audio' | 'video';

interface ParsedMediaTarget {
  kind: 'youtube' | 'video' | 'audio' | 'invalid';
  src: string;
  youtubeId?: string;
}

export function extractYouTubeVideoId(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
    if (host === 'youtu.be') {
      const seg = parsed.pathname.split('/').filter(Boolean)[0];
      return seg && /^[A-Za-z0-9_-]{6,20}$/.test(seg) ? seg : null;
    }
    if (
      host === 'youtube.com' ||
      host === 'm.youtube.com' ||
      host === 'music.youtube.com' ||
      host === 'youtube-nocookie.com'
    ) {
      const vParam = parsed.searchParams.get('v');
      if (vParam && /^[A-Za-z0-9_-]{6,20}$/.test(vParam)) return vParam;
      const parts = parsed.pathname.split('/').filter(Boolean);
      if (parts.length >= 2 && ['shorts', 'live', 'embed', 'v'].includes(parts[0])) {
        return /^[A-Za-z0-9_-]{6,20}$/.test(parts[1]) ? parts[1] : null;
      }
    }
  } catch {
    return null;
  }
  return null;
}

export function classifyMediaUrl(
  rawUrl: string,
  pref: MediaModePref = 'auto'
): ParsedMediaTarget {
  const trimmed = rawUrl.trim();
  if (!trimmed) return { kind: 'invalid', src: '' };
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { kind: 'invalid', src: '' };
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return { kind: 'invalid', src: '' };
  }

  const ytId = extractYouTubeVideoId(trimmed);
  if (ytId) {
    return {
      kind: 'youtube',
      youtubeId: ytId,
      src: `https://www.youtube-nocookie.com/embed/${ytId}?rel=0`,
    };
  }

  if (pref === 'video') return { kind: 'video', src: trimmed };
  if (pref === 'audio') return { kind: 'audio', src: trimmed };

  const cleanPath = parsed.pathname.toLowerCase();
  if (/\.(mp4|webm|mov|m4v|ogv|3gp)$/.test(cleanPath)) {
    return { kind: 'video', src: trimmed };
  }
  return { kind: 'audio', src: trimmed };
}

const CUSTOM_BULLETIN_STORAGE_KEY = 'qasmi_custom_bulletins';

export const EcosystemHomeView: React.FC<EcosystemHomeViewProps> = ({
  uiLang,
  selectedCityId,
  onSelectCityId,
  asrSchool,
  onAsrSchoolChange,
  customCoords,
  onCustomCoordsChange,
  prayerSchedule,
  onOpenPortal,
  streamSurah,
  streamReciter,
  isStreamPlaying,
  streamError,
  onSelectStreamSurah,
  onSelectStreamReciter,
  onToggleStreamPlay,
  onStopStream,
}) => {
  const strings = getLocalizedHomeStrings(uiLang);
  const inner = getInnerLocale(uiLang);
  const isRtl = isRtlLang(uiLang);
  const isUrduLike =
    uiLang === 'ur' ||
    uiLang === 'pa' ||
    uiLang === 'ps' ||
    uiLang === 'fa' ||
    uiLang === 'sd';

  const [geoStatus, setGeoStatus] = useState<string | null>(null);
  const [logoFailed, setLogoFailed] = useState(false);
  const [wisdomIdx, setWisdomIdx] = useState<number>(0);

  // Featured Articles, Books & Announcements State
  const [bulletinFilter, setBulletinFilter] = useState<BulletinFilter>('all');
  const [customBulletins, setCustomBulletins] = useState<BulletinItem[]>(() => {
    try {
      const raw = localStorage.getItem(CUSTOM_BULLETIN_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as BulletinItem[]) : [];
    } catch {
      return [];
    }
  });
  const [showComposeBulletin, setShowComposeBulletin] = useState(false);
  const [draftCategory, setDraftCategory] = useState<'announcement' | 'article' | 'books'>('announcement');
  const [draftTitle, setDraftTitle] = useState('');
  const [draftSummary, setDraftSummary] = useState('');
  const [activeNoticeModal, setActiveNoticeModal] = useState<BulletinItem | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_BULLETIN_STORAGE_KEY, JSON.stringify(customBulletins));
    } catch {
      // Ignore quota errors
    }
  }, [customBulletins]);

  const allBulletins = useMemo(
    () => [...customBulletins, ...FEATURED_BULLETIN_ITEMS],
    [customBulletins]
  );

  const visibleBulletins = useMemo(
    () =>
      bulletinFilter === 'all'
        ? allBulletins
        : allBulletins.filter(item => item.category === bulletinFilter),
    [allBulletins, bulletinFilter]
  );

  // Currency Converter State
  const [fxAmount, setFxAmount] = useState<string>('1');
  const [fxFrom, setFxFrom] = useState<string>('AED');
  const [fxTo, setFxTo] = useState<string>('BDT');
  const [fxRates, setFxRates] = useState<Record<string, number> | null>(null);
  const [fxDate, setFxDate] = useState<string>('Offline fallback');

  useEffect(() => {
    let active = true;
    const cachedRaw = localStorage.getItem('qasmi_fx_cache_usd');
    if (cachedRaw) {
      try {
        const parsed = JSON.parse(cachedRaw) as { rates: Record<string, number>; date: string };
        if (parsed?.rates) {
          setFxRates(parsed.rates);
          setFxDate(parsed.date);
        }
      } catch {
        // Ignore corrupt cache
      }
    }

    fetch('https://open.er-api.com/v6/latest/USD')
      .then(r => (r.ok ? r.json() : null))
      .then(json => {
        if (!active || !json?.rates) return;
        const dateStr = json.time_last_update_utc
          ? new Date(json.time_last_update_utc).toISOString().slice(0, 10)
          : new Date().toISOString().slice(0, 10);
        setFxRates(json.rates);
        setFxDate(dateStr);
        localStorage.setItem(
          'qasmi_fx_cache_usd',
          JSON.stringify({ rates: json.rates, date: dateStr })
        );
      })
      .catch(() => {
        // Keep fallback or cached rates
      });

    return () => {
      active = false;
    };
  }, []);

  const getUsdPerUnit = (code: string): number => {
    if (fxRates && fxRates[code]) return fxRates[code];
    return CURRENCY_OPTIONS.find(c => c.code === code)?.fallbackPerUsd || 1;
  };
  const numericAmount = Math.max(0, Number(fxAmount) || 0);
  const convertedRate = getUsdPerUnit(fxTo) / getUsdPerUnit(fxFrom);
  const convertedValue = numericAmount * convertedRate;

  // Global stream comes from App.tsx so audio keeps playing across portals

  // Multimedia Link Player (YouTube + Direct MP4/WebM Video + MP3/M4A Audio)
  const [mediaInputUrl, setMediaInputUrl] = useState<string>('');
  const [mediaModePref, setMediaModePref] = useState<MediaModePref>('auto');
  const [loadedMedia, setLoadedMedia] = useState<ParsedMediaTarget | null>(null);
  const [mediaError, setMediaError] = useState<string | null>(null);

  // Voice Recorder State
  const [isRecording, setIsRecording] = useState(false);
  const [recorderError, setRecorderError] = useState<string | null>(null);
  const [recordings, setRecordings] = useState<{ id: string; url: string; label: string }[]>([]);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  // Universal Search State
  const [uQuery, setUQuery] = useState('');
  const [uHits, setUHits] = useState<UniversalHit[]>([]);
  const [uSearched, setUSearched] = useState(false);

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setGeoStatus(
        isUrduLike
          ? 'اس براؤزر میں GPS لوکیشن دستیاب نہیں ہے — فہرست سے شہر منتخب کریں۔'
          : 'GPS geolocation unavailable in this browser — select a city from the list.'
      );
      return;
    }
    setGeoStatus(isUrduLike ? 'لوکیشن حاصل کی جا رہی ہے...' : 'Acquiring GPS coordinates...');
    navigator.geolocation.getCurrentPosition(
      pos => {
        onCustomCoordsChange({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          label: `GPS (${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)})`,
        });
        setGeoStatus(null);
      },
      () => {
        setGeoStatus(
          isUrduLike
            ? 'لوکیشن کی اجازت نہیں ملی — براہِ کرم شہر کی فہرست سے انتخاب کریں۔'
            : 'Location permission denied — please select a city preset.'
        );
      },
      { timeout: 8000 }
    );
  };

  // Global Surah audio stream controls are managed in App.tsx

  const handleLoadMediaLink = (prefOverride?: MediaModePref) => {
    const pref = prefOverride || mediaModePref;
    setMediaError(null);
    const parsed = classifyMediaUrl(mediaInputUrl, pref);
    if (parsed.kind === 'invalid') {
      setLoadedMedia(null);
      setMediaError(
        isUrduLike
          ? 'براہِ کرم درست https:// لنک (YouTube، MP4 ویڈیو یا MP3 آڈیو) درج کریں۔'
          : 'Please paste a valid https:// URL (YouTube, MP4 video, or MP3 audio).'
      );
      return;
    }
    setLoadedMedia(parsed);
  };

  const handleCreateCustomBulletin = (e: React.FormEvent) => {
    e.preventDefault();
    const t = draftTitle.trim();
    const s = draftSummary.trim();
    if (!t || !s) return;

    const newItem: BulletinItem = {
      id: `custom-${Date.now()}`,
      category: draftCategory,
      dateLabel: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      badgeUr:
        draftCategory === 'article'
          ? 'ذاتی مقالہ'
          : draftCategory === 'books'
          ? 'ذاتی کتاب / حوالہ'
          : 'تازہ اعلان',
      badgeEn:
        draftCategory === 'article'
          ? 'Local Article'
          : draftCategory === 'books'
          ? 'Book Note'
          : 'Announcement',
      titleUr: t,
      titleEn: t,
      titleBn: t,
      summaryUr: s,
      summaryEn: s,
      summaryBn: s,
    };

    setCustomBulletins(prev => [newItem, ...prev]);
    setDraftTitle('');
    setDraftSummary('');
    setShowComposeBulletin(false);
  };

  const handleDeleteCustomBulletin = (id: string) => {
    setCustomBulletins(prev => prev.filter(item => item.id !== id));
    if (activeNoticeModal?.id === id) setActiveNoticeModal(null);
  };

  const handleToggleRecording = async () => {
    setRecorderError(null);
    if (isRecording && mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setRecorderError(
        isUrduLike
          ? 'اس براؤزر میں وائس ریکارڈنگ دستیاب نہیں ہے۔'
          : 'Voice recording is not supported in this browser.'
      );
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      chunksRef.current = [];
      mr.ondataavailable = ev => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setRecordings(prev => [
          {
            id: String(Date.now()),
            url,
            label: `${
              isUrduLike ? 'تلاوت ریکارڈنگ' : 'Recitation Clip'
            } ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
          },
          ...prev,
        ]);
        stream.getTracks().forEach(t => t.stop());
      };
      mediaRecorderRef.current = mr;
      mr.start();
      setIsRecording(true);
    } catch {
      setRecorderError(
        isUrduLike ? 'مائیکروفون کی اجازت درکار ہے۔' : 'Microphone permission required.'
      );
    }
  };

  const handleRunUniversalSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const q = uQuery.trim();
    if (!q) {
      setUHits([]);
      setUSearched(false);
      return;
    }
    const qLower = q.toLowerCase();
    const collected: UniversalHit[] = [];

    const [qRes, hRes] = await Promise.all([
      searchOfflineQuran(q, 5),
      searchOfflineHadith(q, 'all', 5),
    ]);

    for (const hit of qRes.hits) {
      const sInfo = SURAH_LIST[hit.surah - 1];
      collected.push({
        id: `q-${hit.surah}-${hit.ayah}`,
        portal: 'quran',
        portalLabel: 'القرآن والحفظ',
        title: `سورة ${sInfo?.arabic || hit.surah} (${hit.surah}:${hit.ayah})`,
        snippet: hit.urdu || hit.bangla || hit.uthmani,
      });
    }

    for (const hit of hRes.hits) {
      collected.push({
        id: `h-${hit.bookId}-${hit.hadith.n}`,
        portal: 'hadith',
        portalLabel: 'حدیث سائنس',
        title: `${hit.bookId.toUpperCase()} #${hit.hadith.n}`,
        snippet: hit.hadith.ur || hit.hadith.bn || hit.hadith.en || hit.hadith.ar,
      });
    }

    for (const sec of [...TAJWEED_TREATISE.sections, ...ADAB_QURAN_TREATISE.sections]) {
      if (
        sec.titleUr.toLowerCase().includes(qLower) ||
        sec.leadUr.toLowerCase().includes(qLower) ||
        sec.paragraphsUr.some(p => p.toLowerCase().includes(qLower))
      ) {
        const isAdab = ADAB_QURAN_TREATISE.sections.some(s => s.id === sec.id);
        collected.push({
          id: `tj-${sec.id}`,
          portal: 'quran',
          subTab: isAdab ? 'adab-quran' : 'tajweed',
          portalLabel: 'تجوید و آدابِ قرآن',
          title: sec.titleUr,
          snippet: sec.leadUr,
        });
      }
    }

    for (const sec of USUL_HADITH_TREATISE_SECTIONS) {
      if (
        sec.titleUr.toLowerCase().includes(qLower) ||
        sec.leadUr.toLowerCase().includes(qLower) ||
        sec.paragraphsUr.some(p => p.toLowerCase().includes(qLower))
      ) {
        collected.push({
          id: `uh-${sec.id}`,
          portal: 'hadith',
          subTab: 'usul',
          portalLabel: 'اصولِ حدیث و طبقات',
          title: sec.titleUr,
          snippet: sec.leadUr,
        });
      }
    }

    for (const b of [...TAJWEED_AND_QURAN_BOOKS, ...USUL_HADITH_BOOKS]) {
      if (
        b.titleUr.toLowerCase().includes(qLower) ||
        b.descriptionUr.toLowerCase().includes(qLower)
      ) {
        collected.push({
          id: `bk-${b.id}`,
          portal: b.portal === 'usul-hadith' ? 'hadith' : 'quran',
          subTab: b.portal === 'usul-hadith' ? 'usul' : 'tajweed',
          portalLabel: b.categoryUr,
          title: b.titleUr,
          snippet: b.descriptionUr,
        });
      }
    }

    for (const pack of DARS_SHURUH_PACKS) {
      if (
        pack.bookTitleUr.toLowerCase().includes(qLower) ||
        pack.lessons.some(
          l =>
            l.titleUr.toLowerCase().includes(qLower) ||
            l.translationUr.toLowerCase().includes(qLower)
        )
      ) {
        collected.push({
          id: `dars-${pack.id}`,
          portal: 'dars',
          portalLabel: 'درسِ نظامی',
          title: `${pack.bookTitleUr} (${pack.darjaUr})`,
          snippet: pack.authorUr,
        });
      }
    }

    for (const art of SCIENCE_ARTICLES) {
      if (
        art.titleUr.toLowerCase().includes(qLower) ||
        art.titleEn.toLowerCase().includes(qLower) ||
        art.summaryUr.toLowerCase().includes(qLower) ||
        art.summaryEn.toLowerCase().includes(qLower)
      ) {
        collected.push({
          id: `sci-${art.id}`,
          portal: 'science',
          subTab: art.category,
          portalLabel: isUrduLike || uiLang === 'ar' ? 'سائنس و ٹیکنالوجی' : 'Science & Tech',
          title: isUrduLike || uiLang === 'ar' ? art.titleUr : art.titleEn,
          snippet: isUrduLike || uiLang === 'ar' ? art.summaryUr : art.summaryEn,
        });
      }
    }

    for (const entry of DICTIONARY_ENTRIES) {
      if (
        entry.arabic.toLowerCase().includes(qLower) ||
        (entry.arabicRoot && entry.arabicRoot.toLowerCase().includes(qLower)) ||
        entry.transliteration.toLowerCase().includes(qLower) ||
        entry.ur.toLowerCase().includes(qLower) ||
        entry.en.toLowerCase().includes(qLower) ||
        entry.bn.toLowerCase().includes(qLower)
      ) {
        collected.push({
          id: `dict-${entry.id}`,
          portal: 'languages',
          subTab: entry.category === 'quranic-roots' ? 'quran-roots' : 'dictionary',
          portalLabel: isUrduLike || uiLang === 'ar' ? 'زبانیں و لغت' : 'Languages & Dictionary',
          title: `${entry.arabic} — ${entry.transliteration}`,
          snippet: `${entry.ur} · ${entry.en}`,
        });
      }
    }

    for (const art of HEALTH_ARTICLES) {
      if (
        art.titleUr.toLowerCase().includes(qLower) ||
        art.titleEn.toLowerCase().includes(qLower) ||
        art.titleAr.toLowerCase().includes(qLower) ||
        art.summaryUr.toLowerCase().includes(qLower) ||
        art.summaryEn.toLowerCase().includes(qLower) ||
        art.keyPointsUr.some(p => p.toLowerCase().includes(qLower)) ||
        art.keyPointsEn.some(p => p.toLowerCase().includes(qLower))
      ) {
        collected.push({
          id: `hlth-${art.id}`,
          portal: 'health',
          subTab: art.pillar,
          portalLabel: isUrduLike || uiLang === 'ar' ? 'صحت و حفظانِ صحت' : 'Health & Hygiene',
          title: isUrduLike || uiLang === 'ar' ? art.titleUr : art.titleEn,
          snippet: isUrduLike || uiLang === 'ar' ? art.summaryUr : art.summaryEn,
        });
      }
    }

    for (const work of LITERATURE_WORKS) {
      const litHay = [
        work.titlePrimary,
        work.titleUr,
        work.titleEn,
        work.titleBn,
        work.authorUr,
        work.authorEn,
        work.summaryUr,
        work.summaryEn,
        ...work.chapters.map(
          c => `${c.titleUr} ${c.titleEn} ${c.primaryText} ${c.explanationUr} ${c.explanationEn}`
        ),
      ]
        .join(' ')
        .toLowerCase();
      if (litHay.includes(qLower)) {
        collected.push({
          id: `lit-${work.id}`,
          portal: 'literature',
          subTab: work.category,
          portalLabel:
            isUrduLike || uiLang === 'ar'
              ? 'ادب و شاعری'
              : uiLang === 'bn'
                ? 'সাহিত্য ও কবিতা'
                : 'Literature & Poetry',
          title: isUrduLike || uiLang === 'ar' ? work.titleUr : work.titleEn,
          snippet: isUrduLike || uiLang === 'ar' ? work.summaryUr : work.summaryEn,
        });
      }
    }

    setUHits(collected.slice(0, 15));
    setUSearched(true);
  };

  const portalCards: {
    id: PortalTarget;
    kicker: string;
    title: string;
    desc: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'quran',
      ...inner.portalCards.quran,
      icon: <BookOpen className="w-6 h-6 text-[var(--accent)]" />,
    },
    {
      id: 'hadith',
      ...inner.portalCards.hadith,
      icon: <ScrollText className="w-6 h-6 text-[var(--accent)]" />,
    },
    {
      id: 'salah',
      ...inner.portalCards.salah,
      icon: <Compass className="w-6 h-6 text-[var(--emerald-ink)]" />,
    },
    {
      id: 'fasting',
      ...inner.portalCards.fasting,
      icon: <BookMarked className="w-6 h-6 text-[var(--emerald-ink)]" />,
    },
    {
      id: 'hajj',
      ...inner.portalCards.hajj,
      icon: <Award className="w-6 h-6 text-[var(--accent)]" />,
    },
    {
      id: 'dars',
      ...inner.portalCards.dars,
      icon: <GraduationCap className="w-6 h-6 text-[var(--accent)]" />,
    },
    {
      id: 'science',
      ...inner.portalCards.science,
      icon: <Atom className="w-6 h-6 text-[var(--emerald-ink)]" />,
    },
    {
      id: 'languages',
      ...inner.portalCards.languages,
      icon: <Languages className="w-6 h-6 text-[var(--accent)]" />,
    },
    {
      id: 'health',
      ...inner.portalCards.health,
      icon: <HeartPulse className="w-6 h-6 text-[var(--emerald-ink)]" />,
    },
    {
      id: 'literature',
      ...inner.portalCards.literature,
      icon: <Feather className="w-6 h-6 text-[var(--accent)]" />,
    },
    {
      id: 'calculators',
      ...inner.portalCards.calculators,
      icon: <Scale className="w-6 h-6 text-[var(--emerald-ink)]" />,
    },
  ];

  const activeSurahMeta = SURAH_LIST[streamSurah - 1] || SURAH_LIST[0];
  const currentWisdom = DAILY_WISDOM_ITEMS[wisdomIdx % DAILY_WISDOM_ITEMS.length];
  const currentWisdomText =
    isUrduLike || uiLang === 'ar'
      ? currentWisdom.ur
      : uiLang === 'bn'
      ? currentWisdom.bn
      : currentWisdom.en;

  const getBulletinTitle = (item: BulletinItem) =>
    isUrduLike || uiLang === 'ar'
      ? item.titleUr
      : uiLang === 'bn'
      ? item.titleBn
      : item.titleEn;

  const getBulletinSummary = (item: BulletinItem) =>
    isUrduLike || uiLang === 'ar'
      ? item.summaryUr
      : uiLang === 'bn'
      ? item.summaryBn
      : item.summaryEn;

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-5 sm:pt-8 pb-12 space-y-12"
    >
      {/* 1. HERO SECTION — Clean orbital emblem stage without redundant top banner */}
      <section className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-center">
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <div className="animated-hero-logo">
            <div className="outer-ring" aria-hidden="true" />
            <div className="inner-ring" aria-hidden="true" />
            <div className="logo-center">
              {logoFailed ? (
                <div className="text-center">
                  <span className="text-2xl font-extrabold text-[var(--accent)] block">360</span>
                  <span className="text-[10px] font-bold text-[var(--ink)]">QASMI</span>
                </div>
              ) : (
                <img
                  src="/logo.png"
                  alt="Qasmi Official Logo"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoFailed(true)}
                  className="w-full h-full object-cover rounded-full"
                />
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="card-box p-4 sm:p-5 w-full text-center border-t-2 border-t-[var(--accent)]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold text-[var(--accent)] tracking-wide flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                <span>{inner.homeExtra.dailyWisdom}</span>
              </span>
              <button
                type="button"
                onClick={() => setWisdomIdx(prev => (prev + 1) % DAILY_WISDOM_ITEMS.length)}
                className="text-[10px] bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/35 px-2.5 py-0.5 rounded hover:bg-[var(--accent)] hover:text-[#0F172A] transition-colors font-bold"
              >
                {inner.homeExtra.refresh}
              </button>
            </div>
            <p dir="rtl" className="arabic-text text-base sm:text-lg gold-text mb-1">
              {currentWisdom.ar}
            </p>
            <p className="text-xs text-[var(--ink-muted)] leading-relaxed">{currentWisdomText}</p>
          </div>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 no-print">
            <button
              type="button"
              onClick={() => onOpenPortal('quran')}
              className="px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[#0A0F1D] text-xs sm:text-sm font-bold hover:opacity-90 transition-opacity flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <BookOpen className="w-4 h-4" />
              <span>{strings.heroCtaPrimary}</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenPortal('calculators')}
              className="px-5 py-2.5 rounded-xl border border-[var(--emerald-ink)] bg-[var(--emerald-ink)]/10 text-[var(--emerald-ink)] text-xs sm:text-sm font-bold hover:bg-[var(--emerald-ink)]/20 transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <Calculator className="w-4 h-4" />
              <span>{strings.heroCtaSecondary}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. FEATURED ARTICLES, TREATISES & ANNOUNCEMENTS SHOWCASE */}
      <section id="bulletin-section" className="space-y-5 pt-6 border-t border-white/10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--emerald-ink)]">
              <Megaphone className="w-4 h-4" />
              <span>{inner.homeExtra.editorialLabel}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold gold-text">
              {strings.bulletinTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--ink-muted)]">
              {strings.bulletinSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 no-print">
            {(
              [
                { id: 'all', label: inner.homeExtra.filterAll },
                { id: 'article', label: inner.homeExtra.filterArticles },
                { id: 'books', label: inner.homeExtra.filterBooks },
                { id: 'announcement', label: inner.homeExtra.filterNotices },
              ] as { id: BulletinFilter; label: string }[]
            ).map(f => (
              <button
                key={f.id}
                type="button"
                onClick={() =>
                  setBulletinFilter(prev => (prev === f.id && f.id !== 'all' ? 'all' : f.id))
                }
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                  bulletinFilter === f.id
                    ? 'bg-[var(--accent)] text-[#0A0F1D] border-[var(--accent)]'
                    : 'bg-[var(--surface-alt)] text-[var(--ink-muted)] border-[var(--hairline)] hover:border-[var(--accent)]'
                }`}
              >
                {f.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setShowComposeBulletin(prev => !prev)}
              className="px-3 py-1.5 rounded-lg border border-[var(--emerald-ink)]/60 bg-[var(--emerald-ink)]/15 text-[var(--emerald-ink)] text-xs font-bold flex items-center gap-1 hover:bg-[var(--emerald-ink)]/25"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{inner.homeExtra.addNotice}</span>
            </button>
          </div>
        </div>

        {/* Optional Local Browser-Persisted Compose Drawer */}
        {showComposeBulletin && (
          <form
            onSubmit={handleCreateCustomBulletin}
            className="card-box p-4 sm:p-5 space-y-3 border-[var(--emerald-ink)]/50 no-print"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold text-[var(--emerald-ink)]">
                {isUrduLike
                  ? 'ہوم پیج پر نیا اعلان یا مقالہ شامل کریں (براؤزر میں محفوظ رہے گا)'
                  : 'Publish a local Notice or Article on your Homepage (saved in this browser)'}
              </p>
              <button
                type="button"
                onClick={() => setShowComposeBulletin(false)}
                className="text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid sm:grid-cols-3 gap-3">
              <select
                value={draftCategory}
                onChange={e =>
                  setDraftCategory(e.target.value as 'announcement' | 'article' | 'books')
                }
                className="rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] px-3 py-2 outline-none"
              >
                <option value="announcement">{isUrduLike ? 'اعلان (Announcement)' : 'Announcement'}</option>
                <option value="article">{isUrduLike ? 'مقالہ / مضمون (Article)' : 'Article / Treatise'}</option>
                <option value="books">{isUrduLike ? 'کتاب / حوالہ (Books)' : 'Book Release'}</option>
              </select>
              <input
                type="text"
                required
                value={draftTitle}
                onChange={e => setDraftTitle(e.target.value)}
                placeholder={isUrduLike ? 'عنوان تحریر کریں...' : 'Headline / Title...'}
                className="sm:col-span-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] px-3 py-2 outline-none focus:border-[var(--accent)]"
              />
            </div>
            <textarea
              rows={2}
              required
              value={draftSummary}
              onChange={e => setDraftSummary(e.target.value)}
              placeholder={isUrduLike ? 'مختصر تفصیل یا مکمل پیغام...' : 'Summary or full announcement text...'}
              className="w-full rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] px-3 py-2 outline-none focus:border-[var(--accent)]"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[var(--accent)] text-[#0A0F1D] text-xs font-bold hover:opacity-90"
              >
                {isUrduLike ? 'شائع کریں' : 'Publish on Homepage'}
              </button>
            </div>
          </form>
        )}

        {/* Featured Items Grid */}
        <div className="grid md:grid-cols-2 gap-4">
          {visibleBulletins.map(item => {
            const isCustom = item.id.startsWith('custom-');
            return (
              <div
                key={item.id}
                className="card-box p-5 flex flex-col justify-between gap-3.5 border-[var(--hairline)]"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="madhab-tag">
                      {isUrduLike || uiLang === 'ar' ? item.badgeUr : item.badgeEn}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-num text-[var(--accent)] font-bold">
                        {item.dateLabel}
                      </span>
                      {isCustom && (
                        <button
                          type="button"
                          onClick={() => handleDeleteCustomBulletin(item.id)}
                          className="text-[var(--ink-muted)] hover:text-red-400"
                          title="Remove"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-[var(--ink)] leading-snug">
                    {getBulletinTitle(item)}
                  </h3>
                  <p className="text-xs text-[var(--ink-muted)] leading-relaxed line-clamp-3">
                    {getBulletinSummary(item)}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 pt-1">
                  {item.portalTarget ? (
                    <button
                      type="button"
                      onClick={() => onOpenPortal(item.portalTarget!, item.subTab)}
                      className="px-3.5 py-1.5 rounded-lg bg-[var(--accent)]/15 border border-[var(--accent)]/40 text-[var(--accent)] text-xs font-bold hover:bg-[var(--accent)] hover:text-[#0A0F1D] transition-colors"
                    >
                      {inner.homeExtra.openTreatise}
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => setActiveNoticeModal(item)}
                    className="px-3 py-1.5 rounded-lg border border-[var(--hairline)] text-[var(--ink-muted)] hover:text-[var(--ink)] text-xs font-semibold"
                  >
                    {inner.homeExtra.readNotice}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. OFFICIAL PRAYER TIMES & SCHEDULE + LIVE CURRENCY CONVERTER */}
      <section id="prayer-section" className="space-y-6 pt-8 border-t border-white/10">
        <div className="card-box p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[var(--hairline)]">
            <div>
              <h2 className="text-lg sm:text-2xl font-bold text-[var(--accent)]">
                {strings.prayerTitle}
              </h2>
              <p className="text-xs sm:text-sm text-[var(--ink-muted)] mt-0.5">
                {customCoords
                  ? `${customCoords.label} · ${strings.prayerSubtitle}`
                  : strings.prayerSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 no-print">
              <button
                type="button"
                onClick={handleUseMyLocation}
                className="px-3 py-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs font-bold text-[var(--ink)] hover:border-[var(--accent)] flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <MapPin className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>{strings.useMyLocation}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onAsrSchoolChange(asrSchool === 'hanafi' ? 'shafii' : 'hanafi')
                }
                className="px-3 py-2 rounded-lg border border-[var(--emerald-ink)]/50 bg-[var(--surface-alt)] text-xs font-bold text-[var(--emerald-ink)] whitespace-nowrap shrink-0"
              >
                {asrSchool === 'hanafi' ? strings.asrMethodHanafi : strings.asrMethodShafii}
              </button>

              <div className="flex items-center gap-2">
                <label className="text-xs font-bold text-[var(--accent)] whitespace-nowrap">
                  {strings.selectCity}
                </label>
                <select
                  value={selectedCityId}
                  onChange={e => {
                    onCustomCoordsChange(null);
                    onSelectCityId(e.target.value);
                  }}
                  className="rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] px-3 py-2 outline-none focus:border-[var(--accent)] cursor-pointer"
                >
                  {CITY_PRESETS.map(c => (
                    <option key={c.id} value={c.id}>
                      {isUrduLike
                        ? c.nameUr
                        : uiLang === 'bn'
                        ? c.nameBn
                        : uiLang === 'ar'
                        ? c.nameAr
                        : c.nameEn}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {geoStatus && (
            <p className="text-xs text-[var(--accent)]">{geoStatus}</p>
          )}

          {/* 7 Prayer Time Slots */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {[
              { label: inner.prayers.fajr, time: prayerSchedule.fajr, highlight: false },
              { label: inner.prayers.ishraq, time: prayerSchedule.ishraq, highlight: false },
              { label: inner.prayers.dhuhr, time: prayerSchedule.dhuhr, highlight: false },
              { label: inner.prayers.asr, time: prayerSchedule.asr, highlight: false },
              { label: inner.prayers.maghrib, time: prayerSchedule.maghrib, highlight: false },
              { label: inner.prayers.isha, time: prayerSchedule.isha, highlight: false },
              { label: inner.prayers.jummah, time: prayerSchedule.jummah, highlight: true },
            ].map(slot => (
              <div
                key={slot.label}
                className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)]/70 p-3.5 text-center space-y-1"
              >
                <p
                  className={`text-xs font-bold ${
                    slot.highlight ? 'text-[var(--emerald-ink)]' : 'text-[var(--ink-muted)]'
                  }`}
                >
                  {slot.label}
                </p>
                <p dir="ltr" className="font-num text-sm sm:text-base font-bold text-[var(--ink)]">
                  {slot.time}
                </p>
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-[var(--ink-muted)]">{strings.prayerFooter}</p>
        </div>

        {/* Live Currency Converter */}
        <div id="currency-section" className="max-w-3xl mx-auto card-box p-6 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-[var(--ink)]">
                {strings.currencyTitle}
              </h3>
              <p className="text-xs text-[var(--emerald-ink)]">{strings.currencySubtitle}</p>
            </div>
            <span className="font-num text-[11px] text-[var(--ink-muted)]">{fxDate}</span>
          </div>

          <div className="grid sm:grid-cols-12 gap-3 items-end">
            <div className="sm:col-span-4 space-y-1">
              <label className="text-xs font-bold text-[var(--accent)]">{strings.amount}</label>
              <input
                type="number"
                min={0}
                step="any"
                value={fxAmount}
                onChange={e => setFxAmount(e.target.value)}
                className="w-full rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-sm font-num text-[var(--ink)] px-3 py-2 outline-none focus:border-[var(--accent)]"
              />
            </div>

            <div className="sm:col-span-3 space-y-1">
              <label className="text-xs font-bold text-[var(--accent)]">{strings.from}</label>
              <select
                value={fxFrom}
                onChange={e => setFxFrom(e.target.value)}
                className="w-full rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] px-2.5 py-2.5 outline-none cursor-pointer"
              >
                {CURRENCY_OPTIONS.map(c => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-1 flex justify-center">
              <button
                type="button"
                onClick={() => {
                  const prev = fxFrom;
                  setFxFrom(fxTo);
                  setFxTo(prev);
                }}
                className="p-2.5 rounded-full border border-[var(--hairline)] bg-[var(--surface-alt)] text-[var(--ink)] hover:border-[var(--accent)]"
                title="Swap"
              >
                <ArrowLeftRight className="w-4 h-4" />
              </button>
            </div>

            <div className="sm:col-span-4 space-y-1">
              <label className="text-xs font-bold text-[var(--accent)]">{strings.to}</label>
              <select
                value={fxTo}
                onChange={e => setFxTo(e.target.value)}
                className="w-full rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] px-2.5 py-2.5 outline-none cursor-pointer"
              >
                {CURRENCY_OPTIONS.map(c => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div
            dir="ltr"
            className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)]/70 py-3 px-4 text-center"
          >
            <p className="font-num text-lg sm:text-xl font-bold text-[var(--accent)]">
              {numericAmount} {fxFrom} = {convertedValue.toFixed(2)} {fxTo}
            </p>
            <p className="text-[11px] font-num text-[var(--ink-muted)] mt-0.5">
              1 {fxFrom} = {convertedRate.toFixed(4)} {fxTo} · {fxDate}
            </p>
          </div>
        </div>
      </section>

      {/* 4. ISLAMIC PORTALS GRID */}
      <section id="modules" className="space-y-5 pt-8 border-t border-white/10">
        <div className="text-center space-y-1">
          <h2 className="text-xl sm:text-3xl font-bold gold-text">
            {strings.portalsTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--ink-muted)]">{strings.portalsSubtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {portalCards.map(card => (
            <button
              key={card.id}
              type="button"
              onClick={() => onOpenPortal(card.id)}
              className="card-box p-5 text-start flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  {card.icon}
                  <span className="madhab-tag">
                    {card.kicker}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[var(--ink)]">{card.title}</h3>
                <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  {card.desc}
                </p>
              </div>
              <span className="text-xs font-bold text-[var(--accent)]">{strings.openPage}</span>
            </button>
          ))}
        </div>
      </section>

      {/* 5. AUDIO, VIDEO & VOICE HUB (16 VERIFIED QARIS + YOUTUBE/VIDEO/AUDIO PLAYER) */}
      <section id="audio-hub" className="card-box p-6 space-y-5 border-2 border-[var(--accent)]/40">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--hairline)]">
          <div className="flex items-center gap-2.5">
            <Headphones className="w-5 h-5 text-[var(--accent)]" />
            <div>
              <h2 className="text-lg font-bold text-[var(--accent)]">{strings.audioTitle}</h2>
              <p className="text-xs text-[var(--ink-muted)]">{strings.audioSubtitle}</p>
            </div>
          </div>
          <span className="text-xs font-bold text-[var(--emerald-ink)]">
            {inner.homeExtra.qarisBadge}
          </span>
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          {/* Column 1: Streaming Reciter (16 Live-Verified Qaris synced with Global Floating Player) */}
          <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)]/70 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold text-[var(--accent)]">{strings.reciterLabel}</p>
              <span className="text-[10px] font-bold text-[var(--emerald-ink)]">
                {STREAM_RECITERS.length} Qaris
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <select
                value={streamSurah}
                onChange={e => onSelectStreamSurah(Number(e.target.value))}
                className="rounded-lg border border-[var(--hairline)] bg-[var(--surface)] text-xs text-[var(--ink)] px-2.5 py-2 outline-none cursor-pointer"
              >
                {SURAH_LIST.map(s => (
                  <option key={s.number} value={s.number}>
                    {String(s.number).padStart(3, '0')} - {s.arabic} ({s.ayahs})
                  </option>
                ))}
              </select>

              <select
                value={streamReciter}
                onChange={e => onSelectStreamReciter(e.target.value)}
                className="rounded-lg border border-[var(--hairline)] bg-[var(--surface)] text-xs text-[var(--ink)] px-2.5 py-2 outline-none cursor-pointer"
              >
                {STREAM_RECITERS.map(r => (
                  <option key={r.id} value={r.id}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleStreamPlay}
                className="flex-1 py-2 rounded-lg bg-[var(--accent)] text-[#0A0F1D] text-xs font-bold flex items-center justify-center gap-1.5"
              >
                {isStreamPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isStreamPlaying ? inner.homeExtra.pause : inner.homeExtra.play}</span>
              </button>
              <button
                type="button"
                onClick={onStopStream}
                className="p-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink)] hover:text-red-400"
                title={inner.homeExtra.stop}
              >
                <Square className="w-3.5 h-3.5" />
              </button>
            </div>

            {streamError && <p className="text-[11px] text-amber-400">{streamError}</p>}
          </div>

          {/* Column 2: Smart Video + Audio Player (YouTube, MP4/WebM, MP3/M4A) */}
          <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)]/70 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold text-[var(--accent)] flex items-center gap-1.5">
                <Film className="w-3.5 h-3.5" />
                <span>{strings.mediaUrlLabel}</span>
              </p>
              <div className="flex items-center gap-1 text-[10px] font-bold">
                {(['auto', 'video', 'audio'] as MediaModePref[]).map(mode => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => {
                      setMediaModePref(mode);
                      if (loadedMedia && mediaInputUrl.trim()) {
                        handleLoadMediaLink(mode);
                      }
                    }}
                    className={`px-1.5 py-0.5 rounded border uppercase ${
                      mediaModePref === mode
                        ? 'bg-[var(--accent)] text-[#0A0F1D] border-[var(--accent)]'
                        : 'border-[var(--hairline)] text-[var(--ink-muted)]'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <input
                type="url"
                dir="ltr"
                value={mediaInputUrl}
                onChange={e => setMediaInputUrl(e.target.value)}
                placeholder="YouTube, Shorts, MP4, WebM or MP3 URL..."
                className="flex-1 min-w-0 rounded-lg border border-[var(--hairline)] bg-[var(--surface)] text-xs text-[var(--ink)] px-3 py-2 outline-none focus:border-[var(--accent)]"
              />
              <button
                type="button"
                onClick={() => handleLoadMediaLink()}
                className="px-3.5 py-2 rounded-lg bg-[var(--accent)] text-[#0A0F1D] text-xs font-bold whitespace-nowrap shrink-0"
              >
                {inner.homeExtra.load}
              </button>
            </div>

            {mediaError && <p className="text-[11px] text-amber-400">{mediaError}</p>}

            {loadedMedia?.kind === 'youtube' ? (
              <div className="aspect-video w-full rounded-lg overflow-hidden border border-[var(--hairline)] bg-black">
                <iframe
                  title="Qasmi YouTube Player"
                  src={loadedMedia.src}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            ) : loadedMedia?.kind === 'video' ? (
              <video
                controls
                playsInline
                src={loadedMedia.src}
                className="w-full aspect-video rounded-lg bg-black border border-[var(--hairline)]"
                onError={() =>
                  setMediaError(
                    isUrduLike
                      ? 'ویڈیو فائل لوڈ نہیں ہو سکی — لنک یا فارمیٹ چیک کریں۔'
                      : 'Video could not be loaded — check URL or CORS/format.'
                  )
                }
              />
            ) : loadedMedia?.kind === 'audio' ? (
              <audio
                controls
                src={loadedMedia.src}
                className="w-full h-9"
                onError={() =>
                  setMediaError(
                    isUrduLike
                      ? 'آڈیو لنک نہیں چل سکا — اگر یہ ویڈیو لنک ہے تو اوپر VIDEO پر کلک کریں۔'
                      : 'Audio failed to load — if this is a video link without .mp4, click VIDEO above.'
                  )
                }
              />
            ) : (
              <p className="text-[11px] text-[var(--ink-muted)] text-center pt-1 leading-relaxed">
                {inner.homeExtra.mediaHint}
              </p>
            )}
          </div>

          {/* Column 3: Browser-only Voice Recorder */}
          <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)]/70 p-4 space-y-3">
            <p className="text-xs font-bold text-[var(--emerald-ink)]">
              {strings.voiceRecorderLabel}
            </p>
            <button
              type="button"
              onClick={handleToggleRecording}
              className={`w-full py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 ${
                isRecording
                  ? 'bg-red-600 text-white'
                  : 'bg-[var(--emerald-ink)] text-[#0A0F1D]'
              }`}
            >
              <Mic className="w-3.5 h-3.5" />
              <span>
                {isRecording ? inner.homeExtra.stopRec : inner.homeExtra.startRec}
              </span>
            </button>
            {recorderError && <p className="text-[11px] text-amber-400">{recorderError}</p>}

            {recordings.length === 0 ? (
              <p className="text-[11px] text-[var(--ink-muted)] text-center">
                {inner.homeExtra.recEmpty}
              </p>
            ) : (
              <div className="space-y-2 max-h-28 overflow-y-auto">
                {recordings.map(rec => (
                  <div key={rec.id} className="flex items-center gap-2">
                    <audio controls src={rec.url} className="h-8 flex-1 min-w-0" />
                    <button
                      type="button"
                      onClick={() =>
                        setRecordings(prev => prev.filter(r => r.id !== rec.id))
                      }
                      className="p-1 text-[var(--ink-muted)] hover:text-red-400"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Active Surah Banner inside Audio Hub */}
        <div className="rounded-xl border border-[var(--accent)]/40 bg-[var(--canvas)]/60 py-3 px-4 text-center space-y-0.5">
          <p className="font-uthmani text-xl text-[var(--accent)]">بِسْمِ اللَّهِ الرَّحْمَـٰنِ الرَّحِيمِ</p>
          <p className="text-xs text-[var(--ink-muted)]">
            سورة {activeSurahMeta.arabic} ({activeSurahMeta.urdu}) · {activeSurahMeta.ayahs} آیات
          </p>
        </div>
      </section>

      {/* 6. UNIVERSAL OFFLINE SEARCH */}
      <section id="universal-search" className="card-box p-6 space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-[var(--accent)]">
            {strings.searchTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--ink-muted)]">{strings.searchSubtitle}</p>
        </div>

        <form onSubmit={handleRunUniversalSearch} className="flex flex-wrap gap-2">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-[var(--ink-muted)] absolute end-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={uQuery}
              onChange={e => setUQuery(e.target.value)}
              placeholder={strings.searchPlaceholder}
              className="w-full rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs sm:text-sm text-[var(--ink)] pe-9 ps-3 py-2.5 outline-none focus:border-[var(--accent)]"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-lg bg-[var(--accent)] text-[#0A0F1D] text-xs font-bold hover:opacity-90 whitespace-nowrap shrink-0"
          >
            {strings.searchBtn}
          </button>
        </form>

        {uSearched && (
          <div className="space-y-2.5 pt-2">
            {uHits.length === 0 ? (
              <p className="text-xs text-[var(--ink-muted)]">
                {isUrduLike
                  ? 'کوئی نتیجہ نہیں ملا — مکمل قرآن و کتبِ احادیث آف لائن ڈاؤن لوڈ کر کے دوبارہ تلاش کریں۔'
                  : 'No local matches found — download complete Quran & Hadith packs for offline indexing.'}
              </p>
            ) : (
              <div className="grid sm:grid-cols-2 gap-3">
                {uHits.map(hit => (
                  <button
                    key={hit.id}
                    type="button"
                    onClick={() => onOpenPortal(hit.portal, hit.subTab)}
                    className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] p-3.5 text-start hover:border-[var(--accent)] transition-colors space-y-1"
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-[var(--emerald-ink)]">
                        {hit.portalLabel}
                      </span>
                      <span className="text-[var(--accent)] font-bold">
                        {isUrduLike ? 'کھولیں' : 'Open'}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-[var(--ink)] truncate">
                      {hit.title}
                    </p>
                    <p className="text-xs text-[var(--ink-muted)] line-clamp-2">{hit.snippet}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* 7. ECOSYSTEM SOFTWARE ROADMAP & ABOUT / FOUNDER PORTAL */}
      <section id="section-ecosystem" className="space-y-6 pt-8 border-t border-white/10">
        <div className="card-box p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--emerald-ink)]">
              <Layers className="w-4 h-4" />
              <span>{inner.homeExtra.suiteLabel}</span>
            </div>
            <img
              src="/logo.png"
              alt="Qasmi Ecosystem 360"
              referrerPolicy="no-referrer"
              className="w-11 h-11 rounded-full border border-[var(--accent)]/50 object-cover"
            />
          </div>
          <div className="space-y-2">
            <h2 className="text-lg sm:text-xl font-bold gold-text">
              {strings.ecosystemTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--emerald-ink)] font-semibold">
              {strings.heroSubtitle}
            </p>
            <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
              {strings.heroDesc}
            </p>
            <p className="text-xs text-[var(--ink-muted)] mt-0.5">
              {strings.ecosystemSubtitle}
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {ECOSYSTEM_SOFTWARE_ROADMAP.map(mod => {
              const cardText =
                inner.roadmapCards[mod.id as keyof typeof inner.roadmapCards];
              return (
                <div
                  key={mod.id}
                  className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)]/70 p-4 space-y-1.5"
                >
                  <p className="text-xs font-bold text-[var(--emerald-ink)]">
                    {cardText ? cardText.title : mod.titleEn}
                  </p>
                  <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                    {cardText ? cardText.desc : mod.descEn}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Founder & Patron-in-Chief Card */}
        <div id="founder-section" className="card-box p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6 border-[var(--emerald-ink)]/30">
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-2 border-[var(--accent)] p-1.5 shrink-0 bg-[var(--surface-alt)] flex items-center justify-center overflow-hidden">
            {logoFailed ? (
              <div className="w-full h-full rounded-full bg-[var(--canvas)] flex items-center justify-center text-[var(--accent)]">
                <User className="w-12 h-12" />
              </div>
            ) : (
              <img
                src="/logo.png"
                alt="Qasmi Ecosystem 360 Seal"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-full"
              />
            )}
          </div>
          <div className="space-y-1.5 text-center sm:text-start">
            <p className="text-xs font-bold text-[var(--emerald-ink)] tracking-wide">
              {strings.founderBadge}
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-[var(--accent)]">
              {strings.founderTitle}
            </h3>
            <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-loose max-w-3xl">
              {strings.founderDesc}
            </p>
          </div>
        </div>
      </section>

      {/* Notice / Announcement Full Reader Modal */}
      {activeNoticeModal && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 no-print"
          onClick={() => setActiveNoticeModal(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-[var(--accent)]/50 bg-[var(--surface)] p-6 space-y-4 shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <span className="madhab-tag">
                  {isUrduLike || uiLang === 'ar'
                    ? activeNoticeModal.badgeUr
                    : activeNoticeModal.badgeEn}
                </span>
                <p className="text-[11px] font-num text-[var(--ink-muted)]">
                  {activeNoticeModal.dateLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveNoticeModal(null)}
                className="p-1 text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h3 className="text-lg font-bold text-[var(--accent)] leading-snug">
              {getBulletinTitle(activeNoticeModal)}
            </h3>
            <p className="text-sm text-[var(--ink-muted)] leading-loose whitespace-pre-line">
              {getBulletinSummary(activeNoticeModal)}
            </p>

            <div className="flex flex-wrap justify-end gap-2 pt-2">
              {activeNoticeModal.portalTarget && (
                <button
                  type="button"
                  onClick={() => {
                    const target = activeNoticeModal.portalTarget!;
                    const sub = activeNoticeModal.subTab;
                    setActiveNoticeModal(null);
                    onOpenPortal(target, sub);
                  }}
                  className="px-4 py-2 rounded-lg bg-[var(--accent)] text-[#0A0F1D] text-xs font-bold"
                >
                  {isUrduLike ? 'متعلقہ پورٹل کھولیں' : 'Open Related Portal'}
                </button>
              )}
              <button
                type="button"
                onClick={() => setActiveNoticeModal(null)}
                className="px-4 py-2 rounded-lg border border-[var(--hairline)] text-xs font-bold text-[var(--ink)]"
              >
                {isUrduLike ? 'بند کریں' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
