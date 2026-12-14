import React, { startTransition, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Download,
  FlaskConical,
  HardDrive,
  HeartPulse,
  Leaf,
  ListChecks,
  Printer,
  Search,
  ShieldAlert,
  Stethoscope,
  Trash2,
  X,
} from 'lucide-react';
import { UiLang, isRtlLang } from '../../data/ecosystemLanguages';
import {
  DAILY_HYGIENE_HABITS,
  GLOBAL_HEALTH_CAUTION,
  HEALTH_ARTICLES,
  HealthArticle,
  HealthPillar,
} from '../../data/healthHygieneData';
import { getInnerLocale, resolveInnerLangBucket } from '../../data/innerPortalLocales';
import {
  clearSavedHealthArticles,
  getCheckedHygieneHabitIds,
  getSavedHealthArticleIds,
  saveAllHealthArticleIds,
  toggleCheckedHygieneHabitId,
  toggleSavedHealthArticleId,
} from '../../services/offlineDb';

export type HealthTab =
  | 'all'
  | 'quran-hadith'
  | 'hikmah-ayurveda'
  | 'homeopathy'
  | 'allopathy'
  | 'offline';

interface HealthHygienePortalProps {
  uiLang?: UiLang;
  initialTab?: HealthTab;
  onConsumeInitialTab?: () => void;
}

interface HealthUiCopy {
  kicker: string;
  title: string;
  subtitle: string;
  tabAll: string;
  tabQuranHadith: string;
  tabHikmahAyurveda: string;
  tabHomeopathy: string;
  tabAllopathy: string;
  tabOffline: string;
  checklistBtn: string;
  checklistTitle: string;
  checklistSubtitle: string;
  searchPlaceholder: string;
  saveAllOffline: string;
  clearOffline: string;
  savedOfflineLabel: string;
  saveOfflineBtn: string;
  removeOfflineBtn: string;
  readArticleBtn: string;
  closeArticleBtn: string;
  exportTxt: string;
  primaryTextLabel: string;
  keyInsightsLabel: string;
  sourcesLabel: string;
  sectionCautionLabel: string;
  offlineEmpty: string;
  minRead: string;
  noResults: string;
}

