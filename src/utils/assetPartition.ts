// Regional Land Units & Shariah Estate Asset Partition Engine
// Covers Bangladesh (all 64 districts + Hissa/Ajutansh), Pakistan (Rural/Urban Marla, Sindh Gunta, Siham),
// India (State-wise UP/Bihar/Bengal/Assam/Maharashtra/South India + Hectare/Are), and General units.
// Strictly preserves Shariah order: Funeral & Debts (with proportional deduction across assets if cash < debts)
// -> Wasiyyat (capped at 1/3 = 33.3333%) -> Heirs' net shares (zero negative outputs).

import { AggregatedHeirShare, fracToNumber, MirathResult } from './mirathEngine';

export type RegionCode = 'bd' | 'pk' | 'in' | 'gen';
export type AssetTypeId = 'land' | 'building' | 'gold' | 'silver' | 'cash' | 'livestock' | 'produce' | 'other';
export type UnitFamily = 'area' | 'weight' | 'count' | 'money';

export interface LandUnitDef {
  id: string;
  fam: UnitFamily;
  f: number; // sq ft for area, grams for weight, 1 for count/money
  nameUr: string;
  nameBn: string;
  nameEn: string;
  reg: RegionCode[];
  approx?: boolean;
  profOnly?: boolean;
}

export const ASSET_TYPES: {
  id: AssetTypeId;
  nameUr: string;
  nameBn: string;
  fams: UnitFamily[];
  divisible: boolean;
}[] = [
  { id: 'land', nameUr: 'زرعی / کاشتکاری زمین', nameBn: 'কৃষি / চাষের জমি', fams: ['area'], divisible: true },
  { id: 'building', nameUr: 'مکان / عمارت / پلاٹ', nameBn: 'বাড়ি / ভবন', fams: ['area', 'count'], divisible: false },
  { id: 'cash', nameUr: 'نقدی / بینک بیلنس', nameBn: 'নগদ / ব্যাংক', fams: ['money'], divisible: true },
  { id: 'gold', nameUr: 'سونا', nameBn: 'স্বর্ণ', fams: ['weight'], divisible: true },
  { id: 'silver', nameUr: 'چاندی', nameBn: 'রূপা', fams: ['weight'], divisible: true },
  { id: 'produce', nameUr: 'غلہ / فصل', nameBn: 'ফসল / শস্য', fams: ['weight'], divisible: true },
  { id: 'livestock', nameUr: 'مویشی / جانور', nameBn: 'গবাদি পশু', fams: ['count'], divisible: false },
  { id: 'other', nameUr: 'دیگر سامان / جائیداد', nameBn: 'অন্যান্য সম্পত্তি', fams: ['count', 'weight', 'area', 'money'], divisible: false },
];

