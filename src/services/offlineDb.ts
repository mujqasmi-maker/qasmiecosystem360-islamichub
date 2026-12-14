import bundledRaw from '../data/bundledSurahs.json';
import bundledHadithRaw from '../data/bundledHadith.json';
import { HADITH_BOOKS, HadithBookId } from '../data/hadithBooksMeta';

export interface AyahRecord {
  numberInSurah: number;
  numberGlobal: number;
  uthmani: string;
  indopak: string;
  urdu: string;
  bangla?: string;
  english: string;
  page: number;
  juz: number;
  ruku: number;
  hizbQuarter: number;
  sajda: boolean;
}

export interface SurahRecord {
  surah: number;
  ayahs: AyahRecord[];
}

export interface MushafPageAyah extends AyahRecord {
  surah: number;
}

export interface BookmarkRecord {
  id: string; // e.g. "surah:2:255" | "page:42" | "hadith:bukhari:1"
  type: 'ayah' | 'page' | 'hadith';
  surah: number;
  ayah?: number;
  page: number;
  juz: number;
  bookId?: HadithBookId;
  hadithNum?: number;
  note: string;
  createdAt: number;
}

export type HifzStatus = 'none' | 'reading' | 'memorizing' | 'memorized';

export interface HifzProgressItem {
  key: string; // "surah:36" or "juz:30"
  status: HifzStatus;
  revisionCount: number;
  updatedAt: number;
}

export interface LastReadState {
  mode: 'mushaf' | 'surah';
  surah: number;
  ayah: number;
  page: number;
  juz: number;
  script: 'indopak' | 'uthmani';
  updatedAt: number;
}

export interface SearchHit {
  surah: number;
  ayah: number;
  page: number;
  juz: number;
  uthmani: string;
  indopak: string;
  urdu: string;
  bangla?: string;
  english: string;
}

export interface HadithEntry {
  n: number;
  sec: number;
  ar: string;
  ur: string;
  bn?: string;
  en: string;
  grades: string[];
}

export interface HadithBookPack {
  bookId: HadithBookId;
  sections: Record<string, string>;
  hadiths: HadithEntry[];
  downloadedAt: number;
}

export interface HadithSectionPack {
  id: string; // `${bookId}:${sec}`
  bookId: HadithBookId;
  sectionNum: number;
  sectionTitle: string;
  hadiths: HadithEntry[];
}

export interface HadithSearchHit {
  bookId: HadithBookId;
  hadith: HadithEntry;
  sectionTitle: string;
}

const DB_NAME = 'qasmi_islamic_hub_v1';
const DB_VERSION = 4;
const STORE_SURAHS = 'quran_surahs';
const STORE_TAFSIRS = 'tafsirs';
const STORE_BOOKMARKS = 'bookmarks';
const STORE_HIFZ = 'hifz_progress';
const STORE_META = 'meta';
const STORE_HADITH_BOOKS = 'hadith_books';
const STORE_HADITH_SECTIONS = 'hadith_sections';
const STORE_DARS_PACKS = 'dars_packs';
const STORE_DARS_NOTES = 'dars_notes';
const STORE_SCHOLARLY_BOOKS = 'scholarly_books';

const BUNDLED_SURAHS = bundledRaw as Record<string, SurahRecord>;
const BUNDLED_HADITH = bundledHadithRaw as {
  sectionsByBook: Record<string, Record<string, string>>;
  starterPacks: Record<string, HadithEntry[]>;
};

let dbPromise: Promise<IDBDatabase> | null = null;
let fullDatasetPromise: Promise<SurahRecord[]> | null = null;

function openDb(): Promise<IDBDatabase> {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_SURAHS)) {
        db.createObjectStore(STORE_SURAHS, { keyPath: 'surah' });
      }
      if (!db.objectStoreNames.contains(STORE_TAFSIRS)) {
        db.createObjectStore(STORE_TAFSIRS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_BOOKMARKS)) {
        db.createObjectStore(STORE_BOOKMARKS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_HIFZ)) {
        db.createObjectStore(STORE_HIFZ, { keyPath: 'key' });
      }
      if (!db.objectStoreNames.contains(STORE_META)) {
        db.createObjectStore(STORE_META, { keyPath: 'key' });
      }
      if (!db.objectStoreNames.contains(STORE_HADITH_BOOKS)) {
        db.createObjectStore(STORE_HADITH_BOOKS, { keyPath: 'bookId' });
      }
      if (!db.objectStoreNames.contains(STORE_HADITH_SECTIONS)) {
        db.createObjectStore(STORE_HADITH_SECTIONS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_DARS_PACKS)) {
        db.createObjectStore(STORE_DARS_PACKS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_DARS_NOTES)) {
        db.createObjectStore(STORE_DARS_NOTES, { keyPath: 'bookKey' });
      }
      if (!db.objectStoreNames.contains(STORE_SCHOLARLY_BOOKS)) {
        db.createObjectStore(STORE_SCHOLARLY_BOOKS, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return dbPromise;
}

async function idbGet<T>(storeName: string, key: IDBValidKey): Promise<T | undefined> {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).get(key);
      req.onsuccess = () => resolve(req.result as T | undefined);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return undefined;
  }
}