function getHealthUiCopy(bucket: ReturnType<typeof resolveInnerLangBucket>): HealthUiCopy {
  switch (bucket) {
    case 'ur':
      return {
        kicker: 'صحت، حفظانِ صحت اور احتیاطی طبی آگاہی پورٹل',
        title: 'صحت و حفظانِ صحت — قرآن و سنت، حکمت، ہومیوپیتھی اور جدید طب',
        subtitle:
          'ہر زندہ وجود کی بنیادی ضرورت: سب سے اول قرآن و احادیث اور صحابہ و صحابیاتؓ سے منقول علاج و حفظانِ صحت، پھر حکمتِ یونانی و آیوروید، ہومیوپیتھی اور ایلوپیتھی کے اصول و مآخذ مع لازمی طبی خبرداری۔',
        tabAll: 'تمام چاروں ابواب',
        tabQuranHadith: '1. قرآن و حدیث و صحابہؓ',
        tabHikmahAyurveda: '2. حکمت و آیوروید',
        tabHomeopathy: '3. ہومیوپیتھی',
        tabAllopathy: '4. ایلوپیتھی و احتیاط',
        tabOffline: 'آف لائن محفوظ',
        checklistBtn: 'روزمرہ حفظانِ صحت چیک لسٹ',
        checklistTitle: 'سنتِ نبوی ﷺ اور میڈیکل سائنس کے روزمرہ اصولِ صحت',
        checklistSubtitle: 'آج کے معمولات پر نشان لگائیں (آف لائن محفوظ رہتا ہے)',
        searchPlaceholder: 'کسی مرض، صحابیؓ، شہد، حجامہ، حکمت، ہومیوپیتھی یا دوا کو تلاش کریں...',
        saveAllOffline: 'تمام مضامین آف لائن محفوظ کریں',
        clearOffline: 'آف لائن کیش صاف کریں',
        savedOfflineLabel: 'آف لائن محفوظ',
        saveOfflineBtn: 'آف لائن محفوظ کریں',
        removeOfflineBtn: 'آف لائن ہٹائیں',
        readArticleBtn: 'مکمل مطالعہ کھولیں',
        closeArticleBtn: 'مضمون بند کریں',
        exportTxt: 'TXT ڈاؤن لوڈ',
        primaryTextLabel: 'قرآنی و نبوی نصوص اور حوالہ',
        keyInsightsLabel: 'اصول، شواہد اور عملی نکات',
        sourcesLabel: 'مستند مآخذ و کتب',
        sectionCautionLabel: 'خبرداری و طبی مشورہ',
        offlineEmpty:
          'ابھی کوئی صحت کا مضمون آف لائن محفوظ نہیں کیا گیا — اوپر والے بٹن سے محفوظ کریں۔',
        minRead: 'منٹ مطالعہ',
        noResults: 'تلاش کے مطابق کوئی مضمون نہیں ملا۔',
      };
    case 'ar':
      return {
        kicker: 'بوابة الصحة والوقاية والتوعية الطبية المنضبطة',
        title: 'الصحة والوقاية — القرآن والسنة والطب النبوي والأنظمة الطبية',
        subtitle:
          'الحاجة الفطرية لكل كائن حي: الأولوية للقرآن والحديث وما نُقل عن الصحابة والصحابیات، ثم الحكمة اليونانية والأيورفيدا، والمعالجة المثلية، والطب الحديث مع التنبيه الطبي اللازم.',
        tabAll: 'جميع الأقسام',
        tabQuranHadith: '1. القرآن والحديث والصحابة',
        tabHikmahAyurveda: '2. الحكمة والأيورفيدا',
        tabHomeopathy: '3. المعالجة المثلية',
        tabAllopathy: '4. الطب الحديث والسلامة',
        tabOffline: 'المحفوظات دون إنترنت',
        checklistBtn: 'قائمة النظافة والوقاية اليومية',
        checklistTitle: 'عادات الصحة اليومية بين الهدي النبوي والطب الحديث',
        checklistSubtitle: 'حدّد عاداتك اليومية (تُحفظ محلياً في جهازك)',
        searchPlaceholder: 'ابحث في الطب النبوي أو الحكمة أو الأدوية...',
        saveAllOffline: 'حفظ جميع المقالات دون إنترنت',
        clearOffline: 'مسح المحفوظات',
        savedOfflineLabel: 'محفوظ دون إنترنت',
        saveOfflineBtn: 'حفظ دون إنترنت',
        removeOfflineBtn: 'إزالة',
        readArticleBtn: 'قراءة التفاصيل كاملة',
        closeArticleBtn: 'إغلاق المقال',
        exportTxt: 'تنزيل TXT',
        primaryTextLabel: 'النصوص الشرعية الموثقة',
        keyInsightsLabel: 'المبادئ والتوجيهات العلمية',
        sourcesLabel: 'المصادر والمراجع',
        sectionCautionLabel: 'تنبيه وضرورة استشارة الطبيب',
        offlineEmpty: 'لا توجد مقالات صحية محفوظة بعد.',
        minRead: 'دقائق',
        noResults: 'لم يتم العثور على نتائج مطابقة.',
      };
    case 'bn':
      return {
        kicker: 'স্বাস্থ্য, পরিচ্ছন্নতা ও চিকিৎসা সচেতনতা পোর্টাল',
        title: 'স্বাস্থ্য ও পরিচ্ছন্নতা — কুরআন-হাদীস, হিকমত, হোমিওপ্যাথি ও অ্যালোপ্যাথি',
        subtitle:
          'প্রতিটি জীবের মৌলিক প্রয়োজন: প্রথমে কুরআন-হাদীস ও সাহাবা-সাহাবিয়াতের চিকিৎসা, এরপর হিকমত-আয়ুর্বেদ, হোমিওপ্যাথি ও অ্যালোপ্যাথির প্রামাণ্য তথ্য ও সতর্কবার্তা।',
        tabAll: 'সকল ৪টি অধ্যায়',
        tabQuranHadith: '১. কুরআন, হাদীস ও সাহাবা',
        tabHikmahAyurveda: '২. হিকমত ও আয়ুর্বেদ',
        tabHomeopathy: '৩. হোমিওপ্যাথি',
        tabAllopathy: '৪. অ্যালোপ্যাথি ও সতর্কতা',
        tabOffline: 'অফলাইন সংরক্ষিত',
        checklistBtn: 'দৈনিক স্বাস্থ্যবিধি চেকলিস্ট',
        checklistTitle: 'নববী সুন্নাহ ও আধুনিক চিকিৎসাবিজ্ঞানের দৈনিক স্বাস্থ্যবিধি',
        checklistSubtitle: 'আপনার প্রতিদিনের অভ্যাসে টিক দিন (অফলাইনে সংরক্ষিত থাকে)',
        searchPlaceholder: 'রোগ, সাহাবী, মধু, হিকমত বা ওষুধ খুঁজুন...',
        saveAllOffline: 'সবগুলো অফলাইনে সংরক্ষণ করুন',
        clearOffline: 'ক্যাশ মুছুন',
        savedOfflineLabel: 'অফলাইনে সংরক্ষিত',
        saveOfflineBtn: 'অফলাইনে সংরক্ষণ',
        removeOfflineBtn: 'অফলাইন সরান',
        readArticleBtn: 'সম্পূর্ণ পাঠ খুলুন',
        closeArticleBtn: 'বন্ধ করুন',
        exportTxt: 'TXT ডাউনলোড',
        primaryTextLabel: 'কুরআন ও হাদীসের মূল পাঠ',
        keyInsightsLabel: 'মূল নীতি ও তথ্য',
        sourcesLabel: 'নির্ভরযোগ্য উৎস',
        sectionCautionLabel: 'সতর্কবার্তা ও ডাক্তারের পরামর্শ',
        offlineEmpty: 'এখনো কোনো স্বাস্থ্য নিবন্ধ অফলাইনে সংরক্ষিত হয়নি।',
        minRead: 'মিনিট পাঠ',
        noResults: 'কোনো মিল পাওয়া যায়নি।',
      };
    case 'hi':
      return {
        kicker: 'स्वास्थ्य, स्वच्छता और चिकित्सकीय जागरूकता पोर्टल',
        title: 'स्वास्थ्य और स्वच्छता — क़ुरआन-हदीस, हिकमत, होम्योपैथी व एलोपैथी',
        subtitle:
          'हर जीव की अनिवार्य आवश्यकता: सर्वप्रथम क़ुरआन, हदीस व सहाबा-सहाबियात से वर्णित उपचार, फिर हिकमत-आयुर्वेद, होम्योपैथी और आधुनिक एलोपैथी के सिद्धांत व सावधानियाँ।',
        tabAll: 'सभी चार खंड',
        tabQuranHadith: '1. क़ुरआन, हदीस व सहाबा',
        tabHikmahAyurveda: '2. हिकमत व आयुर्वेद',
        tabHomeopathy: '3. होम्योपैथी',
        tabAllopathy: '4. एलोपैथी व सुरक्षा',
        tabOffline: 'ऑफलाइन सहेजे गए',
        checklistBtn: 'दैनिक स्वास्थ्य चेकलिस्ट',
        checklistTitle: 'सुन्नत व आधुनिक चिकित्सा की दैनिक स्वच्छता आदतें',
        checklistSubtitle: 'अपनी दैनिक आदतों को चिह्नित करें',
        searchPlaceholder: 'विषय, सहाबी, शहद, आयुर्वेद या दवा खोजें...',
        saveAllOffline: 'सभी लेख ऑफलाइन सहेजें',
        clearOffline: 'कैश साफ करें',
        savedOfflineLabel: 'ऑफलाइन सहेजा गया',
        saveOfflineBtn: 'ऑफलाइन सहेजें',
        removeOfflineBtn: 'हटाएं',
        readArticleBtn: 'पूरा लेख पढ़ें',
        closeArticleBtn: 'लेख बंद करें',
        exportTxt: 'TXT डाउनलोड',
        primaryTextLabel: 'क़ुरआनी व हदीस संदर्भ',
        keyInsightsLabel: 'मुख्य सिद्धांत व बिंदु',
        sourcesLabel: 'प्रामाणिक स्रोत',
        sectionCautionLabel: 'चिकित्सा चेतावनी व परामर्श',
        offlineEmpty: 'अभी कोई लेख ऑफलाइन सहेजा नहीं गया है।',
        minRead: 'मिनट पठन',
        noResults: 'कोई मिलान नहीं मिला।',
      };
    case 'tr':
      return {
        kicker: 'Sağlık, Hijyen ve Bilinçli Tıp Farkındalığı Portalı',
        title: 'Sağlık ve Hijyen — Kur’an, Sünnet, Hikmet, Homeopati ve Modern Tıp',
        subtitle:
          'Her canlının temel ihtiyacı: Öncelik Kur’an, Hadis ve Sahabe uygulamaları; ardından Hikmet/Ayurveda, Homeopati ve modern tıp ilkeleri ile zorunlu tıbbi uyarılar.',
        tabAll: 'Tüm 4 Bölüm',
        tabQuranHadith: '1. Kur’an, Hadis ve Sahabe',
        tabHikmahAyurveda: '2. Hikmet ve Ayurveda',
        tabHomeopathy: '3. Homeopati',
        tabAllopathy: '4. Modern Tıp ve Güvenlik',
        tabOffline: 'Çevrimdışı Kayıtlı',
        checklistBtn: 'Günlük Hijyen Kontrol Listesi',
        checklistTitle: 'Sünnet ve Modern Tıp Işığında Günlük Sağlık Alışkanlıkları',
        checklistSubtitle: 'Günlük uyguladığınız maddeleri işaretleyin',
        searchPlaceholder: 'Konu, sahabe, hikmet veya ilaç arayın...',
        saveAllOffline: 'Tümünü Çevrimdışı Kaydet',
        clearOffline: 'Önbelleği Temizle',
        savedOfflineLabel: 'Çevrimdışı Kayıtlı',
        saveOfflineBtn: 'Çevrimdışı Kaydet',
        removeOfflineBtn: 'Kaldır',
        readArticleBtn: 'Tamamını Oku',
        closeArticleBtn: 'Kapat',
        exportTxt: 'TXT İndir',
        primaryTextLabel: 'Kur’an ve Hadis Metni',
        keyInsightsLabel: 'Temel İlkeler ve Bulgular',
        sourcesLabel: 'Güvenilir Kaynaklar',
        sectionCautionLabel: 'Uyarı ve Doktor Tavsiyesi',
        offlineEmpty: 'Henüz çevrimdışı sağlık makalesi kaydedilmedi.',
        minRead: 'dk okuma',
        noResults: 'Eşleşen sonuç bulunamadı.',
      };
    case 'id':
      return {
        kicker: 'Portal Kesehatan, Kebersihan & Edukasi Medis',
        title: 'Kesehatan & Kebersihan — Al-Qur’an, Hadis, Hikmah, Homeopati & Medis Modern',
        subtitle:
          'Kebutuhan setiap makhluk hidup: Prioritas utama Al-Qur’an, Hadis & riwayat Sahabat/Sahabiyah, dilanjutkan Hikmah/Ayurveda, Homeopati, dan Alopati beserta peringatan medis wajib.',
        tabAll: 'Semua 4 Pilar',
        tabQuranHadith: '1. Al-Qur’an, Hadis & Sahabat',
        tabHikmahAyurveda: '2. Hikmah & Ayurveda',
        tabHomeopathy: '3. Homeopati',
        tabAllopathy: '4. Alopati & Keamanan Obat',
        tabOffline: 'Tersimpan Offline',
        checklistBtn: 'Daftar Kebersihan Harian',
        checklistTitle: 'Kebiasaan Sehat Harian Menurut Sunnah & Sains Medis',
        checklistSubtitle: 'Tandai kebiasaan harian Anda (tersimpan lokal)',
        searchPlaceholder: 'Cari topik kesehatan, sahabat, atau obat...',
        saveAllOffline: 'Simpan Semua Offline',
        clearOffline: 'Hapus Cache Offline',
        savedOfflineLabel: 'Tersimpan Offline',
        saveOfflineBtn: 'Simpan Offline',
        removeOfflineBtn: 'Hapus',
        readArticleBtn: 'Baca Lengkap',
        closeArticleBtn: 'Tutup',
        exportTxt: 'Unduh TXT',
        primaryTextLabel: 'Dalil Al-Qur’an & Hadis',
        keyInsightsLabel: 'Prinsip & Poin Penting',
        sourcesLabel: 'Sumber Rujukan',
        sectionCautionLabel: 'Peringatan Medis & Konsultasi Dokter',
        offlineEmpty: 'Belum ada artikel kesehatan tersimpan offline.',
        minRead: 'menit baca',
        noResults: 'Tidak ditemukan artikel yang cocok.',
      };
    default:
      return {
        kicker: 'Universal Health, Hygiene & Medical Awareness Portal',
        title: 'Health & Hygiene — Quran & Hadith, Hikmah/Ayurveda, Homeopathy & Allopathy',
        subtitle:
          'Vital for every living being: Prioritizing Quran, Hadith & Sahaba/Sahabiyat healing traditions first, followed by Unani Hikmah & Ayurveda, Homeopathy, and Modern Allopathy—each paired with mandatory physician caution.',
        tabAll: 'All 4 Pillars',
        tabQuranHadith: '1. Quran, Hadith & Sahaba',
        tabHikmahAyurveda: '2. Hikmah & Ayurveda',
        tabHomeopathy: '3. Homeopathy',
        tabAllopathy: '4. Allopathy & Drug Safety',
        tabOffline: 'Offline Saved',
        checklistBtn: 'Daily Hygiene Checklist',
        checklistTitle: 'Daily Sunnah & Evidence-Based Preventive Hygiene',
        checklistSubtitle: 'Check off your daily wellness practices (saved locally)',
        searchPlaceholder: 'Search Quranic hygiene, Sahaba, Tibb, homeopathy, or allopathy...',
        saveAllOffline: 'Save All Offline',
        clearOffline: 'Clear Offline Cache',
        savedOfflineLabel: 'Saved Offline',
        saveOfflineBtn: 'Save Offline',
        removeOfflineBtn: 'Remove Offline',
        readArticleBtn: 'Read Full Guide',
        closeArticleBtn: 'Close Guide',
        exportTxt: 'Export TXT',
        primaryTextLabel: 'Quranic & Prophetic Text',
        keyInsightsLabel: 'Core Principles & Evidence',
        sourcesLabel: 'Verified Reference Sources',
        sectionCautionLabel: 'Mandatory Medical Caution',
        offlineEmpty: 'No health articles saved offline yet—tap Save All or bookmark any guide.',
        minRead: 'min read',
        noResults: 'No guides matched your search query.',
      };
  }
}

