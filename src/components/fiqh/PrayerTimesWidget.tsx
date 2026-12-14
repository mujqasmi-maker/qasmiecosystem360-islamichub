import React, { useEffect, useMemo, useState } from 'react';
import { CalculationMethod, Coordinates, Madhab, PrayerTimes } from 'adhan';
import { Clock, Compass, Loader2, MapPin } from 'lucide-react';
import { UiLang } from '../../data/ecosystemLanguages';
import { getInnerLocale, resolveInnerLangBucket } from '../../data/innerPortalLocales';

interface CityPreset {
  id: string;
  nameUr: string;
  nameEn: string;
  regionUr: string;
  regionEn: string;
  lat: number;
  lng: number;
  method: 'UmmAlQura' | 'Dubai' | 'Karachi' | 'MWL' | 'NorthAmerica';
  tz: string;
}

const CITIES: CityPreset[] = [
  { id: 'makkah', nameUr: 'مکہ مکرمہ', nameEn: 'Makkah al-Mukarramah', regionUr: 'حرمین', regionEn: 'Haramain', lat: 21.3891, lng: 39.8579, method: 'UmmAlQura', tz: 'Asia/Riyadh' },
  { id: 'madinah', nameUr: 'مدینہ منورہ', nameEn: 'Madinah al-Munawwarah', regionUr: 'حرمین', regionEn: 'Haramain', lat: 24.4672, lng: 39.6111, method: 'UmmAlQura', tz: 'Asia/Riyadh' },
  { id: 'dubai', nameUr: 'دبئی (Dubai)', nameEn: 'Dubai', regionUr: 'UAE', regionEn: 'UAE', lat: 25.2697, lng: 55.3094, method: 'Dubai', tz: 'Asia/Dubai' },
  { id: 'abudhabi', nameUr: 'ابوظہبی (Abu Dhabi)', nameEn: 'Abu Dhabi', regionUr: 'UAE', regionEn: 'UAE', lat: 24.4511, lng: 54.3969, method: 'Dubai', tz: 'Asia/Dubai' },
  { id: 'sharjah', nameUr: 'شارجہ (Sharjah)', nameEn: 'Sharjah', regionUr: 'UAE', regionEn: 'UAE', lat: 25.3375, lng: 55.4119, method: 'Dubai', tz: 'Asia/Dubai' },
  { id: 'alain', nameUr: 'العین (Al Ain)', nameEn: 'Al Ain', regionUr: 'UAE', regionEn: 'UAE', lat: 24.2075, lng: 55.7447, method: 'Dubai', tz: 'Asia/Dubai' },
  { id: 'ajman', nameUr: 'عجمان (Ajman)', nameEn: 'Ajman', regionUr: 'UAE', regionEn: 'UAE', lat: 25.3994, lng: 55.4797, method: 'Dubai', tz: 'Asia/Dubai' },
  { id: 'rasalkhaimah', nameUr: 'راس الخیمہ (RAK)', nameEn: 'Ras Al Khaimah', regionUr: 'UAE', regionEn: 'UAE', lat: 25.7851, lng: 55.9479, method: 'Dubai', tz: 'Asia/Dubai' },
  { id: 'fujairah', nameUr: 'فجیرہ (Fujairah)', nameEn: 'Fujairah', regionUr: 'UAE', regionEn: 'UAE', lat: 25.1222, lng: 56.3344, method: 'Dubai', tz: 'Asia/Dubai' },
  { id: 'kalba', nameUr: 'کلبا (Kalba)', nameEn: 'Kalba', regionUr: 'UAE', regionEn: 'UAE', lat: 25.0513, lng: 56.3542, method: 'Dubai', tz: 'Asia/Dubai' },
  { id: 'ummalquwain', nameUr: 'ام القیوین (UAQ)', nameEn: 'Umm Al Quwain', regionUr: 'UAE', regionEn: 'UAE', lat: 25.5598, lng: 55.5572, method: 'Dubai', tz: 'Asia/Dubai' },
  { id: 'khorfakkan', nameUr: 'خورفکان (Khorfakkan)', nameEn: 'Khorfakkan', regionUr: 'UAE', regionEn: 'UAE', lat: 25.3392, lng: 56.3561, method: 'Dubai', tz: 'Asia/Dubai' },
  { id: 'madinatzayed', nameUr: 'مدینۃ زاید (Al Dhafra)', nameEn: 'Madinat Zayed', regionUr: 'UAE', regionEn: 'UAE', lat: 23.6522, lng: 53.6536, method: 'Dubai', tz: 'Asia/Dubai' },
  { id: 'deoband', nameUr: 'دیوبند (Deoband)', nameEn: 'Deoband', regionUr: 'ہندوستان', regionEn: 'India', lat: 29.6958, lng: 77.6779, method: 'Karachi', tz: 'Asia/Kolkata' },
  { id: 'delhi', nameUr: 'نئی دہلی (New Delhi)', nameEn: 'New Delhi', regionUr: 'ہندوستان', regionEn: 'India', lat: 28.6139, lng: 77.209, method: 'Karachi', tz: 'Asia/Kolkata' },
  { id: 'lucknow', nameUr: 'لکھنؤ (Lucknow)', nameEn: 'Lucknow', regionUr: 'ہندوستان', regionEn: 'India', lat: 26.8467, lng: 80.9462, method: 'Karachi', tz: 'Asia/Kolkata' },
  { id: 'kolkata', nameUr: 'کولکاتا / কলকাতা (Kolkata)', nameEn: 'Kolkata', regionUr: 'مغربی بنگال', regionEn: 'West Bengal', lat: 22.5726, lng: 88.3639, method: 'Karachi', tz: 'Asia/Kolkata' },
  { id: 'dhaka', nameUr: 'ڈھاکہ / ঢাকা (Dhaka)', nameEn: 'Dhaka', regionUr: 'بنگلہ دیش', regionEn: 'Bangladesh', lat: 23.8103, lng: 90.4125, method: 'Karachi', tz: 'Asia/Dhaka' },
  { id: 'karachi', nameUr: 'کراچی (Karachi)', nameEn: 'Karachi', regionUr: 'پاکستان', regionEn: 'Pakistan', lat: 24.8607, lng: 67.0011, method: 'Karachi', tz: 'Asia/Karachi' },
  { id: 'lahore', nameUr: 'لاہور (Lahore)', nameEn: 'Lahore', regionUr: 'پاکستان', regionEn: 'Pakistan', lat: 31.5497, lng: 74.3436, method: 'Karachi', tz: 'Asia/Karachi' },
  { id: 'islamabad', nameUr: 'اسلام آباد (Islamabad)', nameEn: 'Islamabad', regionUr: 'پاکستان', regionEn: 'Pakistan', lat: 33.6844, lng: 73.0479, method: 'Karachi', tz: 'Asia/Karachi' },
  { id: 'london', nameUr: 'لندن (London)', nameEn: 'London', regionUr: 'یورپ', regionEn: 'UK', lat: 51.5074, lng: -0.1278, method: 'MWL', tz: 'Europe/London' },
  { id: 'newyork', nameUr: 'نیویارک (New York)', nameEn: 'New York', regionUr: 'امریکہ', regionEn: 'USA', lat: 40.7128, lng: -74.006, method: 'NorthAmerica', tz: 'America/New_York' },
];