async function idbPut<T>(storeName: string, value: T): Promise<void> {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).put(value);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function idbPutBatch<T>(storeName: string, values: T[]): Promise<void> {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    for (const v of values) store.put(v);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function idbGetAll<T>(storeName: string): Promise<T[]> {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).getAll();
      req.onsuccess = () => resolve((req.result as T[]) || []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

async function idbGetAllKeys(storeName: string): Promise<IDBValidKey[]> {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).getAllKeys();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

async function idbDelete(storeName: string, key: IDBValidKey): Promise<void> {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function idbClear(storeName: string): Promise<void> {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

type CompactUthmaniSurah = {
  n: number;
  a: [number, number, string, number, number, number, number, number][];
};

let banglaQuranPromise: Promise<string[][]> | null = null;

async function fetchLocalBanglaDataset(): Promise<string[][]> {
  if (banglaQuranPromise) return banglaQuranPromise;
  banglaQuranPromise = fetch('/data/quran-bangla.json')
    .then(r => (r.ok ? r.json() : []))
    .catch(() => []);
  return banglaQuranPromise;
}

async function fetchLocalFullDataset(
  onProgress?: (pct: number, label: string) => void
): Promise<SurahRecord[]> {
  if (fullDatasetPromise) return fullDatasetPromise;

  fullDatasetPromise = (async () => {
    onProgress?.(10, 'قرآنی متن (عثمانی رسم الخط) ڈاؤن لوڈ ہو رہا ہے...');
    const uthRes = await fetch('/data/quran-uthmani.json');
    if (!uthRes.ok) throw new Error('Uthmani dataset unavailable');
    const uth: CompactUthmaniSurah[] = await uthRes.json();

    onProgress?.(32, 'برصغیر حفاظی رسم الخط (Indo-Pak) لوڈ ہو رہا ہے...');
    const ipRes = await fetch('/data/quran-indopak.json');
    const ip: string[][] = ipRes.ok ? await ipRes.json() : [];

    onProgress?.(54, 'اردو ترجمہ لوڈ ہو رہا ہے...');
    const urRes = await fetch('/data/quran-urdu.json');
    const ur: string[][] = urRes.ok ? await urRes.json() : [];

    onProgress?.(72, 'بنگلہ ترجمہ (مولانا محی الدین خانؒ) لوڈ ہو رہا ہے...');
    const bn = await fetchLocalBanglaDataset();

    onProgress?.(86, 'انگریزی ترجمہ لوڈ ہو رہا ہے...');
    const enRes = await fetch('/data/quran-english.json');
    const en: string[][] = enRes.ok ? await enRes.json() : [];

    const records: SurahRecord[] = uth.map((s, sIdx) => ({
      surah: s.n,
      ayahs: s.a.map((row, aIdx) => ({
        numberInSurah: row[0],
        numberGlobal: row[1],
        uthmani: row[2],
        indopak: ip[sIdx]?.[aIdx] || row[2],
        urdu: ur[sIdx]?.[aIdx] || '',
        bangla: bn[sIdx]?.[aIdx] || '',
        english: en[sIdx]?.[aIdx] || '',
        page: row[3],
        juz: row[4],
        ruku: row[5],
        hizbQuarter: row[6],
        sajda: row[7] === 1,
      })),
    }));

    return records;
  })();

  try {
    return await fullDatasetPromise;
  } catch (err) {
    fullDatasetPromise = null;
    throw err;
  }
}

async function hydrateSurahBanglaIfMissing(record: SurahRecord): Promise<SurahRecord> {
  if (record.ayahs[0]?.bangla) return record;
  const bn = await fetchLocalBanglaDataset();
  const sArr = bn[record.surah - 1];
  if (!sArr || sArr.length === 0) return record;
  const updated: SurahRecord = {
    ...record,
    ayahs: record.ayahs.map((a, idx) => ({
      ...a,
      bangla: a.bangla || sArr[a.numberInSurah - 1] || sArr[idx] || '',
    })),
  };
  idbPut(STORE_SURAHS, updated).catch(() => {});
  return updated;
}

/**
 * Retrieve a single Surah (1..114) from IndexedDB -> Bundled core -> Local /data/*.json -> External API fallback
 */
export async function getSurah(surahNumber: number): Promise<{ record: SurahRecord; source: 'offline' | 'bundled' | 'network' }> {
  const cached = await idbGet<SurahRecord>(STORE_SURAHS, surahNumber);
  if (cached && cached.ayahs?.length) {
    return { record: await hydrateSurahBanglaIfMissing(cached), source: 'offline' };
  }

  const bundled = BUNDLED_SURAHS[String(surahNumber)];
  if (bundled) {
    return { record: bundled, source: 'bundled' };
  }

  try {
    const all = await fetchLocalFullDataset();
    await idbPutBatch(STORE_SURAHS, all);
    const target = all.find(r => r.surah === surahNumber);
    if (target) return { record: target, source: 'network' };
  } catch {
    // Fallback to public API for single surah if /data/*.json failed
  }

  const [uthRes, urRes, enRes] = await Promise.all([
    fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/quran-uthmani`),
    fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/ur.jalandhry`).catch(() => null),
    fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/en.sahih`).catch(() => null),
  ]);
  if (!uthRes.ok) throw new Error('قرآنی سورت لوڈ نہیں ہو سکی — انٹرنیٹ کنکشن چیک کریں۔');
  const uthJson = await uthRes.json();
  const urJson = urRes && urRes.ok ? await urRes.json() : null;
  const enJson = enRes && enRes.ok ? await enRes.json() : null;

  const ayahs: AyahRecord[] = uthJson.data.ayahs.map(
    (
      a: {
        numberInSurah: number;
        number: number;
        text: string;
        page: number;
        juz: number;
        ruku: number;
        hizbQuarter: number;
        sajda: boolean | object;
      },
      idx: number
    ) => ({
      numberInSurah: a.numberInSurah,
      numberGlobal: a.number,
      uthmani: a.text,
      indopak: a.text,
      urdu: urJson?.data?.ayahs?.[idx]?.text || '',
      english: enJson?.data?.ayahs?.[idx]?.text || '',
      page: a.page,
      juz: a.juz,
      ruku: a.ruku,
      hizbQuarter: a.hizbQuarter,
      sajda: Boolean(a.sajda),
    })
  );
  const record: SurahRecord = { surah: surahNumber, ayahs };
  await idbPut(STORE_SURAHS, record);
  return { record, source: 'network' };
}

export type ExtraQuranLang = 'hi' | 'tr' | 'id';

const EXTRA_EDITION_SLUGS: Record<ExtraQuranLang, string> = {
  hi: 'hi.hindi',
  tr: 'tr.diyanet',
  id: 'id.indonesian',
};

const extraTranslationMemoryCache = new Map<string, string[]>();

/**
 * Retrieve cached or network Quran verse translations for Hindi, Turkish, and Indonesian (1-based ayah index mapped at idx = ayah - 1)
 */
export async function getSurahExtraTranslation(
  surahNumber: number,
  lang: ExtraQuranLang
): Promise<string[]> {
  const cacheKey = `${lang}:${surahNumber}`;
  const mem = extraTranslationMemoryCache.get(cacheKey);
  if (mem) return mem;

  const metaKey = `quran_extra:${cacheKey}`;
  const cached = await idbGet<{ key: string; value: string[] }>(STORE_META, metaKey);
  if (cached?.value?.length) {
    extraTranslationMemoryCache.set(cacheKey, cached.value);
    return cached.value;
  }

  try {
    const edition = EXTRA_EDITION_SLUGS[lang];
    const res = await fetch(
      `https://api.alquran.cloud/v1/surah/${surahNumber}/${edition}`
    );
    if (!res.ok) return [];
    const json = await res.json();
    const list: string[] = Array.isArray(json?.data?.ayahs)
      ? json.data.ayahs.map((a: { text?: string }) => a.text || '')
      : [];
    if (list.length > 0) {
      extraTranslationMemoryCache.set(cacheKey, list);
      idbPut(STORE_META, { key: metaKey, value: list }).catch(() => {});
    }
    return list;
  } catch {
    return [];
  }
}

/**
 * Retrieve all ayahs on a specific Madani Mushaf page (1..604)
 */
export async function getMushafPage(pageNumber: number): Promise<{ ayahs: MushafPageAyah[]; isOfflineReady: boolean }> {
  const clamped = Math.max(1, Math.min(604, pageNumber));
  let allSurahs = await idbGetAll<SurahRecord>(STORE_SURAHS);
  let isOfflineReady = allSurahs.length === 114;

  if (allSurahs.length < 114) {
    try {
      const all = await fetchLocalFullDataset();
      await idbPutBatch(STORE_SURAHS, all);
      allSurahs = all;
      isOfflineReady = true;
    } catch {
      // Fall back to whatever is in IDB + bundled
      const merged = new Map<number, SurahRecord>();
      for (const b of Object.values(BUNDLED_SURAHS)) merged.set(b.surah, b);
      for (const s of allSurahs) merged.set(s.surah, s);
      allSurahs = Array.from(merged.values()).sort((a, b) => a.surah - b.surah);
    }
  } else {
    allSurahs.sort((a, b) => a.surah - b.surah);
  }

  const ayahs: MushafPageAyah[] = [];
  const needBn = allSurahs.some(s => s.ayahs.some(a => a.page === clamped && !a.bangla));
  const bnAll = needBn ? await fetchLocalBanglaDataset() : [];

  for (const s of allSurahs) {
    const sBn = bnAll[s.surah - 1];
    for (const a of s.ayahs) {
      if (a.page === clamped) {
        ayahs.push({
          ...a,
          bangla: a.bangla || sBn?.[a.numberInSurah - 1] || '',
          surah: s.surah,
        });
      }
    }
  }

  // If offline and user hasn't cached all 114 surahs yet, attempt single-page API fallback
  if (ayahs.length === 0) {
    const res = await fetch(`https://api.alquran.cloud/v1/page/${clamped}/quran-uthmani`);
    if (!res.ok) throw new Error('صفحہ لوڈ نہیں ہو سکا۔ پہلے مکمل قرآن آف لائن محفوظ کر لیں۔');
    const json = await res.json();
    const list = json.data.ayahs || [];
    for (const a of list) {
      ayahs.push({
        surah: a.surah.number,
        numberInSurah: a.numberInSurah,
        numberGlobal: a.number,
        uthmani: a.text,
        indopak: a.text,
        urdu: '',
        bangla: '',
        english: '',
        page: a.page,
        juz: a.juz,
        ruku: a.ruku,
        hizbQuarter: a.hizbQuarter,
        sajda: Boolean(a.sajda),
      });
    }
  }

  return { ayahs, isOfflineReady };
}

/**
 * 1-Click Full Quran Offline Download into IndexedDB
 */
export async function downloadFullQuranOffline(
  onProgress?: (pct: number, label: string) => void
): Promise<number> {
  const all = await fetchLocalFullDataset(onProgress);
  onProgress?.(92, 'آف لائن ڈیٹابیس (IndexedDB) میں محفوظ کیا جا رہا ہے...');
  await idbPutBatch(STORE_SURAHS, all);
  await idbPut(STORE_META, { key: 'fullQuranDownloadedAt', value: Date.now() });
  onProgress?.(100, 'مکمل قرآنِ مجید (114 سورتیں / 604 صفحات) آف لائن محفوظ ہو گیا!');
  return all.length;
}

/**
 * Download specific Para (Juz 1..30) into IndexedDB
 */
export async function downloadJuzOffline(
  startSurah: number,
  endSurah: number,
  onProgress?: (pct: number, label: string) => void
): Promise<void> {
  const all = await fetchLocalFullDataset(onProgress);
  const subset = all.filter(s => s.surah >= startSurah && s.surah <= endSurah);
  await idbPutBatch(STORE_SURAHS, subset);
  onProgress?.(100, 'منتخب پارہ آف لائن محفوظ ہو گیا!');
}

function extractTafsirAyahMap(json: unknown): Record<number, string> {
  const rawList: { ayah?: number; text?: string }[] = Array.isArray(json)
    ? json
    : (json as { ayahs?: { ayah?: number; text?: string }[] })?.ayahs || [];
  const map: Record<number, string> = {};
  rawList.forEach((item, idx) => {
    const key = typeof item.ayah === 'number' ? item.ayah : idx + 1;
    if (item.text) map[key] = item.text;
  });
  return map;
}

/**
 * Fetch Tafsir for a Surah with IndexedDB persistence (handles both array & { ayah } schemas)
 */
export async function getSurahTafsir(
  editionSlug: string,
  surahNumber: number
): Promise<{ ayahs: Record<number, string>; fromOffline: boolean }> {
  const id = `${editionSlug}:${surahNumber}`;
  const cached = await idbGet<{ id: string; ayahs: Record<number, string> }>(STORE_TAFSIRS, id);
  if (cached && Object.keys(cached.ayahs || {}).length > 0) {
    return { ayahs: cached.ayahs, fromOffline: true };
  }

  const url = `https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/${editionSlug}/${surahNumber}.json`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('تفسیر دستیاب نہیں ہو سکی۔');
  const json = await res.json();
  const map = extractTafsirAyahMap(json);
  await idbPut(STORE_TAFSIRS, { id, edition: editionSlug, surah: surahNumber, ayahs: map });
  return { ayahs: map, fromOffline: false };
}

/**
 * Download an entire Tafsir edition (1..114) into IndexedDB with progress & abort signal
 */
export async function downloadTafsirEditionOffline(
  editionSlug: string,
  onProgress: (completed: number, total: number) => void,
  signal?: AbortSignal
): Promise<number> {
  let saved = 0;
  const existingKeys = new Set(
    (await idbGetAllKeys(STORE_TAFSIRS)).map(k => String(k))
  );

  const batchSize = 6;
  for (let start = 1; start <= 114; start += batchSize) {
    if (signal?.aborted) break;
    const batch: Promise<void>[] = [];
    for (let s = start; s < Math.min(115, start + batchSize); s++) {
      const id = `${editionSlug}:${s}`;
      if (existingKeys.has(id)) {
        saved++;
        onProgress(saved, 114);
        continue;
      }
      batch.push(
        fetch(`https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/${editionSlug}/${s}.json`, { signal })
          .then(async r => {
            if (!r.ok) return;
            const json = await r.json();
            const map = extractTafsirAyahMap(json);
            await idbPut(STORE_TAFSIRS, { id, edition: editionSlug, surah: s, ayahs: map });
            saved++;
            onProgress(saved, 114);
          })
          .catch(() => {
            // Skip single surah error so batch keeps moving
          })
      );
    }
    await Promise.all(batch);
  }
  return saved;
}

/**
 * Offline & Bundled Quran Search (normalizes Arabic tashkeel)
 */
export function normalizeArabic(text: string): string {
  return text
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .trim();
}

export async function searchOfflineQuran(rawQuery: string, limit = 40): Promise<{ hits: SearchHit[]; searchedSurahs: number }> {
  const q = rawQuery.trim();
  if (!q) return { hits: [], searchedSurahs: 0 };

  const idbSurahs = await idbGetAll<SurahRecord>(STORE_SURAHS);
  const map = new Map<number, SurahRecord>();
  for (const b of Object.values(BUNDLED_SURAHS)) map.set(b.surah, b);
  for (const s of idbSurahs) map.set(s.surah, s);

  const surahs = Array.from(map.values()).sort((a, b) => a.surah - b.surah);
  const normQ = normalizeArabic(q).toLowerCase();
  const lowerQ = q.toLowerCase();
  const hits: SearchHit[] = [];

  for (const s of surahs) {
    for (const a of s.ayahs) {
      const arNorm = normalizeArabic(a.uthmani);
      const match =
        arNorm.includes(normQ) ||
        a.urdu.includes(q) ||
        (a.bangla || '').includes(q) ||
        a.english.toLowerCase().includes(lowerQ) ||
        `${s.surah}:${a.numberInSurah}` === q;

      if (match) {
        hits.push({
          surah: s.surah,
          ayah: a.numberInSurah,
          page: a.page,
          juz: a.juz,
          uthmani: a.uthmani,
          indopak: a.indopak,
          urdu: a.urdu,
          bangla: a.bangla,
          english: a.english,
        });
        if (hits.length >= limit) return { hits, searchedSurahs: surahs.length };
      }
    }
  }
  return { hits, searchedSurahs: surahs.length };
}

/**
 * Bookmarks CRUD
 */
export async function getBookmarks(): Promise<BookmarkRecord[]> {
  const list = await idbGetAll<BookmarkRecord>(STORE_BOOKMARKS);
  return list.sort((a, b) => b.createdAt - a.createdAt);
}

export async function saveBookmark(bm: BookmarkRecord): Promise<void> {
  await idbPut(STORE_BOOKMARKS, bm);
}

export async function removeBookmark(id: string): Promise<void> {
  await idbDelete(STORE_BOOKMARKS, id);
}

/**
 * Hifz Progress CRUD
 */
export async function getAllHifzProgress(): Promise<Record<string, HifzProgressItem>> {
  const list = await idbGetAll<HifzProgressItem>(STORE_HIFZ);
  const out: Record<string, HifzProgressItem> = {};
  for (const item of list) out[item.key] = item;
  return out;
}

export async function setHifzProgress(item: HifzProgressItem): Promise<void> {
  await idbPut(STORE_HIFZ, item);
}

/**
 * Last Read Persistence
 */
export async function getLastRead(): Promise<LastReadState | null> {
  const res = await idbGet<{ key: string; value: LastReadState }>(STORE_META, 'lastRead');
  return res?.value || null;
}

export async function saveLastRead(state: LastReadState): Promise<void> {
  await idbPut(STORE_META, { key: 'lastRead', value: state });
}

/**
 * Storage Stats for Offline Library Manager
 */
export interface OfflineStats {
  cachedSurahsCount: number;
  cachedTafsirCounts: Record<string, number>;
  estimatedBytesUsed: number | null;
  estimatedBytesQuota: number | null;
}

export async function getOfflineStats(): Promise<OfflineStats> {
  const surahKeys = await idbGetAllKeys(STORE_SURAHS);
  const tafsirKeys = await idbGetAllKeys(STORE_TAFSIRS);
  const cachedTafsirCounts: Record<string, number> = {};
  for (const k of tafsirKeys) {
    const [slug] = String(k).split(':');
    if (slug) cachedTafsirCounts[slug] = (cachedTafsirCounts[slug] || 0) + 1;
  }

  let estimatedBytesUsed: number | null = null;
  let estimatedBytesQuota: number | null = null;
  if (navigator.storage?.estimate) {
    try {
      const est = await navigator.storage.estimate();
      estimatedBytesUsed = est.usage ?? null;
      estimatedBytesQuota = est.quota ?? null;
    } catch {
      // Ignore unsupported
    }
  }

  return {
    cachedSurahsCount: surahKeys.length,
    cachedTafsirCounts,
    estimatedBytesUsed,
    estimatedBytesQuota,
  };
}

export async function clearOfflineQuranCache(): Promise<void> {
  await idbClear(STORE_SURAHS);
}

export async function clearOfflineTafsirCache(): Promise<void> {
  await idbClear(STORE_TAFSIRS);
}

/* ============================================================================
   HADITH PORTAL OFFLINE ENGINE (Sahih Sittah + Muwatta + Arbaeen)
   ============================================================================ */

const HADITH_API_BASE = 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions';

const RIYAD_SECTIONS_MAP: Record<string, string> = {
  '0': 'كتاب المقدمات (کتاب المقدمات — اخلاص، توبہ، صبر و تقویٰ)',
  '1': 'كتاب الأدب (آدابِ اخلاق)',
  '2': 'كتاب أدب الطعام (آدابِ طعام)',
  '3': 'كتاب اللباس (احکامِ لباس)',
  '4': 'كتاب آداب النوم (آدابِ خواب)',
  '5': 'كتاب السلام (سلام و مصافحہ)',
  '6': 'كتاب عيادة المريض وتشييع الميت (عیادت و جنازہ)',
  '7': 'كتاب آداب السفر (آدابِ سفر)',
  '8': 'كتاب الفضائل (فضائلِ اعمال و قرآن)',
  '9': 'كتاب الاعتكاف (مسائلِ اعتکاف)',
  '10': 'كتاب الحج (فضائل و مسائلِ حج)',
  '11': 'كتاب الجهاد (فضائلِ جہاد)',
  '12': 'كتاب العلم (فضیلتِ علم)',
  '13': 'كتاب حمد الله تعالى وشكره (حمد و شکر)',
  '14': 'كتاب الصلاة على رسول الله ﷺ (درود شریف)',
  '15': 'كتاب الأذكار (مسنون اذکار)',
  '16': 'كتاب الدعوات (مسنون دعائیں)',
  '17': 'كتاب الأمور المنهي عنها (منہیات و کبائر)',
  '18': 'كتاب المنثورات والملح (متفرق قیمتی احادیث)',
  '19': 'كتاب الاستغفار (توبہ و استغفار)',
};

export function getBookSectionsMap(bookId: HadithBookId): Record<string, string> {
  if (bookId === 'riyad') return RIYAD_SECTIONS_MAP;
  return BUNDLED_HADITH.sectionsByBook[bookId] || {};
}

function getBundledBookHadiths(bookId: HadithBookId): HadithEntry[] | null {
  if (bookId === 'nawawi') return BUNDLED_HADITH.starterPacks.nawawi || null;
  if (bookId === 'qudsi') return BUNDLED_HADITH.starterPacks.qudsi || null;
  if (bookId === 'dehlawi') return BUNDLED_HADITH.starterPacks.dehlawi || null;
  return null;
}

type RiyadRawJson = {
  chapters?: { id: number; bookId: number; arabic: string; english: string }[];
  hadiths?: {
    id: number;
    idInBook: number;
    chapterId: number;
    arabic: string;
    english?: { narrator?: string; text?: string };
  }[];
};

let riyadLoadPromise: Promise<HadithBookPack> | null = null;

async function loadLocalRiyadPack(
  onProgress?: (pct: number, label: string) => void
): Promise<HadithBookPack> {
  const existing = await idbGet<HadithBookPack>(STORE_HADITH_BOOKS, 'riyad');
  if (existing && existing.hadiths.length > 0) return existing;
  if (riyadLoadPromise) return riyadLoadPromise;

  riyadLoadPromise = (async () => {
    onProgress?.(20, 'ریاض الصالحین کا مقامی ڈیٹا سیٹ (1,896 احادیث) لوڈ ہو رہا ہے...');
    const res = await fetch('/data/riyad-assalihin.json');
    if (!res.ok) throw new Error('ریاض الصالحین کا مقامی ڈیٹا لوڈ نہیں ہو سکا۔');
    const json: RiyadRawJson = await res.json();

    onProgress?.(70, 'ابواب و متونِ حدیث ترتیب دیے جا رہے ہیں...');
    const sections: Record<string, string> = { ...RIYAD_SECTIONS_MAP };
    for (const ch of json.chapters || []) {
      if (!sections[String(ch.id)]) {
        sections[String(ch.id)] = ch.arabic;
      }
    }

    const hadiths: HadithEntry[] = (json.hadiths || []).map(h => {
      const enCombined = [h.english?.narrator?.trim(), h.english?.text?.trim()]
        .filter(Boolean)
        .join(' ');
      return {
        n: h.idInBook || h.id,
        sec: h.chapterId ?? 0,
        ar: h.arabic || '',
        ur: '',
        en: enCombined,
        grades: [],
      };
    });

    const pack: HadithBookPack = {
      bookId: 'riyad',
      sections,
      hadiths,
      downloadedAt: Date.now(),
    };
    onProgress?.(90, 'آف لائن ڈیٹابیس (IndexedDB) میں محفوظ کیا جا رہا ہے...');
    await idbPut(STORE_HADITH_BOOKS, pack);
    onProgress?.(100, `ریاض الصالحین (${hadiths.length} احادیث) مکمل آف لائن محفوظ ہو گئی!`);
    return pack;
  })();

  try {
    return await riyadLoadPromise;
  } finally {
    riyadLoadPromise = null;
  }
}

type RawHadithJson = {
  metadata?: { name?: string; section?: Record<string, string>; sections?: Record<string, string> };
  hadiths?: {
    hadithnumber: number;
    text: string;
    grades?: { name: string; grade: string }[];
    reference?: { book?: number; hadith?: number };
  }[];
};

function mergeRawHadiths(
  arData: RawHadithJson,
  urData: RawHadithJson | null,
  enData: RawHadithJson | null,
  bnData: RawHadithJson | null = null
): HadithEntry[] {
  const urMap = new Map<number, string>();
  const enMap = new Map<number, string>();
  const bnMap = new Map<number, string>();
  for (const h of urData?.hadiths || []) urMap.set(h.hadithnumber, h.text);
  for (const h of enData?.hadiths || []) enMap.set(h.hadithnumber, h.text);
  for (const h of bnData?.hadiths || []) bnMap.set(h.hadithnumber, h.text);

  return (arData.hadiths || []).map(h => ({
    n: h.hadithnumber,
    sec: h.reference?.book ?? 1,
    ar: h.text,
    ur: urMap.get(h.hadithnumber) || '',
    bn: bnMap.get(h.hadithnumber) || '',
    en: enMap.get(h.hadithnumber) || '',
    grades: (h.grades || []).map(g => `${g.name}: ${g.grade}`),
  }));
}

async function hydrateHadithSectionBangla(
  meta: (typeof HADITH_BOOKS)[number],
  sectionNum: number,
  hadiths: HadithEntry[]
): Promise<HadithEntry[]> {
  if (!meta.bnEdition || hadiths.length === 0 || hadiths.some(h => h.bn !== undefined && h.bn !== '')) {
    return hadiths;
  }
  try {
    const res = await fetch(`${HADITH_API_BASE}/${meta.bnEdition}/sections/${sectionNum}.json`);
    if (!res.ok) return hadiths;
    const bnJson: RawHadithJson = await res.json();
    const bnMap = new Map<number, string>();
    for (const h of bnJson.hadiths || []) bnMap.set(h.hadithnumber, h.text);
    return hadiths.map(h => ({ ...h, bn: h.bn || bnMap.get(h.n) || '' }));
  } catch {
    return hadiths;
  }
}

/**
 * Load a specific Kitab/Section of a Hadith collection
 */
export async function getHadithSection(
  bookId: HadithBookId,
  sectionNum: number
): Promise<{ pack: HadithSectionPack; source: 'offline' | 'bundled' | 'network' }> {
  const meta = HADITH_BOOKS.find(b => b.id === bookId) || HADITH_BOOKS[0];
  const sectionsMap = getBookSectionsMap(bookId);
  const sectionTitle = sectionsMap[String(sectionNum)] || `کتاب ${sectionNum}`;

  // 0. Riyad al-Salihin loads directly from bundled/local /data/riyad-assalihin.json into IDB
  if (bookId === 'riyad') {
    const existing = await idbGet<HadithBookPack>(STORE_HADITH_BOOKS, 'riyad');
    const packBook = existing || (await loadLocalRiyadPack());
    const filtered = packBook.hadiths.filter(h => h.sec === sectionNum);
    return {
      pack: {
        id: `riyad:${sectionNum}`,
        bookId: 'riyad',
        sectionNum,
        sectionTitle: packBook.sections[String(sectionNum)] || sectionTitle,
        hadiths: filtered,
      },
      source: existing ? 'offline' : 'bundled',
    };
  }

  // 1. Check Full Book in IndexedDB
  const fullBook = await idbGet<HadithBookPack>(STORE_HADITH_BOOKS, bookId);
  if (fullBook) {
    const filteredRaw = fullBook.hadiths.filter(h => h.sec === sectionNum);
    const filtered = await hydrateHadithSectionBangla(meta, sectionNum, filteredRaw);
    return {
      pack: {
        id: `${bookId}:${sectionNum}`,
        bookId,
        sectionNum,
        sectionTitle: fullBook.sections[String(sectionNum)] || sectionTitle,
        hadiths: filtered,
      },
      source: 'offline',
    };
  }

  // 2. Check Bundled Starter Collections (Nawawi / Qudsi / Dehlawi / Bukhari Sec 1)
  const bundledFull = getBundledBookHadiths(bookId);
  if (bundledFull) {
    return {
      pack: {
        id: `${bookId}:${sectionNum}`,
        bookId,
        sectionNum,
        sectionTitle,
        hadiths: bundledFull,
      },
      source: 'bundled',
    };
  }
  if (bookId === 'bukhari' && sectionNum === 1 && BUNDLED_HADITH.starterPacks.bukhari_sec1) {
    return {
      pack: {
        id: 'bukhari:1',
        bookId: 'bukhari',
        sectionNum: 1,
        sectionTitle: sectionsMap['1'] || 'Revelation',
        hadiths: BUNDLED_HADITH.starterPacks.bukhari_sec1,
      },
      source: 'bundled',
    };
  }

  // 3. Check cached section in IndexedDB
  const secId = `${bookId}:${sectionNum}`;
  const cachedSec = await idbGet<HadithSectionPack>(STORE_HADITH_SECTIONS, secId);
  if (cachedSec && cachedSec.hadiths.length > 0) {
    const hydrated = await hydrateHadithSectionBangla(meta, sectionNum, cachedSec.hadiths);
    if (hydrated !== cachedSec.hadiths && hydrated.some(h => h.bn)) {
      const nextPack = { ...cachedSec, hadiths: hydrated };
      idbPut(STORE_HADITH_SECTIONS, nextPack).catch(() => {});
      return { pack: nextPack, source: 'offline' };
    }
    return { pack: cachedSec, source: 'offline' };
  }

  // 4. Fetch from CDN & store section in IndexedDB
  const [arRes, urRes, enRes, bnRes] = await Promise.all([
    fetch(`${HADITH_API_BASE}/${meta.arEdition}/sections/${sectionNum}.json`),
    meta.urEdition
      ? fetch(`${HADITH_API_BASE}/${meta.urEdition}/sections/${sectionNum}.json`).catch(() => null)
      : Promise.resolve(null),
    fetch(`${HADITH_API_BASE}/${meta.enEdition}/sections/${sectionNum}.json`).catch(() => null),
    meta.bnEdition
      ? fetch(`${HADITH_API_BASE}/${meta.bnEdition}/sections/${sectionNum}.json`).catch(() => null)
      : Promise.resolve(null),
  ]);
  if (!arRes.ok) {
    throw new Error('اس نمبر کی کتاب یا باب دستیاب نہیں ہو سکا — انٹرنیٹ یا کتاب نمبر چیک کریں۔');
  }
  const arJson: RawHadithJson = await arRes.json();
  const urJson: RawHadithJson | null = urRes && urRes.ok ? await urRes.json() : null;
  const enJson: RawHadithJson | null = enRes && enRes.ok ? await enRes.json() : null;
  const bnJson: RawHadithJson | null = bnRes && bnRes.ok ? await bnRes.json() : null;

  const merged = mergeRawHadiths(arJson, urJson, enJson, bnJson);
  const apiTitle =
    arJson.metadata?.section?.[String(sectionNum)] ||
    (arJson.metadata?.section ? Object.values(arJson.metadata.section)[0] : '') ||
    sectionTitle;

  const pack: HadithSectionPack = {
    id: secId,
    bookId,
    sectionNum,
    sectionTitle: apiTitle,
    hadiths: merged,
  };
  await idbPut(STORE_HADITH_SECTIONS, pack);
  return { pack, source: 'network' };
}

/**
 * Lookup a single Hadith by its Hadith number
 */
export async function getHadithByNumber(
  bookId: HadithBookId,
  hadithNum: number
): Promise<{ hadith: HadithEntry; sectionTitle: string; source: 'offline' | 'bundled' | 'network' }> {
  const meta = HADITH_BOOKS.find(b => b.id === bookId) || HADITH_BOOKS[0];
  const sectionsMap = getBookSectionsMap(bookId);

  if (bookId === 'riyad') {
    const existing = await idbGet<HadithBookPack>(STORE_HADITH_BOOKS, 'riyad');
    const packBook = existing || (await loadLocalRiyadPack());
    const found = packBook.hadiths.find(h => h.n === hadithNum);
    if (!found) {
      throw new Error('ریاض الصالحین میں یہ حدیث نمبر (1 تا 1896) نہیں ملا۔');
    }
    return {
      hadith: found,
      sectionTitle: packBook.sections[String(found.sec)] || sectionsMap[String(found.sec)] || '',
      source: existing ? 'offline' : 'bundled',
    };
  }

  const fullBook = await idbGet<HadithBookPack>(STORE_HADITH_BOOKS, bookId);
  if (fullBook) {
    const found = fullBook.hadiths.find(h => h.n === hadithNum);
    if (found) {
      return {
        hadith: found,
        sectionTitle: fullBook.sections[String(found.sec)] || sectionsMap[String(found.sec)] || '',
        source: 'offline',
      };
    }
  }

  const bundledFull = getBundledBookHadiths(bookId);
  if (bundledFull) {
    const found = bundledFull.find(h => h.n === hadithNum);
    if (found) {
      return {
        hadith: found,
        sectionTitle: meta.titleUr,
        source: 'bundled',
      };
    }
  }

  if (bookId === 'bukhari') {
    const bHit = BUNDLED_HADITH.starterPacks.bukhari_sec1?.find(h => h.n === hadithNum);
    if (bHit) {
      return {
        hadith: bHit,
        sectionTitle: sectionsMap[String(bHit.sec)] || 'Revelation',
        source: 'bundled',
      };
    }
  }

  const [arRes, urRes, enRes, bnRes] = await Promise.all([
    fetch(`${HADITH_API_BASE}/${meta.arEdition}/${hadithNum}.json`),
    meta.urEdition
      ? fetch(`${HADITH_API_BASE}/${meta.urEdition}/${hadithNum}.json`).catch(() => null)
      : Promise.resolve(null),
    fetch(`${HADITH_API_BASE}/${meta.enEdition}/${hadithNum}.json`).catch(() => null),
    meta.bnEdition
      ? fetch(`${HADITH_API_BASE}/${meta.bnEdition}/${hadithNum}.json`).catch(() => null)
      : Promise.resolve(null),
  ]);
  if (!arRes.ok) {
    throw new Error('یہ حدیث نمبر اس کتاب میں نہیں ملا — نمبر تبدیل کر کے دیکھیں۔');
  }
  const arJson: RawHadithJson = await arRes.json();
  const urJson: RawHadithJson | null = urRes && urRes.ok ? await urRes.json() : null;
  const enJson: RawHadithJson | null = enRes && enRes.ok ? await enRes.json() : null;
  const bnJson: RawHadithJson | null = bnRes && bnRes.ok ? await bnRes.json() : null;
  const merged = mergeRawHadiths(arJson, urJson, enJson, bnJson);
  if (!merged[0]) throw new Error('حدیث کا متن خالی ہے۔');
  return {
    hadith: merged[0],
    sectionTitle: sectionsMap[String(merged[0].sec)] || `کتاب ${merged[0].sec}`,
    source: 'network',
  };
}

/**
 * Download an entire Hadith collection (Arabic + Urdu + Bangla + English) into IndexedDB
 */
export async function downloadFullHadithBookOffline(
  bookId: HadithBookId,
  onProgress?: (pct: number, label: string) => void
): Promise<number> {
  if (bookId === 'riyad') {
    const pack = await loadLocalRiyadPack(onProgress);
    return pack.hadiths.length;
  }

  const meta = HADITH_BOOKS.find(b => b.id === bookId);
  if (!meta) throw new Error('نامعلوم کتاب');

  onProgress?.(10, `${meta.titleUr} — عربی متن ڈاؤن لوڈ ہو رہا ہے...`);
  const arRes = await fetch(`${HADITH_API_BASE}/${meta.arEdition}.min.json`);
  if (!arRes.ok) throw new Error('عربی کتاب ڈاؤن لوڈ نہیں ہو سکی۔');
  const arJson: RawHadithJson = await arRes.json();

  let urJson: RawHadithJson | null = null;
  if (meta.urEdition) {
    onProgress?.(35, `${meta.titleUr} — اردو ترجمہ ڈاؤن لوڈ ہو رہا ہے...`);
    const urRes = await fetch(`${HADITH_API_BASE}/${meta.urEdition}.min.json`).catch(() => null);
    if (urRes && urRes.ok) urJson = await urRes.json();
  }

  let bnJson: RawHadithJson | null = null;
  if (meta.bnEdition) {
    onProgress?.(58, `${meta.titleUr} (${meta.titleBn}) — بنگلہ ترجمہ ڈاؤن لوڈ ہو رہا ہے...`);
    const bnRes = await fetch(`${HADITH_API_BASE}/${meta.bnEdition}.min.json`).catch(() => null);
    if (bnRes && bnRes.ok) bnJson = await bnRes.json();
  }

  onProgress?.(78, `${meta.titleUr} — انگریزی ترجمہ لوڈ ہو رہا ہے...`);
  const enRes = await fetch(`${HADITH_API_BASE}/${meta.enEdition}.min.json`).catch(() => null);
  const enJson: RawHadithJson | null = enRes && enRes.ok ? await enRes.json() : null;

  onProgress?.(90, 'آف لائن ڈیٹابیس (IndexedDB) میں محفوظ کیا جا رہا ہے...');
  const hadiths = mergeRawHadiths(arJson, urJson, enJson, bnJson);
  const pack: HadithBookPack = {
    bookId,
    sections: arJson.metadata?.sections || getBookSectionsMap(bookId),
    hadiths,
    downloadedAt: Date.now(),
  };
  await idbPut(STORE_HADITH_BOOKS, pack);
  onProgress?.(100, `${meta.titleUr} (${hadiths.length} احادیث — اردو و بنگلہ سمیت) مکمل آف لائن محفوظ ہو گئی!`);
  return hadiths.length;
}

export async function getHadithOfflineStats(): Promise<
  Record<HadithBookId, { count: number; isFullBook: boolean; downloadedAt?: number }>
> {
  const fullBooks = await idbGetAll<HadithBookPack>(STORE_HADITH_BOOKS);
  const map = {} as Record<HadithBookId, { count: number; isFullBook: boolean; downloadedAt?: number }>;

  for (const b of HADITH_BOOKS) {
    const full = fullBooks.find(f => f.bookId === b.id);
    if (full) {
      map[b.id] = {
        count: full.hadiths.length,
        isFullBook: true,
        downloadedAt: full.downloadedAt,
      };
    } else {
      const starter = getBundledBookHadiths(b.id);
      map[b.id] = {
        count: starter ? starter.length : b.id === 'bukhari' ? BUNDLED_HADITH.starterPacks.bukhari_sec1.length : 0,
        isFullBook: Boolean(starter),
      };
    }
  }
  return map;
}

export async function clearOfflineHadithBook(bookId: HadithBookId): Promise<void> {
  await idbDelete(STORE_HADITH_BOOKS, bookId);
}

/**
 * Offline Hadith Search across all downloaded books & bundled packs
 */
export async function searchOfflineHadith(
  rawQuery: string,
  bookFilter: HadithBookId | 'all' = 'all',
  limit = 45
): Promise<{ hits: HadithSearchHit[]; searchedBooksCount: number; searchedHadithsCount: number }> {
  const q = rawQuery.trim();
  if (!q) return { hits: [], searchedBooksCount: 0, searchedHadithsCount: 0 };

  const normQ = normalizeArabic(q).toLowerCase();
  const lowerQ = q.toLowerCase();
  const fullBooks = await idbGetAll<HadithBookPack>(STORE_HADITH_BOOKS);
  const fullMap = new Map<HadithBookId, HadithBookPack>();
  for (const fb of fullBooks) fullMap.set(fb.bookId, fb);

  const hits: HadithSearchHit[] = [];
  let searchedBooksCount = 0;
  let searchedHadithsCount = 0;

  for (const b of HADITH_BOOKS) {
    if (bookFilter !== 'all' && b.id !== bookFilter) continue;

    let list: HadithEntry[] = [];
    let sectionsMap = getBookSectionsMap(b.id);

    const fb = fullMap.get(b.id);
    if (fb) {
      list = fb.hadiths;
      sectionsMap = fb.sections;
    } else {
      const starter = getBundledBookHadiths(b.id);
      if (starter) list = starter;
      else if (b.id === 'bukhari') list = BUNDLED_HADITH.starterPacks.bukhari_sec1 || [];
    }

    if (list.length === 0) continue;
    searchedBooksCount++;
    searchedHadithsCount += list.length;

    for (const h of list) {
      const arNorm = normalizeArabic(h.ar);
      const match =
        String(h.n) === q ||
        arNorm.includes(normQ) ||
        h.ur.includes(q) ||
        (h.bn || '').includes(q) ||
        h.en.toLowerCase().includes(lowerQ);

      if (match) {
        hits.push({
          bookId: b.id,
          hadith: h,
          sectionTitle: sectionsMap[String(h.sec)] || '',
        });
        if (hits.length >= limit) {
          return { hits, searchedBooksCount, searchedHadithsCount };
        }
      }
    }
  }

  return { hits, searchedBooksCount, searchedHadithsCount };
}

/* ============================================================================
   DARS-E-NIZAMI OFFLINE ENGINE (Matn + Multi-Shuruh Packs & Study Notes)
   ============================================================================ */

export interface DarsCommentaryEntry {
  sharhId: string;
  sharhNameUr: string;
  authorUr: string;
  typeUr: 'عربی شرح' | 'اردو درسی شرح' | 'বাংলা দরসী শরাহ' | 'حاشیہ و تحقیق' | 'تطبیق و ترکیب';
  bodyUr: string;
}

export interface DarsLessonPassage {
  lessonNum: number;
  titleUr: string;
  matnAr: string;
  translationUr: string;
  translationBn?: string;
  tarkibOrLughatUr: string;
  tarkibOrLughatBn?: string;
  commentaries: DarsCommentaryEntry[];
}

export interface DarsStudyPackRecord {
  id: string;
  bookTitleUr: string;
  darjaUr: string;
  subjectUr: string;
  authorUr: string;
  lessons: DarsLessonPassage[];
  savedAt: number;
}

export interface DarsNoteRecord {
  bookKey: string;
  completed: boolean;
  noteUr: string;
  updatedAt: number;
}

export async function saveDarsPackOffline(pack: DarsStudyPackRecord): Promise<void> {
  await idbPut(STORE_DARS_PACKS, { ...pack, savedAt: Date.now() });
}

export async function saveAllDarsPacksOffline(packs: DarsStudyPackRecord[]): Promise<void> {
  const stamped = packs.map(p => ({ ...p, savedAt: Date.now() }));
  await idbPutBatch(STORE_DARS_PACKS, stamped);
}

export async function getOfflineDarsPacks(): Promise<DarsStudyPackRecord[]> {
  return idbGetAll<DarsStudyPackRecord>(STORE_DARS_PACKS);
}

export async function removeOfflineDarsPack(packId: string): Promise<void> {
  await idbDelete(STORE_DARS_PACKS, packId);
}

export async function clearOfflineDarsPacks(): Promise<void> {
  await idbClear(STORE_DARS_PACKS);
}

export async function getAllDarsNotes(): Promise<Record<string, DarsNoteRecord>> {
  const rows = await idbGetAll<DarsNoteRecord>(STORE_DARS_NOTES);
  const out: Record<string, DarsNoteRecord> = {};
  for (const r of rows) out[r.bookKey] = r;
  return out;
}

export async function saveDarsNote(note: DarsNoteRecord): Promise<void> {
  await idbPut(STORE_DARS_NOTES, { ...note, updatedAt: Date.now() });
}

/* ============================================================================
   SCHOLARLY TREATISE & MULTILINGUAL BOOKS OFFLINE ENGINE
   (Tajweed, Qira'at, Adab al-Quran, Usul al-Hadith & Tabaqat)
   ============================================================================ */

export type ScholarlyBookPortal = 'tajweed' | 'adab-quran' | 'usul-hadith';
export type ScholarlyBookLang = 'ar' | 'ur' | 'bn' | 'en' | 'fa' | 'multi';

export interface ScholarlyBookChapter {
  chapterNum: number;
  titleUr: string;
  titleBn?: string;
  matnAr?: string;
  bodyUr: string;
  bodyBn?: string;
  bodyEn?: string;
  keyRuleUr?: string;
}

export interface ScholarlyBookRecord {
  id: string;
  portal: ScholarlyBookPortal;
  language: ScholarlyBookLang;
  languageLabelUr: string;
  categoryUr: string;
  titleUr: string;
  titleAr: string;
  titleBn?: string;
  authorUr: string;
  eraUr: string;
  descriptionUr: string;
  externalReadUrl?: string;
  externalPdfUrl?: string;
  externalSourceLabel?: string;
  chapters: ScholarlyBookChapter[];
  savedAt?: number;
}

export async function saveScholarlyBookOffline(book: ScholarlyBookRecord): Promise<void> {
  await idbPut(STORE_SCHOLARLY_BOOKS, { ...book, savedAt: Date.now() });
}

export async function saveAllScholarlyBooksOffline(books: ScholarlyBookRecord[]): Promise<void> {
  const stamped = books.map(b => ({ ...b, savedAt: Date.now() }));
  await idbPutBatch(STORE_SCHOLARLY_BOOKS, stamped);
}

export async function getOfflineScholarlyBooks(): Promise<ScholarlyBookRecord[]> {
  return idbGetAll<ScholarlyBookRecord>(STORE_SCHOLARLY_BOOKS);
}

export async function removeOfflineScholarlyBook(bookId: string): Promise<void> {
  await idbDelete(STORE_SCHOLARLY_BOOKS, bookId);
}

export async function clearOfflineScholarlyBooks(): Promise<void> {
  await idbClear(STORE_SCHOLARLY_BOOKS);
}

/* ============================================================================
   SCIENCE & TECH OFFLINE ARTICLES + LANGUAGES / DICTIONARY ENGINE
   ============================================================================ */

interface MetaRecord<T> {
  key: string;
  value: T;
}

async function getMetaList(key: string): Promise<string[]> {
  const rec = await idbGet<MetaRecord<string[]>>(STORE_META, key);
  return Array.isArray(rec?.value) ? rec.value : [];
}

async function setMetaList(key: string, items: string[]): Promise<string[]> {
  const unique = Array.from(new Set(items));
  await idbPut<MetaRecord<string[]>>(STORE_META, { key, value: unique });
  return unique;
}

const KEY_SCIENCE_SAVED = 'science_saved_article_ids';
const KEY_HEALTH_SAVED = 'health_saved_article_ids';
const KEY_HYGIENE_HABITS = 'health_checked_hygiene_habits';
const KEY_VOCAB_SAVED = 'dictionary_saved_vocab_ids';
const KEY_PHRASES_LEARNED = 'languages_learned_phrase_ids';

export async function getSavedScienceArticleIds(): Promise<string[]> {
  return getMetaList(KEY_SCIENCE_SAVED);
}

export async function toggleSavedScienceArticleId(id: string): Promise<string[]> {
  const cur = await getSavedScienceArticleIds();
  const next = cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id];
  return setMetaList(KEY_SCIENCE_SAVED, next);
}

export async function saveAllScienceArticleIds(ids: string[]): Promise<string[]> {
  return setMetaList(KEY_SCIENCE_SAVED, ids);
}

export async function clearSavedScienceArticles(): Promise<string[]> {
  return setMetaList(KEY_SCIENCE_SAVED, []);
}

export async function getSavedHealthArticleIds(): Promise<string[]> {
  return getMetaList(KEY_HEALTH_SAVED);
}

export async function toggleSavedHealthArticleId(id: string): Promise<string[]> {
  const cur = await getSavedHealthArticleIds();
  const next = cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id];
  return setMetaList(KEY_HEALTH_SAVED, next);
}

export async function saveAllHealthArticleIds(ids: string[]): Promise<string[]> {
  return setMetaList(KEY_HEALTH_SAVED, ids);
}

export async function clearSavedHealthArticles(): Promise<string[]> {
  return setMetaList(KEY_HEALTH_SAVED, []);
}

export async function getCheckedHygieneHabitIds(): Promise<string[]> {
  return getMetaList(KEY_HYGIENE_HABITS);
}

export async function toggleCheckedHygieneHabitId(id: string): Promise<string[]> {
  const cur = await getCheckedHygieneHabitIds();
  const next = cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id];
  return setMetaList(KEY_HYGIENE_HABITS, next);
}