export const BASE_UNITS: LandUnitDef[] = [
  // Area (base = sq ft)
  { id: 'sqft', fam: 'area', f: 1, nameUr: 'مربع فٹ', nameBn: 'বর্গফুট', nameEn: 'sq ft', reg: ['gen', 'bd', 'pk', 'in'] },
  { id: 'sqyd', fam: 'area', f: 9, nameUr: 'مربع گز', nameBn: 'বর্গগজ', nameEn: 'sq yd', reg: ['gen', 'pk', 'in'] },
  { id: 'sqm', fam: 'area', f: 10.7639104, nameUr: 'مربع میٹر', nameBn: 'বর্গমিটার', nameEn: 'sq m', reg: ['gen', 'bd', 'pk', 'in'] },
  { id: 'are', fam: 'area', f: 1076.39104, nameUr: 'ایئر (Are)', nameBn: 'এয়ার', nameEn: 'Are', reg: ['gen', 'in'] },
  { id: 'hectare', fam: 'area', f: 107639.104, nameUr: 'ہیکٹر', nameBn: 'হেক্টর', nameEn: 'Hectare', reg: ['gen', 'in'] },
  { id: 'acre', fam: 'area', f: 43560, nameUr: 'ایکڑ', nameBn: 'একর', nameEn: 'Acre', reg: ['gen', 'bd', 'pk', 'in'] },
  { id: 'shatak', fam: 'area', f: 435.6, nameUr: 'شتک / ڈیسمل / سینٹ', nameBn: 'শতক / ডিসিমাল', nameEn: 'Decimal/Cent', reg: ['bd', 'in'] },
  { id: 'ajutansh', fam: 'area', f: 4.356, nameUr: 'اجوتانش (1/100 شتک)', nameBn: 'অযুতাংশ', nameEn: 'Ajutansh', reg: ['bd'] },

  // Bangladesh / Bengal / Bihar / UP / Assam Bigha-Katha
  { id: 'bigha', fam: 'area', f: 14400, nameUr: 'بیگھا', nameBn: 'বিঘা', nameEn: 'Bigha', reg: ['bd', 'in'], approx: true },
  { id: 'katha', fam: 'area', f: 720, nameUr: 'کٹھا', nameBn: 'কাঠা', nameEn: 'Katha', reg: ['bd', 'in'], approx: true },
  { id: 'chhatak', fam: 'area', f: 45, nameUr: 'چھٹاک', nameBn: 'ছটাক', nameEn: 'Chhatak', reg: ['bd', 'in'], approx: true },
  { id: 'biswa', fam: 'area', f: 1361.25, nameUr: 'بسوہ (پکّا 1/20 بیگھا)', nameBn: 'বিসওয়া', nameEn: 'Biswa', reg: ['in'], approx: true },
  { id: 'biswansi', fam: 'area', f: 68.0625, nameUr: 'بسوانسی (1/20 بسوہ)', nameBn: 'বিসওয়ানসি', nameEn: 'Biswansi', reg: ['in'], approx: true },
  { id: 'dhur', fam: 'area', f: 68.0625, nameUr: 'دُھر (1/20 کٹھا)', nameBn: 'ধুর', nameEn: 'Dhur', reg: ['in'], approx: true },
  { id: 'lessa', fam: 'area', f: 144, nameUr: 'لیسا (آسام)', nameBn: 'লেসা (আসাম)', nameEn: 'Lessa', reg: ['in'], approx: true, profOnly: true },

  // Bangladesh local units
  { id: 'kani', fam: 'area', f: 17280, nameUr: 'کانی', nameBn: 'কানি', nameEn: 'Kani', reg: ['bd'], approx: true },
  { id: 'gonda', fam: 'area', f: 864, nameUr: 'گنڈہ', nameBn: 'গণ্ডা', nameEn: 'Gonda', reg: ['bd'], approx: true },
  { id: 'kora', fam: 'area', f: 216, nameUr: 'کوڑا', nameBn: 'কড়া', nameEn: 'Kora', reg: ['bd'], approx: true },
  { id: 'kranti', fam: 'area', f: 72, nameUr: 'کرانتی', nameBn: 'ক্রান্তি', nameEn: 'Kranti', reg: ['bd'], approx: true },
  { id: 'til', fam: 'area', f: 3.6, nameUr: 'تل', nameBn: 'তিল', nameEn: 'Til', reg: ['bd'], approx: true },
  { id: 'pakhi', fam: 'area', f: 26 * 435.6, nameUr: 'پاکھی', nameBn: 'পাখি', nameEn: 'Pakhi', reg: ['bd'], approx: true, profOnly: true },
  { id: 'doan', fam: 'area', f: 24 * 435.6, nameUr: 'دوان', nameBn: 'দোন', nameEn: 'Doan', reg: ['bd'], approx: true, profOnly: true },
  { id: 'poa', fam: 'area', f: 6 * 435.6, nameUr: 'پوا', nameBn: 'পোয়া', nameEn: 'Poa', reg: ['bd'], approx: true, profOnly: true },
  { id: 'hal', fam: 'area', f: 360 * 435.6, nameUr: 'ہال', nameBn: 'হাল', nameEn: 'Hal', reg: ['bd'], approx: true, profOnly: true },
  { id: 'kedar', fam: 'area', f: 30 * 435.6, nameUr: 'کیدار', nameBn: 'কেদার', nameEn: 'Kedar', reg: ['bd'], approx: true, profOnly: true },
  { id: 'ara', fam: 'area', f: 160 * 435.6, nameUr: 'آرا', nameBn: 'আড়া', nameEn: 'Ara', reg: ['bd'], approx: true, profOnly: true },
  { id: 'butha', fam: 'area', f: 50 * 435.6, nameUr: 'بوتھا', nameBn: 'বুঠা', nameEn: 'Butha', reg: ['bd'], approx: true, profOnly: true },
  { id: 'kati', fam: 'area', f: 20 * 435.6, nameUr: 'کاٹی', nameBn: 'কাটি', nameEn: 'Kati', reg: ['bd'], approx: true, profOnly: true },

  // Pakistan + North/West/South India
  { id: 'kanal', fam: 'area', f: 5445, nameUr: 'کنال', nameBn: 'কানাল', nameEn: 'Kanal', reg: ['pk', 'in'], approx: true },
  { id: 'marla', fam: 'area', f: 272.25, nameUr: 'مرلہ', nameBn: 'মারলা', nameEn: 'Marla', reg: ['pk', 'in'], approx: true },
  { id: 'sarsai', fam: 'area', f: 30.25, nameUr: 'سرسائی (1/9 مرلہ)', nameBn: 'সারসাই', nameEn: 'Sarsai', reg: ['pk', 'in'], approx: true },
  { id: 'gunta', fam: 'area', f: 1089, nameUr: 'گنٹھا (1/40 ایکڑ)', nameBn: 'গুন্ঠা', nameEn: 'Gunta', reg: ['pk', 'in'] },
  { id: 'ghumaon', fam: 'area', f: 43560, nameUr: 'گھماؤں (ایکڑ)', nameBn: 'ঘুমাও', nameEn: 'Ghumaon', reg: ['pk'] },
  { id: 'murabba', fam: 'area', f: 1089000, nameUr: 'مربع (25 ایکڑ)', nameBn: 'মুরাব্বা', nameEn: 'Murabba', reg: ['pk'] },
  { id: 'ankanam', fam: 'area', f: 72, nameUr: 'انکنم', nameBn: 'অঙ্কনম', nameEn: 'Ankanam', reg: ['in'], profOnly: true },
  { id: 'ground', fam: 'area', f: 2400, nameUr: 'گراؤنڈ', nameBn: 'গ্রাউন্ড', nameEn: 'Ground', reg: ['in'], profOnly: true },

  // Weight (base = gram)
  { id: 'g', fam: 'weight', f: 1, nameUr: 'گرام', nameBn: 'গ্রাম', nameEn: 'gram', reg: ['gen', 'bd', 'pk', 'in'] },
  { id: 'kg', fam: 'weight', f: 1000, nameUr: 'کلوگرام', nameBn: 'কেজি', nameEn: 'kg', reg: ['gen', 'bd', 'pk', 'in'] },
  { id: 'tola', fam: 'weight', f: 11.6638, nameUr: 'تولہ / بھری', nameBn: 'ভরি / তোলা', nameEn: 'Tola/Bhori', reg: ['gen', 'bd', 'pk', 'in'] },
  { id: 'masha', fam: 'weight', f: 0.971983, nameUr: 'ماشہ', nameBn: 'আনা', nameEn: 'Masha', reg: ['gen', 'bd', 'pk', 'in'] },
  { id: 'ratti', fam: 'weight', f: 0.121498, nameUr: 'رتی', nameBn: 'রতি', nameEn: 'Ratti', reg: ['gen', 'bd', 'pk', 'in'] },
  { id: 'ozt', fam: 'weight', f: 31.1034768, nameUr: 'اونس', nameBn: 'আউন্স', nameEn: 'troy oz', reg: ['gen'] },
  { id: 'maund', fam: 'weight', f: 40000, nameUr: 'من (40 کلو)', nameBn: 'মণ (৪০ কেজি)', nameEn: 'Maund (40kg)', reg: ['bd', 'pk', 'in'], approx: true },
  { id: 'quintal', fam: 'weight', f: 100000, nameUr: 'کوئنٹل', nameBn: 'কুইন্টাল', nameEn: 'Quintal', reg: ['gen', 'in'] },
  { id: 'tonne', fam: 'weight', f: 1000000, nameUr: 'ٹن', nameBn: 'টন', nameEn: 'Tonne', reg: ['gen'] },

  // Count & Money
  { id: 'piece', fam: 'count', f: 1, nameUr: 'عدد / عددِ جانور', nameBn: 'টি / সংখ্যা', nameEn: 'piece', reg: ['gen', 'bd', 'pk', 'in'] },
  { id: 'money', fam: 'money', f: 1, nameUr: 'رقم', nameBn: 'টাকা / অঙ্ক', nameEn: 'amount', reg: ['gen', 'bd', 'pk', 'in'] },
];