function getPillarIcon(pillar: HealthPillar) {
  switch (pillar) {
    case 'quran-hadith':
      return <BookOpen className="w-4 h-4 text-[var(--accent)]" />;
    case 'hikmah-ayurveda':
      return <Leaf className="w-4 h-4 text-[var(--emerald-ink)]" />;
    case 'homeopathy':
      return <FlaskConical className="w-4 h-4 text-[var(--accent)]" />;
    case 'allopathy':
      return <Stethoscope className="w-4 h-4 text-[var(--emerald-ink)]" />;
  }
}

export const HealthHygienePortal: React.FC<HealthHygienePortalProps> = ({
  uiLang = 'en',
  initialTab,
  onConsumeInitialTab,
}) => {
  const bucket = resolveInnerLangBucket(uiLang);
  const copy = useMemo(() => getHealthUiCopy(bucket), [bucket]);
  const inner = getInnerLocale(uiLang);
  const isRtl = isRtlLang(uiLang);
  const isUrduLike = bucket === 'ur';
  const cautionBanner = GLOBAL_HEALTH_CAUTION[bucket] || GLOBAL_HEALTH_CAUTION.en;

  const [activeTab, setActiveTab] = useState<HealthTab>(initialTab || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [showChecklist, setShowChecklist] = useState(false);

  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [checkedHabits, setCheckedHabits] = useState<string[]>([]);

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
      setSelectedArticleId(null);
      onConsumeInitialTab?.();
    }
  }, [initialTab, onConsumeInitialTab]);

  useEffect(() => {
    getSavedHealthArticleIds().then(setSavedIds).catch(() => {});
    getCheckedHygieneHabitIds().then(setCheckedHabits).catch(() => {});
  }, []);

  const handleTabToggle = (tab: HealthTab) => {
    startTransition(() => {
      setSelectedArticleId(null);
      if (tab === 'all') {
        setActiveTab('all');
      } else {
        setActiveTab(prev => (prev === tab ? 'all' : tab));
      }
    });
  };

  const handleToggleSave = async (id: string) => {
    const next = await toggleSavedHealthArticleId(id);
    setSavedIds(next);
  };

  const handleSaveAll = async () => {
    const next = await saveAllHealthArticleIds(HEALTH_ARTICLES.map(a => a.id));
    setSavedIds(next);
  };

  const handleClearOffline = async () => {
    const next = await clearSavedHealthArticles();
    setSavedIds(next);
  };

  const handleToggleHabit = async (habitId: string) => {
    const next = await toggleCheckedHygieneHabitId(habitId);
    setCheckedHabits(next);
  };

  const getArticleBadge = (art: HealthArticle) =>
    bucket === 'bn' ? art.badgeBn : isUrduLike || bucket === 'ar' ? art.badgeUr : art.badgeEn;

  const getArticleTitle = (art: HealthArticle) =>
    bucket === 'bn'
      ? art.titleBn
      : bucket === 'ar'
      ? art.titleAr
      : isUrduLike
      ? art.titleUr
      : art.titleEn;

  const getArticleSummary = (art: HealthArticle) =>
    bucket === 'bn'
      ? art.summaryBn
      : isUrduLike || bucket === 'ar'
      ? art.summaryUr
      : art.summaryEn;

  const getArticlePoints = (art: HealthArticle) =>
    bucket === 'bn'
      ? art.keyPointsBn
      : isUrduLike || bucket === 'ar'
      ? art.keyPointsUr
      : art.keyPointsEn;

  const getArticleCaution = (art: HealthArticle) =>
    bucket === 'bn'
      ? art.cautionBn
      : isUrduLike || bucket === 'ar'
      ? art.cautionUr
      : art.cautionEn;

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HEALTH_ARTICLES.filter(art => {
      if (activeTab === 'offline' && !savedIds.includes(art.id)) return false;
      if (
        activeTab !== 'all' &&
        activeTab !== 'offline' &&
        art.pillar !== activeTab
      ) {
        return false;
      }
      if (!q) return true;
      return (
        art.titleUr.toLowerCase().includes(q) ||
        art.titleAr.toLowerCase().includes(q) ||
        art.titleEn.toLowerCase().includes(q) ||
        art.titleBn.toLowerCase().includes(q) ||
        art.summaryUr.toLowerCase().includes(q) ||
        art.summaryEn.toLowerCase().includes(q) ||
        art.cautionUr.toLowerCase().includes(q) ||
        art.cautionEn.toLowerCase().includes(q) ||
        art.keyPointsUr.some(p => p.toLowerCase().includes(q)) ||
        art.keyPointsEn.some(p => p.toLowerCase().includes(q))
      );
    });
  }, [activeTab, savedIds, searchQuery]);

  const activeArticle = useMemo(
    () => HEALTH_ARTICLES.find(a => a.id === selectedArticleId) || null,
    [selectedArticleId]
  );

  const handleExportTxt = (art: HealthArticle) => {
    const lines = [
      `QASMI ECOSYSTEM 360 — HEALTH & HYGIENE PORTAL`,
      `=================================================`,
      `${cautionBanner.title}`,
      `${cautionBanner.body}`,
      ``,
      `TITLE: ${getArticleTitle(art)}`,
      `ARABIC TITLE: ${art.titleAr}`,
      ``,
      `SUMMARY:`,
      getArticleSummary(art),
      ``,
      ...(art.primaryText
        ? [
            `PRIMARY TEXT:`,
            art.primaryText.arabic,
            bucket === 'bn'
              ? art.primaryText.translationBn
              : isUrduLike || bucket === 'ar'
              ? art.primaryText.translationUr
              : art.primaryText.translationEn,
            ``,
          ]
        : []),
      `KEY POINTS:`,
      ...getArticlePoints(art).map((p, idx) => `${idx + 1}. ${p}`),
      ``,
      `SOURCES:`,
      ...art.sources.map(s => `- ${s.title} (${s.authorOrOrg})`),
      ``,
      `MANDATORY SECTION CAUTION:`,
      getArticleCaution(art),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${art.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const tabItems: { id: HealthTab; label: string; icon: React.ReactNode }[] = [
    { id: 'all', label: copy.tabAll, icon: <HeartPulse className="w-4 h-4" /> },
    { id: 'quran-hadith', label: copy.tabQuranHadith, icon: <BookOpen className="w-4 h-4" /> },
    { id: 'hikmah-ayurveda', label: copy.tabHikmahAyurveda, icon: <Leaf className="w-4 h-4" /> },
    { id: 'homeopathy', label: copy.tabHomeopathy, icon: <FlaskConical className="w-4 h-4" /> },
    { id: 'allopathy', label: copy.tabAllopathy, icon: <Stethoscope className="w-4 h-4" /> },
    {
      id: 'offline',
      label: `${copy.tabOffline} (${savedIds.length}/${HEALTH_ARTICLES.length})`,
      icon: <HardDrive className="w-4 h-4" />,
    },
  ];

  const habitPct = Math.round(
    (checkedHabits.length / Math.max(1, DAILY_HYGIENE_HABITS.length)) * 100
  );

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Portal Header Card */}
      <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-2 max-w-3xl">
          <p className="text-xs font-semibold text-[var(--emerald-ink)] flex items-center gap-2">
            <HeartPulse className="w-4 h-4" />
            <span>{copy.kicker}</span>
          </p>
          <h1
            className={`text-2xl sm:text-3xl font-extrabold text-[var(--ink)] ${
              isUrduLike ? 'font-urdu leading-relaxed' : 'font-display'
            }`}
          >
            {copy.title}
          </h1>
          <p className="text-sm text-[var(--ink-muted)] leading-relaxed">{copy.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 no-print shrink-0">
          <button
            type="button"
            aria-expanded={showChecklist}
            onClick={() => setShowChecklist(prev => !prev)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-bold transition-colors ${
              showChecklist
                ? 'bg-[var(--emerald-ink)] text-[#0A0F1D] border-[var(--emerald-ink)]'
                : 'bg-[var(--surface-alt)] text-[var(--ink)] border-[var(--hairline)] hover:border-[var(--emerald-ink)]'
            }`}
          >
            <ListChecks className="w-4 h-4" />
            <span>
              {copy.checklistBtn} ({checkedHabits.length}/{DAILY_HYGIENE_HABITS.length})
            </span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] text-[var(--ink)] hover:border-[var(--accent)] text-xs font-bold"
          >
            <Printer className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>{inner.quranInner.printPdf}</span>
          </button>
        </div>
      </div>

      {/* Mandatory Top Medical Caution & Educational Wellness Gift Banner */}
      <div className="rounded-2xl border border-amber-500/45 bg-amber-500/10 p-5 sm:p-6 space-y-2">
        <div className="flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <h2
              className={`text-sm sm:text-base font-extrabold text-amber-300 ${
                isUrduLike ? 'font-urdu leading-relaxed' : ''
              }`}
            >
              {cautionBanner.title}
            </h2>
            <p
              className={`text-xs sm:text-sm text-[var(--ink)] leading-relaxed ${
                isUrduLike ? 'font-urdu leading-loose' : ''
              }`}
            >
              {cautionBanner.body}
            </p>
          </div>
        </div>
      </div>

      {/* Collapsible Daily Islamic & Medical Hygiene Checklist (ON/OFF Toggle) */}
      {showChecklist && (
        <div className="rounded-2xl border border-[var(--emerald-ink)]/50 bg-[var(--surface)] p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--hairline)]">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2 text-sm font-bold text-[var(--emerald-ink)]">
                <Activity className="w-4 h-4" />
                <span>{copy.checklistTitle}</span>
              </div>
              <p className="text-xs text-[var(--ink-muted)]">
                {copy.checklistSubtitle} · {habitPct}%
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowChecklist(false)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[var(--surface-alt)] border border-[var(--hairline)] text-xs font-bold text-[var(--ink-muted)] hover:text-[var(--ink)]"
            >
              <X className="w-3.5 h-3.5" />
              <span>{inner.homeExtra.close}</span>
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            {DAILY_HYGIENE_HABITS.map(habit => {
              const checked = checkedHabits.includes(habit.id);
              const titleText =
                bucket === 'bn'
                  ? habit.titleBn
                  : isUrduLike || bucket === 'ar'
                  ? habit.titleUr
                  : habit.titleEn;
              const benefitText =
                isUrduLike || bucket === 'ar' ? habit.medicalBenefitUr : habit.medicalBenefitEn;
              const refText =
                isUrduLike || bucket === 'ar' ? habit.sunnahRefUr : habit.sunnahRefEn;
              return (
                <button
                  key={habit.id}
                  type="button"
                  aria-pressed={checked}
                  onClick={() => handleToggleHabit(habit.id)}
                  className={`text-start rounded-xl border p-4 flex items-start gap-3 transition-colors ${
                    checked
                      ? 'bg-[var(--emerald-ink)]/15 border-[var(--emerald-ink)]'
                      : 'bg-[var(--canvas)]/60 border-[var(--hairline)] hover:border-[var(--accent)]/50'
                  }`}
                >
                  <CheckCircle2
                    className={`w-5 h-5 shrink-0 mt-0.5 ${
                      checked ? 'text-[var(--emerald-ink)]' : 'text-[var(--ink-muted)]'
                    }`}
                  />
                  <div className="space-y-1">
                    <div
                      className={`text-xs sm:text-sm font-bold text-[var(--ink)] ${
                        isUrduLike ? 'font-urdu leading-relaxed' : ''
                      }`}
                    >
                      {titleText}
                    </div>
                    <div className="text-[11px] text-[var(--accent)] font-medium">{refText}</div>
                    <div className="text-[11px] text-[var(--ink-muted)] leading-relaxed">
                      {benefitText}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 4-Pillar + Offline Tabs with strict ON/OFF tap-to-toggle */}
      <div className="flex flex-wrap gap-2 no-print">
        {tabItems.map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => handleTabToggle(tab.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-colors duration-100 ${
                isActive
                  ? 'bg-[var(--accent)] text-[#0A0F1D] border-[var(--accent)] shadow-md'
                  : 'bg-[var(--surface)] text-[var(--ink-muted)] border-[var(--hairline)] hover:border-[var(--accent)]/60 hover:text-[var(--ink)]'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Search & Offline Controls */}
      <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-4 flex flex-col lg:flex-row lg:items-center gap-3 no-print">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[var(--ink-muted)] absolute top-1/2 -translate-y-1/2 start-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder={copy.searchPlaceholder}
            className="w-full ps-9 pe-9 py-2.5 rounded-xl bg-[var(--canvas)] border border-[var(--hairline)] text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--accent)]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute top-1/2 -translate-y-1/2 end-2.5 text-[var(--ink-muted)] hover:text-[var(--ink)]"
              aria-label={inner.homeExtra.close}
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleSaveAll}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--emerald-ink)]/15 border border-[var(--emerald-ink)]/50 text-[var(--emerald-ink)] text-xs font-bold hover:bg-[var(--emerald-ink)]/25"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{copy.saveAllOffline}</span>
          </button>
          {savedIds.length > 0 && (
            <button
              type="button"
              onClick={handleClearOffline}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[var(--surface-alt)] border border-[var(--hairline)] text-[var(--ink-muted)] hover:text-red-400 text-xs font-bold"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{copy.clearOffline}</span>
            </button>
          )}
        </div>
      </div>

      {/* Active Full Article Reader Panel */}
      {activeArticle && (
        <article className="rounded-2xl border border-[var(--accent)]/60 bg-[var(--surface)] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[var(--hairline)]">
            <div className="space-y-1.5 max-w-3xl">
              <div className="flex items-center gap-2 text-xs text-[var(--accent)] font-semibold">
                {getPillarIcon(activeArticle.pillar)}
                <span>{getArticleBadge(activeArticle)}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[var(--ink-muted)] font-num">
                  {activeArticle.readMinutes} {copy.minRead}
                </span>
              </div>
              <h2
                className={`text-xl sm:text-2xl font-extrabold text-[var(--ink)] ${
                  isUrduLike ? 'font-urdu leading-relaxed' : 'font-display'
                }`}
              >
                {getArticleTitle(activeArticle)}
              </h2>
              <p dir="rtl" className="text-sm font-arabic text-[var(--accent)]">
                {activeArticle.titleAr}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 no-print">
              <button
                type="button"
                onClick={() => handleToggleSave(activeArticle.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold ${
                  savedIds.includes(activeArticle.id)
                    ? 'bg-[var(--emerald-ink)]/20 border-[var(--emerald-ink)] text-[var(--emerald-ink)]'
                    : 'bg-[var(--surface-alt)] border-[var(--hairline)] text-[var(--ink)]'
                }`}
              >
                <HardDrive className="w-3.5 h-3.5" />
                <span>
                  {savedIds.includes(activeArticle.id)
                    ? copy.removeOfflineBtn
                    : copy.saveOfflineBtn}
                </span>
              </button>
              <button
                type="button"
                onClick={() => handleExportTxt(activeArticle)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--surface-alt)] border border-[var(--hairline)] text-[var(--ink)] hover:border-[var(--accent)] text-xs font-bold"
              >
                <Download className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>{copy.exportTxt}</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedArticleId(null)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent)] text-[#0A0F1D] text-xs font-bold"
              >
                <X className="w-3.5 h-3.5" />
                <span>{copy.closeArticleBtn}</span>
              </button>
            </div>
          </div>

          <p
            className={`text-sm sm:text-base text-[var(--ink)] leading-relaxed ${
              isUrduLike ? 'font-urdu leading-loose' : ''
            }`}
          >
            {getArticleSummary(activeArticle)}
          </p>

          {activeArticle.primaryText && (
            <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--canvas)]/70 p-5 space-y-3">
              <div className="text-xs font-bold text-[var(--accent)]">
                {copy.primaryTextLabel} ·{' '}
                {isUrduLike || bucket === 'ar'
                  ? activeArticle.primaryText.labelUr
                  : activeArticle.primaryText.labelEn}
              </div>
              <p
                dir="rtl"
                className="font-arabic text-lg sm:text-xl leading-loose text-[var(--accent)]"
              >
                {activeArticle.primaryText.arabic}
              </p>
              <p
                className={`text-xs sm:text-sm text-[var(--ink)] leading-relaxed ${
                  isUrduLike ? 'font-urdu leading-loose' : ''
                }`}
              >
                {bucket === 'bn'
                  ? activeArticle.primaryText.translationBn
                  : isUrduLike || bucket === 'ar'
                  ? activeArticle.primaryText.translationUr
                  : activeArticle.primaryText.translationEn}
              </p>
            </div>
          )}

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-[var(--emerald-ink)]">
              {copy.keyInsightsLabel}
            </h3>
            <ul className="space-y-2.5">
              {getArticlePoints(activeArticle).map((pt, i) => (
                <li
                  key={i}
                  className={`rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)]/50 p-3.5 text-xs sm:text-sm text-[var(--ink)] leading-relaxed flex items-start gap-2.5 ${
                    isUrduLike ? 'font-urdu leading-loose' : ''
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 text-[var(--emerald-ink)] shrink-0 mt-1" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-bold text-[var(--ink-muted)]">{copy.sourcesLabel}</h3>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {activeArticle.sources.map((src, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[var(--hairline)] bg-[var(--canvas)]/60 p-3 text-xs"
                >
                  <div className="font-bold text-[var(--ink)]">{src.title}</div>
                  <div className="text-[var(--ink-muted)] mt-0.5">{src.authorOrOrg}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Mandatory Section-Specific Caution inside Full Reader */}
          <div className="rounded-xl border border-amber-500/45 bg-amber-500/10 p-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="text-xs font-extrabold text-amber-300">
                {copy.sectionCautionLabel}
              </div>
              <p
                className={`text-xs sm:text-sm text-[var(--ink)] leading-relaxed ${
                  isUrduLike ? 'font-urdu leading-loose' : ''
                }`}
              >
                {getArticleCaution(activeArticle)}
              </p>
            </div>
          </div>
        </article>
      )}

      {/* Articles Cards Grid */}
      {filteredArticles.length === 0 ? (
        <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-8 text-center text-sm text-[var(--ink-muted)]">
          {activeTab === 'offline' ? copy.offlineEmpty : copy.noResults}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-5">
          {filteredArticles.map(art => {
            const isSaved = savedIds.includes(art.id);
            const isSelected = selectedArticleId === art.id;
            return (
              <div
                key={art.id}
                className={`rounded-2xl border bg-[var(--surface)] p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors ${
                  isSelected
                    ? 'border-[var(--accent)]'
                    : 'border-[var(--hairline)] hover:border-[var(--accent)]/50'
                }`}
              >
                <div className="space-y-3">
                  {/* Quiet Typographic Metadata (no badge clutter) */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 text-[var(--accent)] font-semibold">
                      {getPillarIcon(art.pillar)}
                      <span>{getArticleBadge(art)}</span>
                      <span aria-hidden="true" className="text-[var(--ink-muted)]">
                        ·
                      </span>
                      <span className="text-[var(--ink-muted)] font-num">
                        {art.readMinutes} {copy.minRead}
                      </span>
                    </div>
                    {isSaved && (
                      <span className="text-[11px] font-bold text-[var(--emerald-ink)]">
                        ✓ {copy.savedOfflineLabel}
                      </span>
                    )}
                  </div>

                  <h3
                    className={`text-base sm:text-lg font-extrabold text-[var(--ink)] ${
                      isUrduLike ? 'font-urdu leading-relaxed' : ''
                    }`}
                  >
                    {getArticleTitle(art)}
                  </h3>

                  <p
                    className={`text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed ${
                      isUrduLike ? 'font-urdu leading-loose' : ''
                    }`}
                  >
                    {getArticleSummary(art)}
                  </p>

                  {/* Every Section Card displays its own Caution Note visibly */}
                  <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <p
                      className={`text-[11px] sm:text-xs text-[var(--ink)] leading-relaxed ${
                        isUrduLike ? 'font-urdu leading-relaxed' : ''
                      }`}
                    >
                      <strong className="text-amber-300">{copy.sectionCautionLabel}: </strong>
                      {getArticleCaution(art)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--hairline)] no-print">
                  <button
                    type="button"
                    aria-expanded={isSelected}
                    onClick={() =>
                      setSelectedArticleId(prev => (prev === art.id ? null : art.id))
                    }
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                      isSelected
                        ? 'bg-[var(--surface-alt)] border border-[var(--accent)] text-[var(--accent)]'
                        : 'bg-[var(--accent)] text-[#0A0F1D] hover:opacity-90'
                    }`}
                  >
                    {isSelected ? copy.closeArticleBtn : copy.readArticleBtn}
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleToggleSave(art.id)}
                      className={`px-3 py-2 rounded-xl border text-xs font-bold ${
                        isSaved
                          ? 'bg-[var(--emerald-ink)]/15 border-[var(--emerald-ink)] text-[var(--emerald-ink)]'
                          : 'bg-[var(--surface-alt)] border-[var(--hairline)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {isSaved ? copy.removeOfflineBtn : copy.saveOfflineBtn}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleExportTxt(art)}
                      className="p-2 rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] text-[var(--ink-muted)] hover:text-[var(--accent)]"
                      title={copy.exportTxt}
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