function formatClock(date: Date, tz?: string): string {
  const opts: Intl.DateTimeFormatOptions = { hour: '2-digit', minute: '2-digit', hour12: true };
  if (tz) opts.timeZone = tz;
  return date.toLocaleTimeString('en-US', opts);
}

function getDateLocaleTag(lang: UiLang): string {
  const bucket = resolveInnerLangBucket(lang);
  if (bucket === 'ur') return 'ur-PK';
  if (bucket === 'ar') return 'ar-SA';
  if (bucket === 'bn') return 'bn-BD';
  if (bucket === 'hi') return 'hi-IN';
  if (bucket === 'tr') return 'tr-TR';
  if (bucket === 'id') return 'id-ID';
  return 'en-US';
}

interface PrayerTimesWidgetProps {
  highlightMode?: 'salah' | 'fasting';
  uiLang?: UiLang;
}

export const PrayerTimesWidget: React.FC<PrayerTimesWidgetProps> = ({
  highlightMode = 'salah',
  uiLang = 'en',
}) => {
  const inner = getInnerLocale(uiLang);
  const bucket = resolveInnerLangBucket(uiLang);
  const useUrduCityNames = bucket === 'ur' || bucket === 'ar';

  const [cityId, setCityId] = useState<string>(() => {
    return localStorage.getItem('qasmi_last_city') || 'dubai';
  });
  const [asrMadhab, setAsrMadhab] = useState<'hanafi' | 'shafii'>('hanafi');
  const [gpsCoords, setGpsCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState<string | null>(null);

  useEffect(() => {
    if (!gpsCoords) localStorage.setItem('qasmi_last_city', cityId);
  }, [cityId, gpsCoords]);

  const activeCity = CITIES.find(c => c.id === cityId) || CITIES[2];

  const calculated = useMemo(() => {
    const now = new Date();
    const lat = gpsCoords ? gpsCoords.lat : activeCity.lat;
    const lng = gpsCoords ? gpsCoords.lng : activeCity.lng;
    const tz = gpsCoords ? undefined : activeCity.tz;
    const coords = new Coordinates(lat, lng);

    let params =
      activeCity.method === 'UmmAlQura'
        ? CalculationMethod.UmmAlQura()
        : activeCity.method === 'Dubai'
        ? CalculationMethod.Dubai()
        : activeCity.method === 'Karachi'
        ? CalculationMethod.Karachi()
        : activeCity.method === 'NorthAmerica'
        ? CalculationMethod.NorthAmerica()
        : CalculationMethod.MuslimWorldLeague();

    if (gpsCoords) {
      params = CalculationMethod.MuslimWorldLeague();
    }
    params.madhab = asrMadhab === 'hanafi' ? Madhab.Hanafi : Madhab.Shafi;

    const pt = new PrayerTimes(coords, now, params);
    const ishraqStart = new Date(pt.sunrise.getTime() + 15 * 60000);
    const zawalStart = new Date(pt.dhuhr.getTime() - 10 * 60000);
    const sunsetMakruh = new Date(pt.maghrib.getTime() - 12 * 60000);
    const nightDurationMs = pt.fajr.getTime() + 24 * 3600 * 1000 - pt.maghrib.getTime();
    const tahajjudLastThird = new Date(pt.maghrib.getTime() + (nightDurationMs * 2) / 3);

    const localeTag = getDateLocaleTag(uiLang);
    let hijriStr = '';
    let gregStr = '';
    try {
      hijriStr = new Intl.DateTimeFormat(`${localeTag}-u-ca-islamic-umalqura`, {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(now);
      gregStr = new Intl.DateTimeFormat(localeTag, {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(now);
    } catch {
      gregStr = now.toDateString();
    }

    return {
      hijriStr,
      gregStr,
      fajr: formatClock(pt.fajr, tz),
      sunrise: formatClock(pt.sunrise, tz),
      ishraq: formatClock(ishraqStart, tz),
      zawalStart: formatClock(zawalStart, tz),
      dhuhr: formatClock(pt.dhuhr, tz),
      asr: formatClock(pt.asr, tz),
      sunsetMakruh: formatClock(sunsetMakruh, tz),
      maghrib: formatClock(pt.maghrib, tz),
      isha: formatClock(pt.isha, tz),
      tahajjud: formatClock(tahajjudLastThird, tz),
    };
  }, [activeCity, asrMadhab, gpsCoords, uiLang]);

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      setGpsError(bucket === 'ur' ? 'آپ کے براؤزر میں GPS لوکیشن دستیاب نہیں۔' : 'GPS location is unavailable in this browser.');
      return;
    }
    setGpsLoading(true);
    setGpsError(null);
    navigator.geolocation.getCurrentPosition(
      pos => {
        setGpsCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setGpsLoading(false);
      },
      err => {
        setGpsError(bucket === 'ur' ? `لوکیشن حاصل نہیں ہو سکی: ${err.message}` : `Unable to get GPS location: ${err.message}`);
        setGpsLoading(false);
      },
      { timeout: 8000 }
    );
  };

  return (
    <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--hairline)]">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2 text-xs font-bold text-[var(--emerald-ink)]">
            <Clock className="w-4 h-4" />
            <span>
              {highlightMode === 'fasting'
                ? inner.prayers.fastingClockTitle
                : inner.prayers.salahClockTitle}
            </span>
          </div>
          <p className="text-sm font-bold text-[var(--ink)]">
            {calculated.hijriStr} · <span className="text-[var(--ink-muted)] font-normal">{calculated.gregStr}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 no-print">
          <select
            value={gpsCoords ? '__gps__' : cityId}
            onChange={e => {
              setGpsCoords(null);
              setCityId(e.target.value);
            }}
            className="rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] px-3 py-2 outline-none focus:border-[var(--accent)] cursor-pointer"
          >
            {gpsCoords && <option value="__gps__">{inner.prayers.currentGps}</option>}
            {CITIES.map(c => (
              <option key={c.id} value={c.id}>
                {useUrduCityNames ? `${c.nameUr} (${c.regionUr})` : `${c.nameEn} (${c.regionEn})`}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleUseLocation}
            disabled={gpsLoading}
            className="px-3 py-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] hover:border-[var(--accent)] flex items-center gap-1.5"
          >
            {gpsLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <MapPin className="w-3.5 h-3.5 text-[var(--accent)]" />}
            <span>{inner.prayers.useGps}</span>
          </button>

          <div className="flex items-center gap-1 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] p-0.5">
            <button
              type="button"
              onClick={() => setAsrMadhab('hanafi')}
              className={`px-2.5 py-1.5 text-xs rounded-md ${
                asrMadhab === 'hanafi'
                  ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
                  : 'text-[var(--ink-muted)]'
              }`}
            >
              {inner.prayers.asrHanafi}
            </button>
            <button
              type="button"
              onClick={() => setAsrMadhab('shafii')}
              className={`px-2.5 py-1.5 text-xs rounded-md ${
                asrMadhab === 'shafii'
                  ? 'bg-[var(--accent)] text-[#0A0F1D] font-bold'
                  : 'text-[var(--ink-muted)]'
              }`}
            >
              {inner.prayers.asrMajority}
            </button>
          </div>
        </div>
      </div>

      {gpsError && <p className="text-xs text-red-400">{gpsError}</p>}

      {highlightMode === 'fasting' ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl border border-[var(--accent)] bg-[var(--accent-soft)] p-3.5 text-center">
            <p className="text-xs text-[var(--ink-muted)]">{inner.prayers.suhoorEnd}</p>
            <p className="text-lg sm:text-xl font-num font-bold text-[var(--accent)] mt-1" dir="ltr">
              {calculated.fajr}
            </p>
          </div>
          <div className="rounded-xl border border-[var(--emerald-ink)]/50 bg-[var(--surface-alt)] p-3.5 text-center">
            <p className="text-xs text-[var(--ink-muted)]">{inner.prayers.iftarTime}</p>
            <p className="text-lg sm:text-xl font-num font-bold text-[var(--emerald-ink)] mt-1" dir="ltr">
              {calculated.maghrib}
            </p>
          </div>
          <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] p-3.5 text-center">
            <p className="text-xs text-[var(--ink-muted)]">{inner.prayers.ishaTaraweeh}</p>
            <p className="text-lg sm:text-xl font-num font-bold text-[var(--ink)] mt-1" dir="ltr">
              {calculated.isha}
            </p>
          </div>
          <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] p-3.5 text-center">
            <p className="text-xs text-[var(--ink-muted)]">{inner.prayers.tahajjudNight}</p>
            <p className="text-lg sm:text-xl font-num font-bold text-[var(--ink)] mt-1" dir="ltr">
              {calculated.tahajjud}
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { label: inner.prayers.fajr, time: calculated.fajr },
            { label: inner.prayers.sunrise, time: calculated.sunrise },
            { label: `${inner.prayers.dhuhr} / ${inner.prayers.jummah}`, time: calculated.dhuhr },
            { label: asrMadhab === 'hanafi' ? inner.prayers.asrHanafi : inner.prayers.asrMajority, time: calculated.asr },
            { label: inner.prayers.maghrib, time: calculated.maghrib },
            { label: inner.prayers.isha, time: calculated.isha },
          ].map(slot => (
            <div
              key={slot.label}
              className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] p-3 text-center"
            >
              <p className="text-xs text-[var(--ink-muted)]">{slot.label}</p>
              <p className="text-base sm:text-lg font-num font-bold text-[var(--accent)] mt-1" dir="ltr">
                {slot.time}
              </p>
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-[11px] sm:text-xs text-[var(--ink-muted)]">
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>{inner.prayers.ishraq}: <strong className="font-num text-[var(--ink)]" dir="ltr">{calculated.ishraq}</strong></span>
          </span>
          <span aria-hidden="true">·</span>
          <span>{inner.prayers.zawalForbidden}: <strong className="font-num text-amber-400" dir="ltr">{calculated.zawalStart} – {calculated.dhuhr}</strong></span>
          <span aria-hidden="true">·</span>
          <span>{inner.prayers.sunsetForbidden}: <strong className="font-num text-amber-400" dir="ltr">{calculated.sunsetMakruh} – {calculated.maghrib}</strong></span>
        </div>
        <span>{inner.prayers.offlineAstroNote}</span>
      </div>
    </div>
  );
};