export const REGION_CHAINS: Record<RegionCode, { id: string; labelUr: string; labelBn: string; units: string[] }[]> = {
  bd: [
    { id: 'bd_std_khatian', labelUr: 'ایکڑ → شتک → اجوتانش (سرکاری کھتیان)', labelBn: 'একর → শতক → অযুতাংশ (সরকারি খতিয়ান)', units: ['acre', 'shatak', 'ajutansh'] },
    { id: 'bd_bigha_katha', labelUr: 'بیگھا → کٹھا → چھٹاک → مربع فٹ', labelBn: 'বিঘা → কাঠা → ছটাক → বর্গফুট', units: ['bigha', 'katha', 'chhatak', 'sqft'] },
    { id: 'bd_bigha_shatak', labelUr: 'بیگھا → شتک', labelBn: 'বিঘা → শতক', units: ['bigha', 'shatak'] },
    { id: 'bd_kani_gonda_kora', labelUr: 'کانی → گنڈہ → کوڑا → شتک', labelBn: 'কানি → গণ্ডা → কড়া → শতক', units: ['kani', 'gonda', 'kora', 'shatak'] },
    { id: 'bd_kani_full', labelUr: 'کانی → گنڈہ → کوڑا → کرانتی → تل', labelBn: 'কানি → গণ্ডা → কড়া → ক্রান্তি → তিল', units: ['kani', 'gonda', 'kora', 'kranti', 'til'] },
    { id: 'bd_pakhi_shatak', labelUr: 'پاکھی → شتک', labelBn: 'পাখি → শতক', units: ['pakhi', 'shatak'] },
    { id: 'bd_hal_kedar', labelUr: 'ہال → کیدار → شتک', labelBn: 'হাল → কেদার → শতক', units: ['hal', 'kedar', 'shatak'] },
    { id: 'bd_doan_poa', labelUr: 'دوان → پوا → شتک', labelBn: 'দোন → পোয়া → শতক', units: ['doan', 'poa', 'shatak'] },
    { id: 'bd_ara_butha', labelUr: 'آرا → بوتھا → کٹھا → شتک', labelBn: 'আড়া → বুঠা → কাঠা → শতক', units: ['ara', 'butha', 'katha', 'shatak'] },
    { id: 'bd_kati_kora', labelUr: 'کاٹی → کوڑا → شتک', labelBn: 'কাটি → কড়া → শতক', units: ['kati', 'kora', 'shatak'] },
    { id: 'bd_shatak_sqft', labelUr: 'شتک → مربع فٹ', labelBn: 'শতক → বর্গফুট', units: ['shatak', 'sqft'] },
  ],
  pk: [
    { id: 'pk_acre_kanal', labelUr: 'ایکڑ → کنال → مرلہ → سرسائی', labelBn: 'একর → কানাল → মারলা → সারসাই', units: ['acre', 'kanal', 'marla', 'sarsai'] },
    { id: 'pk_kanal_marla', labelUr: 'کنال → مرلہ → مربع فٹ', labelBn: 'কানাল → মারলা → বর্গফুট', units: ['kanal', 'marla', 'sqft'] },
    { id: 'pk_sindh_gunta', labelUr: 'ایکڑ → گنٹھا (سندھ زرعی ریکارڈ) → مربع فٹ', labelBn: 'একর → গুন্ঠা (সিন্ধু) → বর্গফুট', units: ['acre', 'gunta', 'sqft'] },
    { id: 'pk_murabba', labelUr: 'مربع → ایکڑ → کنال → مرلہ', labelBn: 'মুরাব্বা → একর → কানাল → মারলা', units: ['murabba', 'acre', 'kanal', 'marla'] },
  ],
  in: [
    { id: 'in_bhulekh', labelUr: 'ہیکٹر → ایئر → مربع میٹر (سرکاری کھتونی / Bhulekh)', labelBn: 'হেক্টর → এয়ার → বর্গমিটার (সরকারি খতিয়ান)', units: ['hectare', 'are', 'sqm'] },
    { id: 'in_up_biswa', labelUr: 'بیگھا → بسوہ → بسوانسی (یوپی/اتراکھنڈ/راجستھان)', labelBn: 'বিঘা → বিসওয়া → বিসওয়ানসি (ইউপি)', units: ['bigha', 'biswa', 'biswansi'] },
    { id: 'in_bihar_dhur', labelUr: 'بیگھا → کٹھا → دُھر (بہار/جھارکھنڈ)', labelBn: 'বিঘা → কাঠা → ধুর (বিহার)', units: ['bigha', 'katha', 'dhur'] },
    { id: 'in_bengal', labelUr: 'بیگھا → کٹھا → چھٹاک → شتک (مغربی بنگال)', labelBn: 'বিঘা → কাঠা → ছটাক → শতক (পশ্চিমবঙ্গ)', units: ['bigha', 'katha', 'chhatak', 'sqft'] },
    { id: 'in_assam', labelUr: 'بیگھا → کٹھا → لیسا (آسام)', labelBn: 'বিঘা → কাঠা → লেসা (আসাম)', units: ['bigha', 'katha', 'lessa'] },
    { id: 'in_west_gunta', labelUr: 'ایکڑ → گنٹھا → مربع فٹ (مہاراشٹر/گجرات/کرناٹک)', labelBn: 'একর → গুন্ঠা → বর্গফুট', units: ['acre', 'gunta', 'sqft'] },
    { id: 'in_south_cent', labelUr: 'ایکڑ → سینٹ → مربع فٹ (جنوبی ہند)', labelBn: 'একর → সেন্ট → বর্গফুট', units: ['acre', 'shatak', 'sqft'] },
    { id: 'in_kanal_marla', labelUr: 'کنال → مرلہ → سرسائی (پنجاب/ہریانہ/کشمیر)', labelBn: 'কানাল → মারলা → সারসাই', units: ['kanal', 'marla', 'sarsai'] },
  ],
  gen: [
    { id: 'gen_acre', labelUr: 'ایکڑ → مربع فٹ', labelBn: 'একর → বর্গফুট', units: ['acre', 'sqft'] },
    { id: 'gen_hectare', labelUr: 'ہیکٹر → ایئر → مربع میٹر', labelBn: 'হেক্টর → এয়ার → বর্গমিটার', units: ['hectare', 'are', 'sqm'] },
  ],
};