export async function getSavedVocabIds(): Promise<string[]> {
  return getMetaList(KEY_VOCAB_SAVED);
}

export async function toggleSavedVocabId(id: string): Promise<string[]> {
  const cur = await getSavedVocabIds();
  const next = cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id];
  return setMetaList(KEY_VOCAB_SAVED, next);
}

export async function getLearnedPhraseIds(): Promise<string[]> {
  return getMetaList(KEY_PHRASES_LEARNED);
}

export async function toggleLearnedPhraseId(id: string): Promise<string[]> {
  const cur = await getLearnedPhraseIds();
  const next = cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id];
  return setMetaList(KEY_PHRASES_LEARNED, next);
}

export interface OnlineDictionaryResult {
  word: string;
  phonetic?: string;
  audioUrl?: string;
  meanings: Array<{
    partOfSpeech: string;
    definitions: Array<{
      definition: string;
      example?: string;
    }>;
  }>;
  cachedAt: number;
}

export async function lookupOnlineEnglishDictionary(
  rawWord: string
): Promise<OnlineDictionaryResult | null> {
  const cleaned = rawWord.trim().toLowerCase().replace(/[^a-z-]/g, '');
  if (!cleaned || cleaned.length < 2) return null;

  const cacheKey = `dict_en:${cleaned}`;
  const cached = await idbGet<MetaRecord<OnlineDictionaryResult>>(STORE_META, cacheKey);
  if (cached?.value) return cached.value;

  try {
    const res = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(cleaned)}`
    );
    if (!res.ok) return null;
    const json = (await res.json()) as Array<{
      word?: string;
      phonetic?: string;
      phonetics?: Array<{ text?: string; audio?: string }>;
      meanings?: Array<{
        partOfSpeech?: string;
        definitions?: Array<{ definition?: string; example?: string }>;
      }>;
    }>;
    const first = json?.[0];
    if (!first) return null;

    const phonetic =
      first.phonetic || first.phonetics?.find(p => p.text)?.text || undefined;
    const audioRaw = first.phonetics?.find(p => p.audio && p.audio.length > 0)?.audio;
    const audioUrl = audioRaw
      ? audioRaw.startsWith('//')
        ? `https:${audioRaw}`
        : audioRaw
      : undefined;

    const meanings = (first.meanings || []).slice(0, 4).map(m => ({
      partOfSpeech: m.partOfSpeech || 'term',
      definitions: (m.definitions || []).slice(0, 3).map(d => ({
        definition: d.definition || '',
        example: d.example,
      })),
    }));

    const result: OnlineDictionaryResult = {
      word: first.word || cleaned,
      phonetic,
      audioUrl,
      meanings,
      cachedAt: Date.now(),
    };

    await idbPut<MetaRecord<OnlineDictionaryResult>>(STORE_META, {
      key: cacheKey,
      value: result,
    });
    return result;
  } catch {
    return null;
  }
}

/* ============================================================================
   LITERATURE & ULTRA-SMOOTH E-READER / PDF OFFLINE VAULT
   ============================================================================ */

const KEY_LIT_SAVED = 'literature_saved_work_ids';
const KEY_USER_EBOOK_INDEX = 'user_ebook_index_v1';

export interface UserEbookMeta {
  id: string;
  title: string;
  format: 'pdf' | 'txt';
  sizeBytes: number;
  addedAt: number;
}

interface UserEbookContentRecord {
  key: string;
  id: string;
  format: 'pdf' | 'txt';
  buffer?: ArrayBuffer;
  textContent?: string;
}

export interface LitReadingProgress {
  chapterIdx: number;
  pct: number;
  updatedAt: number;
}

export async function getSavedLiteratureIds(): Promise<string[]> {
  return getMetaList(KEY_LIT_SAVED);
}

export async function toggleSavedLiteratureId(id: string): Promise<string[]> {
  const cur = await getSavedLiteratureIds();
  const next = cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id];
  return setMetaList(KEY_LIT_SAVED, next);
}

export async function saveAllLiteratureIds(ids: string[]): Promise<string[]> {
  return setMetaList(KEY_LIT_SAVED, ids);
}

export async function clearSavedLiteratureIds(): Promise<string[]> {
  return setMetaList(KEY_LIT_SAVED, []);
}

export async function getLitReadingProgress(
  workId: string
): Promise<LitReadingProgress | null> {
  const rec = await idbGet<MetaRecord<LitReadingProgress>>(
    STORE_META,
    `lit_progress:${workId}`
  );
  return rec?.value ?? null;
}

export async function saveLitReadingProgress(
  workId: string,
  chapterIdx: number,
  pct: number
): Promise<void> {
  await idbPut<MetaRecord<LitReadingProgress>>(STORE_META, {
    key: `lit_progress:${workId}`,
    value: {
      chapterIdx,
      pct: Math.max(0, Math.min(100, Math.round(pct))),
      updatedAt: Date.now(),
    },
  });
}

export async function getUserEbooksList(): Promise<UserEbookMeta[]> {
  const rec = await idbGet<MetaRecord<UserEbookMeta[]>>(STORE_META, KEY_USER_EBOOK_INDEX);
  return Array.isArray(rec?.value) ? rec.value : [];
}

export async function saveUserEbook(file: File): Promise<UserEbookMeta> {
  const lower = file.name.toLowerCase();
  const isPdf = file.type === 'application/pdf' || lower.endsWith('.pdf');
  const format: 'pdf' | 'txt' = isPdf ? 'pdf' : 'txt';
  const id = `ebook_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const cleanTitle = file.name.replace(/\.(pdf|txt|md)$/i, '') || file.name;

  const meta: UserEbookMeta = {
    id,
    title: cleanTitle,
    format,
    sizeBytes: file.size,
    addedAt: Date.now(),
  };

  if (format === 'pdf') {
    const buffer = await file.arrayBuffer();
    await idbPut<UserEbookContentRecord>(STORE_META, {
      key: `user_ebook:${id}`,
      id,
      format: 'pdf',
      buffer,
    });
  } else {
    const textContent = await file.text();
    await idbPut<UserEbookContentRecord>(STORE_META, {
      key: `user_ebook:${id}`,
      id,
      format: 'txt',
      textContent,
    });
  }

  const current = await getUserEbooksList();
  await idbPut<MetaRecord<UserEbookMeta[]>>(STORE_META, {
    key: KEY_USER_EBOOK_INDEX,
    value: [meta, ...current],
  });

  return meta;
}

export async function getUserEbookContent(
  id: string
): Promise<{ format: 'pdf' | 'txt'; buffer?: ArrayBuffer; textContent?: string } | null> {
  const rec = await idbGet<UserEbookContentRecord>(STORE_META, `user_ebook:${id}`);
  if (!rec) return null;
  return {
    format: rec.format,
    buffer: rec.buffer,
    textContent: rec.textContent,
  };
}

export async function deleteUserEbook(id: string): Promise<UserEbookMeta[]> {
  await idbDelete(STORE_META, `user_ebook:${id}`);
  const current = await getUserEbooksList();
  const next = current.filter(item => item.id !== id);
  await idbPut<MetaRecord<UserEbookMeta[]>>(STORE_META, {
    key: KEY_USER_EBOOK_INDEX,
    value: next,
  });
  return next;
}