export interface AssetRowInput {
  id: number;
  type: AssetTypeId;
  label: string;
  qty: number;
  unitId: string;
  estimatedMoneyValue: number; // Optional money valuation used ONLY if debts > cash!
}

export interface PartitionInput {
  assets: AssetRowInput[];
  funeralAndDebts: number; // Money amount
  bequestPct: number; // Max 33.333333%
  region: RegionCode;
  chainUnits: string[];
  unitFactors: Record<string, number>; // Effective factor map (base + profile + custom overrides)
  customUnits: LandUnitDef[];
}

export interface HeirAssetAllocation {
  assetId: number;
  assetType: AssetTypeId;
  assetLabel: string;
  unitId: string;
  divisible: boolean;
  groupAmountInUnit: number;
  eachAmountInUnit: number;
  groupChainText: string;
  eachChainText: string;
}

export interface AssetPartitionResult {
  warnings: { id: string; textUr: string; textBn: string; severity: 'warn' | 'error' }[];
  debtSummary: {
    totalDebts: number;
    paidFromCash: number;
    paidFromNonCashValue: number;
    unpaidShortfall: number;
    estateExhausted: boolean;
  };
  bequestPctApplied: number;
  bequestAllocations: {
    assetId: number;
    assetType: AssetTypeId;
    assetLabel: string;
    unitId: string;
    amountInUnit: number;
    chainText: string;
  }[];
  heirAllocations: {
    heir: AggregatedHeirShare;
    items: HeirAssetAllocation[];
  }[];
}

function safePos(n: unknown): number {
  const v = typeof n === 'number' ? n : Number(n);
  if (!Number.isFinite(v) || v <= 0) return 0;
  return v;
}

export function formatBreakdownChain(
  baseQty: number,
  unitIds: string[],
  allUnits: LandUnitDef[],
  factorMap: Record<string, number>,
  lang: 'ur' | 'bn' = 'ur'
): string {
  if (baseQty <= 0 || unitIds.length < 2) return '';
  let rem = baseQty;
  const parts: string[] = [];

  for (let i = 0; i < unitIds.length; i++) {
    const u = allUnits.find(x => x.id === unitIds[i]);
    if (!u) continue;
    const f = factorMap[u.id] > 0 ? factorMap[u.id] : u.f;
    const name = lang === 'bn' ? u.nameBn : u.nameUr;

    if (i < unitIds.length - 1) {
      const q = Math.floor(rem / f + 1e-9);
      if (q > 0) {
        parts.push(`${q.toLocaleString()} ${name}`);
        rem = Math.max(0, rem - q * f);
      }
    } else {
      const v = rem / f;
      if (v > 0.005) {
        parts.push(`${Number(v.toFixed(2)).toLocaleString()} ${name}`);
      }
    }
  }
  return parts.join(' · ');
}

export function computeAssetPartition(
  mirath: MirathResult,
  input: PartitionInput,
  lang: 'ur' | 'bn' = 'ur'
): AssetPartitionResult {
  const allUnits = [...BASE_UNITS, ...input.customUnits];
  const warnings: AssetPartitionResult['warnings'] = [];

  const validAssets = input.assets
    .map(a => {
      const u = allUnits.find(x => x.id === a.unitId);
      const qty = safePos(a.qty);
      const factor = u ? (input.unitFactors[u.id] > 0 ? input.unitFactors[u.id] : u.f) : 1;
      return {
        ...a,
        qty,
        unit: u,
        factor,
        netBase: qty * factor, // base quantity (sq ft / grams / money / pieces)
        estimatedMoneyValue: safePos(a.estimatedMoneyValue),
      };
    })
    .filter(a => a.qty > 0 && a.unit);

  const debts = safePos(input.funeralAndDebts);
  let paidFromCash = 0;
  let paidFromNonCashValue = 0;
  let unpaidShortfall = 0;
  let estateExhausted = false;

  // Step 1: Deduct funeral costs + debts
  if (debts > 0) {
    const cashAssets = validAssets.filter(a => a.type === 'cash');
    const totalCash = cashAssets.reduce((s, a) => s + a.netBase, 0);

    if (debts <= totalCash) {
      const ratio = totalCash > 0 ? Math.max(0, (totalCash - debts) / totalCash) : 0;
      cashAssets.forEach(a => {
        a.netBase = Math.max(0, a.netBase * ratio);
      });
      paidFromCash = debts;
    } else {
      // Cash completely used up for debt
      paidFromCash = totalCash;
      cashAssets.forEach(a => {
        a.netBase = 0;
      });
      const remainingDebt = debts - totalCash;

      // Check non-cash assets that have an estimated money value
      const valuedNonCash = validAssets.filter(a => a.type !== 'cash' && a.estimatedMoneyValue > 0);
      const totalNonCashValue = valuedNonCash.reduce((s, a) => s + a.estimatedMoneyValue, 0);

      if (totalNonCashValue > 0) {
        if (remainingDebt >= totalNonCashValue) {
          // Entire valued estate consumed by debts
          paidFromNonCashValue = totalNonCashValue;
          unpaidShortfall = remainingDebt - totalNonCashValue;
          valuedNonCash.forEach(a => {
            a.netBase = 0;
          });
          // Check if there are unvalued non-cash assets left
          const hasUnvalued = validAssets.some(a => a.type !== 'cash' && a.estimatedMoneyValue === 0);
          if (!hasUnvalued) {
            estateExhausted = true;
          }
          warnings.push({
            id: 'debt_consumes_valued',
            severity: 'error',
            textUr:
              'قرض اور تجہیز و تکفین کی رقم نقدی اور تخمینی مالیت والے اثاثوں کے برابر یا اس سے زیادہ ہے؛ پہلے قرض کی ادائیگی فرض ہے، اس کے بعد ہی وراثت تقسیم ہوگی۔',
            textBn:
              'ঋণ ও দাফন-কাফনের খরচ নগদ ও মূল্যায়িত সম্পদের সমান বা বেশি; আগে ঋণ পরিশোধ ফরয, এরপর ওয়ারিশগণ অংশ পাবেন।',
          });
        } else {
          // Proportionally scale down valued non-cash assets
          const ratio = Math.max(0, (totalNonCashValue - remainingDebt) / totalNonCashValue);
          valuedNonCash.forEach(a => {
            a.netBase = Math.max(0, a.netBase * ratio);
          });
          paidFromNonCashValue = remainingDebt;
          const hasUnvalued = validAssets.some(a => a.type !== 'cash' && a.estimatedMoneyValue === 0);
          warnings.push({
            id: 'debt_from_assets',
            severity: 'warn',
            textUr: hasUnvalued
              ? `نقدی کم ہونے کی وجہ سے بقیہ قرض (${Math.round(remainingDebt).toLocaleString()}) صرف ان غیر نقد اثاثوں سے منہا کیا گیا ہے جن کی تخمینی قیمت درج تھی؛ اگر تمام اثاثوں پر متناسب کٹوتی مطلوب ہو تو باقی اثاثوں کی قیمت بھی درج کریں۔`
              : `نقدی کم ہونے کی وجہ سے بقیہ قرض (${Math.round(remainingDebt).toLocaleString()}) کو غیر نقد اثاثوں کی درج کردہ تخمینی مالیت سے متناسب طور پر منہا کر دیا گیا ہے۔`,
            textBn: hasUnvalued
              ? `নগদ কম থাকায় অবশিষ্ট ঋণ (${Math.round(remainingDebt).toLocaleString()}) কেবল যে সম্পদগুলোর মূল্য লেখা হয়েছে সেগুলো থেকে বাদ দেওয়া হয়েছে; সব সম্পদে আনুপাতিক সমন্বয়ের জন্য বাকিগুলোরও মূল্য দিন।`
              : `নগদ কম থাকায় অবশিষ্ট ঋণ (${Math.round(remainingDebt).toLocaleString()}) অন্যান্য সম্পদের আনুমানিক মূল্য থেকে আনুপাতিকভাবে বাদ দেওয়া হয়েছে।`,
          });
        }
      } else {
        unpaidShortfall = remainingDebt;
        warnings.push({
          id: 'debt_needs_valuation',
          severity: 'error',
          textUr: `قرض (${debts.toLocaleString()}) موجودہ نقدی (${totalCash.toLocaleString()}) سے ${remainingDebt.toLocaleString()} زیادہ ہے۔ شریعت میں قرض کی ادائیگی میراث سے مقدم ہے؛ براہِ کرم زمین یا دیگر اثاثوں کی "تخمینی قیمت" خانے میں درج کریں تاکہ بقیہ قرض منہا ہو سکے۔`,
          textBn: `ঋণ (${debts.toLocaleString()}) নগদ অর্থের (${totalCash.toLocaleString()}) চেয়ে ${remainingDebt.toLocaleString()} বেশি। শরীয়তে ঋণ পরিশোধ মিরাসের আগে; সঠিক হিসাবের জন্য জমি বা সম্পদের "আনুমানিক মূল্য" ঘরে লিখুন।`,
        });
      }
    }
  }

  // Step 2: Wasiyyat (capped strictly at 1/3 = 33.3333%)
  let bqPct = safePos(input.bequestPct);
  if (bqPct > 100 / 3) {
    bqPct = 100 / 3;
    warnings.push({
      id: 'bequest_cap',
      severity: 'warn',
      textUr: 'شرعی وصیت کل خالص ترکے کے ایک تہائی (33.33%) سے زیادہ نافذ نہیں ہو سکتی (بشرطیکہ باقی ورثاء بالغ ہو کر اجازت نہ دیں)؛ اس لیے وصیت کو 33.33% پر محدود کر دیا گیا ہے۔',
      textBn: 'শরয়ি অসিয়ত মোট সম্পদের এক-তৃতীয়াংশের (৩৩.৩৩%) বেশি কার্যকর হয় না; তাই তা ৩৩.৩৩%-এ সীমিত করা হয়েছে।',
    });
  }
  const bqRatio = Math.max(0, Math.min(1 / 3, bqPct / 100));

  const bequestAllocations: AssetPartitionResult['bequestAllocations'] = [];
  if (bqRatio > 0 && !estateExhausted) {
    for (const a of validAssets) {
      const bqBase = Math.max(0, a.netBase * bqRatio);
      a.netBase = Math.max(0, a.netBase * (1 - bqRatio));
      if (bqBase > 0) {
        const typ = ASSET_TYPES.find(t => t.id === a.type)!;
        const unit = a.unit!;
        const chainIds =
          unit.fam === 'area'
            ? input.chainUnits
            : unit.fam === 'weight' && (unit.id === 'tola' || unit.id === 'masha' || unit.id === 'ratti')
            ? ['tola', 'masha', 'ratti']
            : unit.fam === 'weight' && unit.id === 'kg'
            ? ['kg', 'g']
            : [];
        bequestAllocations.push({
          assetId: a.id,
          assetType: a.type,
          assetLabel: a.label || (lang === 'bn' ? typ.nameBn : typ.nameUr),
          unitId: unit.id,
          amountInUnit: bqBase / a.factor,
          chainText: formatBreakdownChain(bqBase, chainIds, allUnits, input.unitFactors, lang),
        });
      }
    }
  }

  // Step 3: Allocate net remaining assets strictly non-negatively across aggregated heirs
  const heirAllocations = mirath.aggregated.map(heir => {
    const groupRatio = Math.max(0, fracToNumber(heir.totalGroupFrac));
    const eachRatio = Math.max(0, fracToNumber(heir.perPersonFrac));

    const items: HeirAssetAllocation[] = validAssets.map(a => {
      const typ = ASSET_TYPES.find(t => t.id === a.type)!;
      const unit = a.unit!;
      const grpBase = Math.max(0, a.netBase * groupRatio);
      const eachBase = Math.max(0, a.netBase * eachRatio);

      const chainIds =
        unit.fam === 'area'
          ? input.chainUnits
          : unit.fam === 'weight' && (unit.id === 'tola' || unit.id === 'masha' || unit.id === 'ratti')
          ? ['tola', 'masha', 'ratti']
          : unit.fam === 'weight' && unit.id === 'kg'
          ? ['kg', 'g']
          : [];

      return {
        assetId: a.id,
        assetType: a.type,
        assetLabel: a.label || (lang === 'bn' ? typ.nameBn : typ.nameUr),
        unitId: unit.id,
        divisible: typ.divisible,
        groupAmountInUnit: Math.max(0, grpBase / a.factor),
        eachAmountInUnit: Math.max(0, eachBase / a.factor),
        groupChainText: formatBreakdownChain(grpBase, chainIds, allUnits, input.unitFactors, lang),
        eachChainText: formatBreakdownChain(eachBase, chainIds, allUnits, input.unitFactors, lang),
      };
    });

    return { heir, items };
  });

  return {
    warnings,
    debtSummary: {
      totalDebts: debts,
      paidFromCash,
      paidFromNonCashValue,
      unpaidShortfall,
      estateExhausted,
    },
    bequestPctApplied: bqPct,
    bequestAllocations,
    heirAllocations,
  };
}
