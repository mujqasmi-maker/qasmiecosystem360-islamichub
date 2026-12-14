// Exact BigInt-rational Hanafi Mirath (Fara'id) Engine
// Guaranteed non-negative shares, exact Awl, Radd (excluding spouses), Umariyyatayn,
// Akdariyyah/Himariyyah Hanafi compliance, Asaba bil-ghayr / ma'a al-ghayr,
// distant agnates, and Dhawil-Arham (Ahl al-Qarabah).

export type DeceasedGender = 'male' | 'female';
export type MadhhabCode = 'hanafi' | 'shafii' | 'maliki' | 'hanbali';

export interface Frac {
  num: bigint;
  den: bigint;
}

function gcdBig(a: bigint, b: bigint): bigint {
  let x = a < 0n ? -a : a;
  let y = b < 0n ? -b : b;
  while (y !== 0n) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x === 0n ? 1n : x;
}

function lcmBig(a: bigint, b: bigint): bigint {
  if (a === 0n || b === 0n) return 0n;
  return (a / gcdBig(a, b)) * b;
}

export function frac(num: bigint | number, den: bigint | number = 1n): Frac {
  const n = typeof num === 'bigint' ? num : BigInt(num);
  const d = typeof den === 'bigint' ? den : BigInt(den);
  if (d === 0n) throw new Error('Division by zero in fraction');
  if (n === 0n) return { num: 0n, den: 1n };
  const sign = d < 0n ? -1n : 1n;
  const g = gcdBig(n, d);
  return { num: (n * sign) / g, den: (d * sign) / g };
}

export const ZERO_FRAC = frac(0n, 1n);
export const ONE_FRAC = frac(1n, 1n);

export function addFrac(a: Frac, b: Frac): Frac {
  return frac(a.num * b.den + b.num * a.den, a.den * b.den);
}

export function subFrac(a: Frac, b: Frac): Frac {
  return frac(a.num * b.den - b.num * a.den, a.den * b.den);
}

export function mulFrac(a: Frac, b: Frac): Frac {
  return frac(a.num * b.num, a.den * b.den);
}

export function divFrac(a: Frac, b: Frac): Frac {
  if (b.num === 0n) throw new Error('Division by zero fraction');
  return frac(a.num * b.den, a.den * b.num);
}

export function cmpFrac(a: Frac, b: Frac): number {
  const diff = a.num * b.den - b.num * a.den;
  return diff > 0n ? 1 : diff < 0n ? -1 : 0;
}

export function fracToNumber(f: Frac): number {
  // Convert safely using high precision scaling
  if (f.num === 0n) return 0;
  const scaled = (f.num * 1_000_000_000_000n) / f.den;
  return Number(scaled) / 1_000_000_000_000;
}

export function formatFrac(f: Frac): string {
  if (f.num === 0n) return '0';
  if (f.den === 1n) return f.num.toString();
  return `${f.num.toString()}/${f.den.toString()}`;
}

export interface MirathInput {
  madhhab?: MadhhabCode;
  deceasedGender: DeceasedGender;
  husband: boolean;
  wives: number;
  sons: number;
  daughters: number;
  sSons: number;
  sDaughters: number;
  father: boolean;
  mother: boolean;
  dada: boolean;
  dadi: boolean;
  nani: boolean;
  fBrothers: number;
  fSisters: number;
  pBrothers: number;
  pSisters: number;
  mSiblings: number;
  // Distant agnates
  fbSon: number;
  pbSon: number;
  fUncle: number;
  pUncle: number;
  fUncleSon: number;
  pUncleSon: number;
  // Dhawil-Arham
  dSon: number;
  dDaughter: number;
  nana: boolean;
  sisSon: number;
  sisDaughter: number;
  broDaughter: number;
  khala: number;
  mamu: number;
  phupi: number;
}

export const DEFAULT_MIRATH_INPUT: MirathInput = {
  madhhab: 'hanafi',
  deceasedGender: 'male',
  husband: false,
  wives: 0,
  sons: 0,
  daughters: 0,
  sSons: 0,
  sDaughters: 0,
  father: false,
  mother: false,
  dada: false,
  dadi: false,
  nani: false,
  fBrothers: 0,
  fSisters: 0,
  pBrothers: 0,
  pSisters: 0,
  mSiblings: 0,
  fbSon: 0,
  pbSon: 0,
  fUncle: 0,
  pUncle: 0,
  fUncleSon: 0,
  pUncleSon: 0,
  dSon: 0,
  dDaughter: 0,
  nana: false,
  sisSon: 0,
  sisDaughter: 0,
  broDaughter: 0,
  khala: 0,
  mamu: 0,
  phupi: 0,
};

export type HeirLineKey =
  | 'husband'
  | 'wives'
  | 'sons'
  | 'daughters_fixed'
  | 'daughters_asaba'
  | 'ssons'
  | 'sdaughters_fixed'
  | 'sdaughters_takmila'
  | 'sdaughters_asaba'
  | 'father_fixed'
  | 'father_residue'
  | 'mother'
  | 'dada_fixed'
  | 'dada_residue'
  | 'dadi'
  | 'nani'
  | 'fbrothers'
  | 'fsisters_fixed'
  | 'fsisters_asaba'
  | 'fsisters_maal_ghayr'
  | 'pbrothers'
  | 'psisters_fixed'
  | 'psisters_takmila'
  | 'psisters_asaba'
  | 'psisters_maal_ghayr'
  | 'msiblings_fixed'
  | 'agn_fbSon'
  | 'agn_pbSon'
  | 'agn_fUncle'
  | 'agn_pUncle'
  | 'agn_fUncleSon'
  | 'agn_pUncleSon'
  | 'dar_dSon'
  | 'dar_dDaughter'
  | 'dar_nana'
  | 'dar_sisSon'
  | 'dar_sisDaughter'
  | 'dar_broDaughter'
  | 'dar_khala'
  | 'dar_mamu'
  | 'dar_phupi';

export interface ShareEntry {
  key: HeirLineKey;
  baseHeirId: string;
  labelUr: string;
  labelBn: string;
  roleUr: string;
  roleBn: string;
  groupFrac: Frac;
  perPersonFrac: Frac;
  headCount: number;
  groupPct: number;
  perPersonPct: number;
  sihamGroup: bigint;
  sihamEach: bigint;
}

export interface AggregatedHeirShare {
  baseHeirId: string;
  labelUr: string;
  labelBn: string;
  headCount: number;
  totalGroupFrac: Frac;
  perPersonFrac: Frac;
  totalGroupPct: number;
  perPersonPct: number;
  sihamGroup: bigint;
  sihamEach: bigint;
  rolesUr: string[];
  rolesBn: string[];
}

export interface ExcludedHeir {
  heirId: string;
  labelUr: string;
  labelBn: string;
  reasonUr: string;
  reasonBn: string;
}

export interface MirathResult {
  madhhab: MadhhabCode;
  shares: ShareEntry[];
  aggregated: AggregatedHeirShare[];
  excluded: ExcludedHeir[];
  notes: { id: string; textUr: string; textBn: string }[];
  caseType:
    | 'normal'
    | 'awl'
    | 'radd'
    | 'umariyyatayn'
    | 'akdariyyah'
    | 'mushtaraka'
    | 'dhawil_arham'
    | 'spouse_only_leftover';
  aslMasalah: bigint; // Base denominator after tas'heeh (total siham)
  unassignedFrac: Frac;
  unassignedPct: number;
}

export const HEIR_LABELS: Record<
  string,
  { ur: string; bn: string; isFar?: boolean; isToggle?: boolean; max?: number }
> = {
  husband: { ur: 'شوہر', bn: 'স্বামী', isToggle: true },
  wives: { ur: 'بیویاں', bn: 'স্ত্রী', max: 4 },
  sons: { ur: 'بیٹے', bn: 'পুত্র' },
  daughters: { ur: 'بیٹیاں', bn: 'কন্যা' },
  sSons: { ur: 'پوتے (بیٹے کے بیٹے)', bn: 'পৌত্র (পুত্রের পুত্র)' },
  sDaughters: { ur: 'پوتیاں (بیٹے کی بیٹیاں)', bn: 'পৌত্রী (পুত্রের কন্যা)' },
  father: { ur: 'والد', bn: 'পিতা', isToggle: true },
  mother: { ur: 'والدہ', bn: 'মাতা', isToggle: true },
  dada: { ur: 'دادا', bn: 'দাদা (পিতামহ)', isToggle: true },
  dadi: { ur: 'دادی', bn: 'দাদী (পিতার মাতা)', isToggle: true },
  nani: { ur: 'نانی', bn: 'নানী (মাতার মাতা)', isToggle: true },
  fBrothers: { ur: 'سگے بھائی', bn: 'সহোদর ভাই' },
  fSisters: { ur: 'سگی بہنیں', bn: 'সহোদর বোন' },
  pBrothers: { ur: 'علاتی بھائی (صرف باپ شریک)', bn: 'বৈমাত্রেয় (পিতৃসূত্রে) ভাই' },
  pSisters: { ur: 'علاتی بہنیں (صرف باپ شریک)', bn: 'বৈমাত্রেয় (পিতৃসূত্রে) বোন' },
  mSiblings: { ur: 'اخیافی بھائی/بہن (صرف ماں شریک)', bn: 'বৈপিত্রেয় (মাতৃসূত্রে) ভাই/বোন' },
  // Distant agnates
  fbSon: { ur: 'سگے بھائی کا بیٹا (بھتیجا)', bn: 'সহোদর ভাইয়ের পুত্র (ভাতিজা)', isFar: true },
  pbSon: { ur: 'علاتی بھائی کا بیٹا (بھتیجا)', bn: 'বৈমাত্রেয় ভাইয়ের পুত্র', isFar: true },
  fUncle: { ur: 'سگا چچا', bn: 'আপন চাচা', isFar: true },
  pUncle: { ur: 'علاتی چچا', bn: 'বৈমাত্রেয় চাচা', isFar: true },
  fUncleSon: { ur: 'سگے چچا کا بیٹا (چچازاد)', bn: 'আপন চাচাতো ভাই', isFar: true },
  pUncleSon: { ur: 'علاتی چچا کا بیٹا (چچازاد)', bn: 'বৈমাত্রেয় চাচাতো ভাই', isFar: true },
  // Dhawil-Arham
  dSon: { ur: 'بیٹی کا بیٹا (نواسا)', bn: 'কন্যার পুত্র (নাতি)', isFar: true },
  dDaughter: { ur: 'بیٹی کی بیٹی (نواسی)', bn: 'কন্যার কন্যা (নাতনি)', isFar: true },
  nana: { ur: 'نانا', bn: 'নানা (মাতামহ)', isFar: true, isToggle: true },
  sisSon: { ur: 'بہن کا بیٹا (بھانجا)', bn: 'বোনের পুত্র (ভাগ্নে)', isFar: true },
  sisDaughter: { ur: 'بہن کی بیٹی (بھانجی)', bn: 'বোনের কন্যা (ভাগ্নি)', isFar: true },
  broDaughter: { ur: 'بھائی کی بیٹی (بھتیجی)', bn: 'ভাইয়ের কন্যা (ভাতিজি)', isFar: true },
  khala: { ur: 'خالہ', bn: 'খালা', isFar: true },
  mamu: { ur: 'ماموں', bn: 'মামা', isFar: true },
  phupi: { ur: 'پھوپھی', bn: 'ফুফু', isFar: true },
};

const AGN_ORDER = [
  'fbSon',
  'pbSon',
  'fUncle',
  'pUncle',
  'fUncleSon',
  'pUncleSon',
] as const;

function clampNonNegInt(n: unknown, max?: number): number {
  const parsed = typeof n === 'number' ? n : Number(n);
  if (!Number.isFinite(parsed) || parsed <= 0) return 0;
  const floored = Math.floor(parsed);
  return max !== undefined ? Math.min(max, floored) : floored;
}

export function sanitizeMirathInput(raw: MirathInput): MirathInput {
  const madhhab: MadhhabCode =
    raw.madhhab === 'shafii' || raw.madhhab === 'maliki' || raw.madhhab === 'hanbali'
      ? raw.madhhab
      : 'hanafi';
  const gender: DeceasedGender = raw.deceasedGender === 'female' ? 'female' : 'male';
  return {
    madhhab,
    deceasedGender: gender,
    husband: gender === 'female' ? Boolean(raw.husband) : false,
    wives: gender === 'male' ? clampNonNegInt(raw.wives, 4) : 0,
    sons: clampNonNegInt(raw.sons),
    daughters: clampNonNegInt(raw.daughters),
    sSons: clampNonNegInt(raw.sSons),
    sDaughters: clampNonNegInt(raw.sDaughters),
    father: Boolean(raw.father),
    mother: Boolean(raw.mother),
    dada: Boolean(raw.dada),
    dadi: Boolean(raw.dadi),
    nani: Boolean(raw.nani),
    fBrothers: clampNonNegInt(raw.fBrothers),
    fSisters: clampNonNegInt(raw.fSisters),
    pBrothers: clampNonNegInt(raw.pBrothers),
    pSisters: clampNonNegInt(raw.pSisters),
    mSiblings: clampNonNegInt(raw.mSiblings),
    fbSon: clampNonNegInt(raw.fbSon),
    pbSon: clampNonNegInt(raw.pbSon),
    fUncle: clampNonNegInt(raw.fUncle),
    pUncle: clampNonNegInt(raw.pUncle),
    fUncleSon: clampNonNegInt(raw.fUncleSon),
    pUncleSon: clampNonNegInt(raw.pUncleSon),
    dSon: clampNonNegInt(raw.dSon),
    dDaughter: clampNonNegInt(raw.dDaughter),
    nana: Boolean(raw.nana),
    sisSon: clampNonNegInt(raw.sisSon),
    sisDaughter: clampNonNegInt(raw.sisDaughter),
    broDaughter: clampNonNegInt(raw.broDaughter),
    khala: clampNonNegInt(raw.khala),
    mamu: clampNonNegInt(raw.mamu),
    phupi: clampNonNegInt(raw.phupi),
  };
}

interface RawShare {
  key: HeirLineKey;
  baseHeirId: string;
  roleUr: string;
  roleBn: string;
  headCount: number;
  frac: Frac;
}

export function calculateMirath(rawInput: MirathInput): MirathResult {
  const input = sanitizeMirathInput(rawInput);
  const madhhab: MadhhabCode = input.madhhab || 'hanafi';
  const notes: { id: string; textUr: string; textBn: string }[] = [];

  const hasChildren = input.sons > 0 || input.daughters > 0;
  const hasGrandkids = input.sons === 0 && (input.sSons > 0 || input.sDaughters > 0);
  const hasMaleDescendantAsaba = input.sons > 0 || (input.sons === 0 && input.sSons > 0);
  const hasAnyDescendant = hasChildren || hasGrandkids;

  const effFather = input.father;
  const effDada = input.dada && !input.father;
  const effMother = input.mother;
  // In Hanbali Fiqh, Father does NOT exclude his own mother (Dadi)
  const effDadi = input.dadi && !input.mother && (!input.father || madhhab === 'hanbali');
  const effNani = input.nani && !input.mother;

  if (madhhab === 'hanbali' && input.father && effDadi) {
    notes.push({
      id: 'hanbali_dadi',
      textUr: 'فقہ حنبلی کے مطابق والد اپنی ماں (دادی) کو محجوب نہیں کرتا، اس لیے ماں نہ ہونے پر دادی کو 1/6 ملا ہے۔',
      textBn: 'হাম্বলি মাযহাব অনুযায়ী পিতা দাদীকে মাহজুব করেন না, তাই মাতা না থাকায় দাদী ১/৬ পেয়েছেন।',
    });
  }

  const jumhurDadaSibsMode =
    madhhab !== 'hanafi' &&
    effDada &&
    !hasMaleDescendantAsaba &&
    input.fBrothers + input.fSisters + input.pBrothers + input.pSisters > 0;

  // Maternal siblings are always excluded by Father, Dada, or any descendant.
  // Full/Paternal siblings are excluded by Dada ONLY in Hanafi Fiqh.
  const siblingsExcluded =
    input.father || hasMaleDescendantAsaba || (madhhab === 'hanafi' && effDada);
  const effFBrothers = siblingsExcluded ? 0 : input.fBrothers;
  const effFSisters = siblingsExcluded ? 0 : input.fSisters;
  let effPBrothers = siblingsExcluded ? 0 : input.pBrothers;
  let effPSisters = siblingsExcluded ? 0 : input.pSisters;
  const effMSiblings = siblingsExcluded || effDada ? 0 : input.mSiblings;

  // Daughter line when sons === 0 & sSons === 0 (or 1 daughter + sDaughters)
  const daughterLineEarly =
    (input.daughters > 0 && input.sons === 0) ||
    (input.sDaughters > 0 && input.sSons === 0 && !hasChildren);

  if (!jumhurDadaSibsMode) {
    if (effFBrothers > 0) {
      effPBrothers = 0;
      effPSisters = 0;
    } else if (daughterLineEarly && effFSisters > 0) {
      effPBrothers = 0;
      effPSisters = 0;
    } else if (effFSisters >= 2 && effPBrothers === 0) {
      effPSisters = 0;
    }
  }

  const rawShares: RawShare[] = [];
  let isUmariyyatayn = false;
  let isAkdariyyah = false;
  let isMushtaraka = false;

  // Akdariyyah special case in Shafi'i, Maliki, Hanbali: Husband + Mother + Dada + 1 Full/Paternal Sister
  const isAkdariyyahCond =
    jumhurDadaSibsMode &&
    input.husband &&
    effMother &&
    !hasAnyDescendant &&
    !effDadi &&
    !effNani &&
    input.fBrothers === 0 &&
    input.pBrothers === 0 &&
    ((input.fSisters === 1 && input.pSisters === 0) ||
      (input.fSisters === 0 && input.pSisters === 1));

  if (isAkdariyyahCond) {
    isAkdariyyah = true;
    rawShares.push(
      {
        key: 'husband',
        baseHeirId: 'husband',
        roleUr: 'اکدریہ (شوہر 9/27)',
        roleBn: 'আকদারিয়্যাহ (স্বামী ৯/২৭)',
        headCount: 1,
        frac: frac(9, 27),
      },
      {
        key: 'mother',
        baseHeirId: 'mother',
        roleUr: 'اکدریہ (والدہ 6/27)',
        roleBn: 'আকদারিয়্যাহ (মাতা ৬/২৭)',
        headCount: 1,
        frac: frac(6, 27),
      },
      {
        key: 'dada_fixed',
        baseHeirId: 'dada',
        roleUr: 'اکدریہ (دادا مع بہن 2:1 یعنی 8/27)',
        roleBn: 'আকদারিয়্যাহ (দাদা ৮/২৭)',
        headCount: 1,
        frac: frac(8, 27),
      },
      {
        key: input.fSisters === 1 ? 'fsisters_fixed' : 'psisters_fixed',
        baseHeirId: input.fSisters === 1 ? 'fSisters' : 'pSisters',
        roleUr: 'اکدریہ (بہن 4/27)',
        roleBn: 'আকদারিয়্যাহ (বোন ৪/২৭)',
        headCount: 1,
        frac: frac(4, 27),
      }
    );
    notes.push({
      id: 'akdariyyah_note',
      textUr:
        'مسئلۂ اکدریہ (شافعی، مالکی، حنبلی): شوہر، والدہ، دادا اور ایک بہن ہونے پر فرضوں میں عوْل کے بعد دادا اور بہن کے حصے کو جمع کر کے 2:1 (8/27 اور 4/27) پر تقسیم کیا جاتا ہے۔ (حنفی مسلک میں دادا بہن کو محجوب کر کے 1/6 لیتا ہے)۔',
      textBn:
        'মাসআলায়ে আকদারিয়্যাহ (শাফেয়ি, মালেকি, হাম্বলি): স্বামী, মাতা, দাদা ও এক বোন থাকলে আউলের পর দাদা ও বোনের অংশ একত্র করে ২:১ (৮/২৭ ও ৪/২৭) অনুপাতে বণ্টিত হয়।',
    });
  }

  // 1. Spouses
  if (!isAkdariyyah) {
    let spouseFrac = ZERO_FRAC;
    if (input.husband) {
      spouseFrac = hasAnyDescendant ? frac(1, 4) : frac(1, 2);
      rawShares.push({
        key: 'husband',
        baseHeirId: 'husband',
        roleUr: hasAnyDescendant ? 'مقررہ حصہ (اولاد کی موجودگی میں 1/4)' : 'مقررہ حصہ (اولاد کے بغیر 1/2)',
        roleBn: hasAnyDescendant ? 'নির্ধারিত অংশ (সন্তান থাকলে ১/৪)' : 'নির্ধারিত অংশ (সন্তান না থাকলে ১/২)',
        headCount: 1,
        frac: spouseFrac,
      });
    } else if (input.wives > 0) {
      spouseFrac = hasAnyDescendant ? frac(1, 8) : frac(1, 4);
      rawShares.push({
        key: 'wives',
        baseHeirId: 'wives',
        roleUr: hasAnyDescendant ? 'مقررہ حصہ (اولاد کی موجودگی میں 1/8)' : 'مقررہ حصہ (اولاد کے بغیر 1/4)',
        roleBn: hasAnyDescendant ? 'নির্ধারিত অংশ (সন্তান থাকলে ১/৮)' : 'নির্ধারিত অংশ (সন্তান না থাকলে ১/৪)',
        headCount: input.wives,
        frac: spouseFrac,
      });
    }

    // 2. Mother (incl. Umariyyatayn)
    if (effMother) {
      const siblingsCountForHajb =
        input.fBrothers + input.fSisters + input.pBrothers + input.pSisters + input.mSiblings;
      let motherFrac: Frac;
      let roleUr = '';
      let roleBn = '';
      if (hasAnyDescendant || siblingsCountForHajb >= 2) {
        motherFrac = frac(1, 6);
        roleUr = 'مقررہ حصہ (1/6)';
        roleBn = 'নির্ধারিত অংশ (১/৬)';
      } else if (effFather && cmpFrac(spouseFrac, ZERO_FRAC) > 0) {
        motherFrac = divFrac(subFrac(ONE_FRAC, spouseFrac), frac(3, 1));
        isUmariyyatayn = true;
        roleUr = 'مسئلۂ عمریتان / غراوین (باقی کا 1/3)';
        roleBn = 'উমারিয়্যাতাইন / গারাওয়াইন (অবশিষ্টের ১/৩)';
      } else {
        motherFrac = frac(1, 3);
        roleUr = 'مقررہ حصہ (1/3)';
        roleBn = 'নির্ধারিত অংশ (১/৩)';
      }
      rawShares.push({
        key: 'mother',
        baseHeirId: 'mother',
        roleUr,
        roleBn,
        headCount: 1,
        frac: motherFrac,
      });
    }

    // 3. Father / Dada fixed share when any descendant exists (skip if jumhurDadaSibsMode handles Dada)
    if (effFather && hasAnyDescendant) {
      rawShares.push({
        key: 'father_fixed',
        baseHeirId: 'father',
        roleUr: 'مقررہ فرض (1/6)',
        roleBn: 'নির্ধারিত ফরয (১/৬)',
        headCount: 1,
        frac: frac(1, 6),
      });
    }
    if (effDada && !jumhurDadaSibsMode && hasAnyDescendant) {
      rawShares.push({
        key: 'dada_fixed',
        baseHeirId: 'dada',
        roleUr: 'مقررہ فرض (1/6)',
        roleBn: 'নির্ধারিত ফরয (১/৬)',
        headCount: 1,
        frac: frac(1, 6),
      });
    }

    // 4. Grandmothers
    if (effDadi && effNani) {
      rawShares.push({
        key: 'dadi',
        baseHeirId: 'dadi',
        roleUr: 'مقررہ حصہ (1/6 میں مشترک یعنی 1/12)',
        roleBn: 'নির্ধারিত অংশ (১/৬-এর অর্ধেক ১/১২)',
        headCount: 1,
        frac: frac(1, 12),
      });
      rawShares.push({
        key: 'nani',
        baseHeirId: 'nani',
        roleUr: 'مقررہ حصہ (1/6 میں مشترک یعنی 1/12)',
        roleBn: 'নির্ধারিত অংশ (১/৬-এর অর্ধেক ১/১২)',
        headCount: 1,
        frac: frac(1, 12),
      });
    } else if (effDadi) {
      rawShares.push({
        key: 'dadi',
        baseHeirId: 'dadi',
        roleUr: 'مقررہ حصہ (1/6)',
        roleBn: 'নির্ধারিত অংশ (১/৬)',
        headCount: 1,
        frac: frac(1, 6),
      });
    } else if (effNani) {
      rawShares.push({
        key: 'nani',
        baseHeirId: 'nani',
        roleUr: 'مقررہ حصہ (1/6)',
        roleBn: 'নির্ধারিত অংশ (১/৬)',
        headCount: 1,
        frac: frac(1, 6),
      });
    }

    // 5. Daughters & Son's Daughters fixed
    if (input.daughters > 0 && input.sons === 0) {
      rawShares.push({
        key: 'daughters_fixed',
        baseHeirId: 'daughters',
        roleUr: input.daughters === 1 ? 'مقررہ حصہ (1/2)' : 'مقررہ حصہ (2/3)',
        roleBn: input.daughters === 1 ? 'নির্ধারিত অংশ (১/২)' : 'নির্ধারিত অংশ (২/৩)',
        headCount: input.daughters,
        frac: input.daughters === 1 ? frac(1, 2) : frac(2, 3),
      });
    }

    if (!hasChildren && input.sDaughters > 0 && input.sSons === 0) {
      rawShares.push({
        key: 'sdaughters_fixed',
        baseHeirId: 'sDaughters',
        roleUr: input.sDaughters === 1 ? 'مقررہ حصہ (1/2)' : 'مقررہ حصہ (2/3)',
        roleBn: input.sDaughters === 1 ? 'নির্ধারিত অংশ (১/২)' : 'নির্ধারিত অংশ (২/৩)',
        headCount: input.sDaughters,
        frac: input.sDaughters === 1 ? frac(1, 2) : frac(2, 3),
      });
    } else if (input.sons === 0 && input.daughters === 1 && input.sDaughters > 0 && input.sSons === 0) {
      rawShares.push({
        key: 'sdaughters_takmila',
        baseHeirId: 'sDaughters',
        roleUr: 'تکملۃ الثلثین (1/6)',
        roleBn: 'তাকমিলাতুস সুলুসাইন (১/৬)',
        headCount: input.sDaughters,
        frac: frac(1, 6),
      });
    }

    // 6-8: Siblings fixed (skipped if jumhurDadaSibsMode handles Dada + Siblings!)
    if (!jumhurDadaSibsMode) {
      // 6. Full sisters fixed
      if (!daughterLineEarly && effFBrothers === 0 && effFSisters > 0) {
        rawShares.push({
          key: 'fsisters_fixed',
          baseHeirId: 'fSisters',
          roleUr: effFSisters === 1 ? 'مقررہ حصہ (1/2)' : 'مقررہ حصہ (2/3)',
          roleBn: effFSisters === 1 ? 'নির্ধারিত অংশ (১/২)' : 'নির্ধারিত অংশ (২/৩)',
          headCount: effFSisters,
          frac: effFSisters === 1 ? frac(1, 2) : frac(2, 3),
        });
      }

      // 7. Maternal siblings fixed
      if (effMSiblings > 0 && !hasAnyDescendant && !effFather && !effDada) {
        rawShares.push({
          key: 'msiblings_fixed',
          baseHeirId: 'mSiblings',
          roleUr: effMSiblings === 1 ? 'مقررہ حصہ (1/6)' : 'مقررہ حصہ (1/3 برابر)',
          roleBn: effMSiblings === 1 ? 'নির্ধারিত অংশ (১/৬)' : 'নির্ধারিত অংশ (১/৩ সমানভাবে)',
          headCount: effMSiblings,
          frac: effMSiblings === 1 ? frac(1, 6) : frac(1, 3),
        });
      }

      // 8. Paternal sisters fixed / takmila
      if (!daughterLineEarly && effFSisters === 0 && effPSisters > 0 && effPBrothers === 0) {
        rawShares.push({
          key: 'psisters_fixed',
          baseHeirId: 'pSisters',
          roleUr: effPSisters === 1 ? 'مقررہ حصہ (1/2)' : 'مقررہ حصہ (2/3)',
          roleBn: effPSisters === 1 ? 'নির্ধারিত অংশ (১/২)' : 'নির্ধারিত অংশ (২/৩)',
          headCount: effPSisters,
          frac: effPSisters === 1 ? frac(1, 2) : frac(2, 3),
        });
      } else if (
        !daughterLineEarly &&
        effFSisters === 1 &&
        effFBrothers === 0 &&
        effPBrothers === 0 &&
        effPSisters > 0
      ) {
        rawShares.push({
          key: 'psisters_takmila',
          baseHeirId: 'pSisters',
          roleUr: 'تکملۃ الثلثین (1/6)',
          roleBn: 'তাকমিলাতুস সুলুসাইন (১/৬)',
          headCount: effPSisters,
          frac: frac(1, 6),
        });
      }
    }
  }

  // Remaining after all fixed shares
  const totalFixed = rawShares.reduce((acc, s) => addFrac(acc, s.frac), ZERO_FRAC);
  const rawRemaining = subFrac(ONE_FRAC, totalFixed);
  const remaining = cmpFrac(rawRemaining, ZERO_FRAC) > 0 ? rawRemaining : ZERO_FRAC;

  // 9. Asaba (Residuary)
  let asabaClaimed = isAkdariyyah;

  if (isAkdariyyah) {
    asabaClaimed = true;
  } else if (jumhurDadaSibsMode) {
    // Zayd ibn Thabit's Jumhur Dada + Full/Paternal Siblings rule (including Mu'addah)
    const R = remaining;
    const minSixth = frac(1, 6);
    let dadaShare: Frac;
    let sibRem: Frac;
    let dadaMethodUr = '';
    let dadaMethodBn = '';

    if (cmpFrac(R, minSixth) <= 0) {
      dadaShare = minSixth;
      sibRem = ZERO_FRAC;
      dadaMethodUr = 'دادا (کم از کم 1/6 فرض)';
      dadaMethodBn = 'দাদা (ন্যূনতম ১/৬ ফরয)';
    } else {
      const thirdRem = divFrac(R, frac(3, 1));
      const muqWeight = BigInt(
        2 + effFBrothers * 2 + effFSisters + effPBrothers * 2 + effPSisters
      );
      const muqShare = mulFrac(R, frac(2n, muqWeight));

      dadaShare = minSixth;
      dadaMethodUr = 'دادا (1/6 کل مال — سب سے بہتر حصہ)';
      dadaMethodBn = 'দাদা (মোট সম্পদের ১/৬ — সর্বোত্তম অংশ)';

      if (cmpFrac(thirdRem, dadaShare) > 0) {
        dadaShare = thirdRem;
        dadaMethodUr =
          cmpFrac(R, ONE_FRAC) === 0
            ? 'دادا (کل مال کا 1/3 — سب سے بہتر حصہ)'
            : 'دادا (باقی مال کا 1/3 — سب سے بہتر حصہ)';
        dadaMethodBn =
          cmpFrac(R, ONE_FRAC) === 0
            ? 'দাদা (মোট সম্পদের ১/৩ — সর্বোত্তম অংশ)'
            : 'দাদা (অবশিষ্টের ১/৩ — সর্বোত্তম অংশ)';
      }
      if (cmpFrac(muqShare, dadaShare) > 0) {
        dadaShare = muqShare;
        dadaMethodUr = 'دادا (بھائی بہنوں کے ساتھ مقاسمت — 2:1)';
        dadaMethodBn = 'দাদা (ভাইবোনের সাথে মুকাসামা — ২:১)';
      }
      sibRem = subFrac(R, dadaShare);
    }

    rawShares.push({
      key: 'dada_residue',
      baseHeirId: 'dada',
      roleUr: dadaMethodUr,
      roleBn: dadaMethodBn,
      headCount: 1,
      frac: dadaShare,
    });

    if (cmpFrac(sibRem, ZERO_FRAC) > 0) {
      if (effFBrothers > 0) {
        const parts = BigInt(effFBrothers * 2 + effFSisters);
        rawShares.push({
          key: 'fbrothers',
          baseHeirId: 'fBrothers',
          roleUr: 'بھائی مع دادا (عصبہ 2:1)',
          roleBn: 'সহোদর ভাই (দাদার সাথে আসাবা ২:১)',
          headCount: effFBrothers,
          frac: mulFrac(sibRem, frac(BigInt(effFBrothers * 2), parts)),
        });
        if (effFSisters > 0) {
          rawShares.push({
            key: 'fsisters_asaba',
            baseHeirId: 'fSisters',
            roleUr: 'بہن مع دادا (عصبہ 2:1)',
            roleBn: 'সহোদর বোন (দাদার সাথে আসাবা ২:১)',
            headCount: effFSisters,
            frac: mulFrac(sibRem, frac(BigInt(effFSisters), parts)),
          });
        }
      } else if (effFSisters > 0) {
        if (daughterLineEarly || (effPBrothers === 0 && effPSisters === 0)) {
          rawShares.push({
            key: daughterLineEarly ? 'fsisters_maal_ghayr' : 'fsisters_asaba',
            baseHeirId: 'fSisters',
            roleUr: daughterLineEarly ? 'عصبہ مع الغیر (بقیہ مع دادا)' : 'بہن مع دادا (باقی)',
            roleBn: daughterLineEarly ? 'আসাবা মাআল গাইর' : 'দাদার সাথে বোন (অবশিষ্ট)',
            headCount: effFSisters,
            frac: sibRem,
          });
        } else {
          // Mu'addah with 1 fSister (max 1/2 whole estate) or 2+ fSisters (absorbs all sibRem up to 2/3)
          const fCap = effFSisters === 1 ? frac(1, 2) : frac(2, 3);
          if (cmpFrac(sibRem, fCap) <= 0) {
            rawShares.push({
              key: 'fsisters_asaba',
              baseHeirId: 'fSisters',
              roleUr: 'سگی بہن (معادّہ — مکمل بقیہ)',
              roleBn: 'সহোদর বোন (মুআদ্দাহ — সম্পূর্ণ অবশিষ্ট)',
              headCount: effFSisters,
              frac: sibRem,
            });
          } else {
            rawShares.push({
              key: 'fsisters_fixed',
              baseHeirId: 'fSisters',
              roleUr: 'سگی بہن (معادّہ — 1/2 فرض)',
              roleBn: 'সহোদর বোন (মুআদ্দাহ — ১/২)',
              headCount: effFSisters,
              frac: fCap,
            });
            const patRem = subFrac(sibRem, fCap);
            const patParts = BigInt(effPBrothers * 2 + effPSisters);
            if (effPBrothers > 0) {
              rawShares.push({
                key: 'pbrothers',
                baseHeirId: 'pBrothers',
                roleUr: 'علاتی بھائی (معادّہ کا بقیہ)',
                roleBn: 'বৈমাত্রেয় ভাই (মুআদ্দাহ অবশিষ্ট)',
                headCount: effPBrothers,
                frac: mulFrac(patRem, frac(BigInt(effPBrothers * 2), patParts)),
              });
            }
            if (effPSisters > 0) {
              rawShares.push({
                key: effPBrothers > 0 ? 'psisters_asaba' : 'psisters_takmila',
                baseHeirId: 'pSisters',
                roleUr: 'علاتی بہن (معادّہ کا بقیہ)',
                roleBn: 'বৈমাত্রেয় বোন (মুআদ্দাহ অবশিষ্ট)',
                headCount: effPSisters,
                frac: mulFrac(patRem, frac(BigInt(effPSisters), patParts)),
              });
            }
          }
        }
      } else if (effPBrothers > 0 || effPSisters > 0) {
        const parts = BigInt(effPBrothers * 2 + effPSisters);
        if (effPBrothers > 0) {
          rawShares.push({
            key: 'pbrothers',
            baseHeirId: 'pBrothers',
            roleUr: 'علاتی بھائی مع دادا (2:1)',
            roleBn: 'বৈমাত্রেয় ভাই (দাদার সাথে ২:১)',
            headCount: effPBrothers,
            frac: mulFrac(sibRem, frac(BigInt(effPBrothers * 2), parts)),
          });
        }
        if (effPSisters > 0) {
          rawShares.push({
            key: effPBrothers > 0 ? 'psisters_asaba' : 'psisters_fixed',
            baseHeirId: 'pSisters',
            roleUr: 'علاتی بہن مع دادا',
            roleBn: 'বৈমাত্রেয় বোন (দাদার সাথে)',
            headCount: effPSisters,
            frac: mulFrac(sibRem, frac(BigInt(effPSisters), parts)),
          });
        }
      }
    }
    notes.push({
      id: 'jumhur_dada_note',
      textUr: `جمہور (${
        madhhab === 'shafii' ? 'شافعی' : madhhab === 'maliki' ? 'مالکی' : 'حنبلی'
      }) کے نزدیک دادا سگے و علاتی بھائی بہنوں کو محجوب نہیں کرتا، بلکہ حضرت زید بن ثابتؓ کے اصول پر مقاسمت، ثلث یا سدس میں سے بہترین حصہ لے کر باقی بھائی بہنوں کے ساتھ شریک ہوتا ہے (جبکہ فقہ حنفی میں دادا تمام بھائی بہنوں کو محجوب کر دیتا ہے)۔`,
      textBn: `জুমহুর (${
        madhhab === 'shafii' ? 'শাফেয়ি' : madhhab === 'maliki' ? 'মালেকি' : 'হাম্বলি'
      }) মতে দাদা সহোদর/বৈমাত্রেয় ভাইবোনকে মাহজুব করেন না, বরং যায়েদ ইবনে সাবিত (রা.)-এর নীতিতে অংশীদার হন।`,
    });
    asabaClaimed = true;
  } else if (
    (madhhab === 'shafii' || madhhab === 'maliki') &&
    !hasAnyDescendant &&
    !effFather &&
    !effDada &&
    effMSiblings >= 2 &&
    effFBrothers > 0 &&
    cmpFrac(remaining, ZERO_FRAC) === 0
  ) {
    // Al-Mushtaraka (Himariyyah sharing in Shafi'i & Maliki)
    const idx = rawShares.findIndex(s => s.key === 'msiblings_fixed');
    const pooledFrac = frac(1, 3);
    const totalHeads = BigInt(effMSiblings + effFBrothers + effFSisters);
    if (idx !== -1) rawShares.splice(idx, 1);
    rawShares.push({
      key: 'msiblings_fixed',
      baseHeirId: 'mSiblings',
      roleUr: 'مسئلۂ مشترکہ (1/3 میں برابر شریک)',
      roleBn: 'মুশতারাকা (১/৩ অংশে সমান)',
      headCount: effMSiblings,
      frac: mulFrac(pooledFrac, frac(BigInt(effMSiblings), totalHeads)),
    });
    rawShares.push({
      key: 'fbrothers',
      baseHeirId: 'fBrothers',
      roleUr: 'مسئلۂ مشترکہ (اخیافیوں کے ساتھ 1/3 میں برابر)',
      roleBn: 'মুশতারাকা (বৈপিত্রেয়দের সাথে ১/৩-এ সমান)',
      headCount: effFBrothers,
      frac: mulFrac(pooledFrac, frac(BigInt(effFBrothers), totalHeads)),
    });
    if (effFSisters > 0) {
      rawShares.push({
        key: 'fsisters_asaba',
        baseHeirId: 'fSisters',
        roleUr: 'مسئلۂ مشترکہ (1/3 میں برابر شریک)',
        roleBn: 'মুশতারাকা (১/৩ অংশে সমান)',
        headCount: effFSisters,
        frac: mulFrac(pooledFrac, frac(BigInt(effFSisters), totalHeads)),
      });
    }
    isMushtaraka = true;
    asabaClaimed = true;
    notes.push({
      id: 'mushtaraka_note',
      textUr: `مسئلۂ مشترکہ / حماریہ (${
        madhhab === 'shafii' ? 'شافعی' : 'مالکی'
      }): ماں شریک ہونے کی بنا پر سگے بھائی/بہن اخیافی بھائی بہنوں کے ساتھ 1/3 حصے میں فی کس برابر شریک ہوتے ہیں (جبکہ حنفی و حنبلی مسلک میں سگے بھائی کو کچھ نہیں ملتا)۔`,
      textBn: `মুশতারাকা / হিমারিয়্যাহ মাসআলা (${
        madhhab === 'shafii' ? 'শাফেয়ি' : 'মালেকি'
      }): একই মায়ের সন্তান হওয়ায় সহোদর ভাইবোন ১/৩ অংশে বৈপিত্রেয়দের সাথে সমান ভাগ পান।`,
    });
  } else if (input.sons > 0) {
    const parts = BigInt(input.sons * 2 + input.daughters);
    if (cmpFrac(remaining, ZERO_FRAC) > 0) {
      rawShares.push({
        key: 'sons',
        baseHeirId: 'sons',
        roleUr: 'عصبہ (2:1 تناسب)',
        roleBn: 'আসাবা (২:১ অনুপাতে)',
        headCount: input.sons,
        frac: mulFrac(remaining, frac(BigInt(input.sons * 2), parts)),
      });
      if (input.daughters > 0) {
        rawShares.push({
          key: 'daughters_asaba',
          baseHeirId: 'daughters',
          roleUr: 'عصبہ بالغیر (2:1 تناسب)',
          roleBn: 'আসাবা বিল-গাইর (২:১ অনুপাতে)',
          headCount: input.daughters,
          frac: mulFrac(remaining, frac(BigInt(input.daughters), parts)),
        });
      }
    }
    asabaClaimed = true;
  } else if (input.sSons > 0) {
    const parts = BigInt(input.sSons * 2 + input.sDaughters);
    if (cmpFrac(remaining, ZERO_FRAC) > 0) {
      rawShares.push({
        key: 'ssons',
        baseHeirId: 'sSons',
        roleUr: 'عصبہ (2:1 تناسب)',
        roleBn: 'আসাবা (২:১ অনুপাতে)',
        headCount: input.sSons,
        frac: mulFrac(remaining, frac(BigInt(input.sSons * 2), parts)),
      });
      if (input.sDaughters > 0) {
        rawShares.push({
          key: 'sdaughters_asaba',
          baseHeirId: 'sDaughters',
          roleUr: 'عصبہ بالغیر (القریب المبارک)',
          roleBn: 'আসাবা বিল-গাইর (কারিবুল মুবারক)',
          headCount: input.sDaughters,
          frac: mulFrac(remaining, frac(BigInt(input.sDaughters), parts)),
        });
      }
    }
    asabaClaimed = true;
  } else if (effFather) {
    if (cmpFrac(remaining, ZERO_FRAC) > 0) {
      rawShares.push({
        key: 'father_residue',
        baseHeirId: 'father',
        roleUr: hasAnyDescendant ? 'بقیہ بطور عصبہ' : 'مکمل/بقیہ بطور عصبہ',
        roleBn: hasAnyDescendant ? 'অবশিষ্ট আসাবা হিসেবে' : 'সম্পূর্ণ/অবশিষ্ট আসাবা হিসেবে',
        headCount: 1,
        frac: remaining,
      });
    }
    asabaClaimed = true;
  } else if (effDada) {
    if (cmpFrac(remaining, ZERO_FRAC) > 0) {
      rawShares.push({
        key: 'dada_residue',
        baseHeirId: 'dada',
        roleUr: hasAnyDescendant ? 'بقیہ بطور عصبہ' : 'مکمل/بقیہ بطور عصبہ',
        roleBn: hasAnyDescendant ? 'অবশিষ্ট আসাবা হিসেবে' : 'সম্পূর্ণ/অবশিষ্ট আসাবা হিসেবে',
        headCount: 1,
        frac: remaining,
      });
    }
    asabaClaimed = true;
  } else if (effFBrothers > 0) {
    const parts = BigInt(effFBrothers * 2 + effFSisters);
    if (cmpFrac(remaining, ZERO_FRAC) > 0) {
      rawShares.push({
        key: 'fbrothers',
        baseHeirId: 'fBrothers',
        roleUr: 'عصبہ (2:1 تناسب)',
        roleBn: 'আসাবা (২:১ অনুপাতে)',
        headCount: effFBrothers,
        frac: mulFrac(remaining, frac(BigInt(effFBrothers * 2), parts)),
      });
      if (effFSisters > 0) {
        rawShares.push({
          key: 'fsisters_asaba',
          baseHeirId: 'fSisters',
          roleUr: 'عصبہ بالغیر (2:1 تناسب)',
          roleBn: 'আসাবা বিল-গাইর (২:১ অনুপাতে)',
          headCount: effFSisters,
          frac: mulFrac(remaining, frac(BigInt(effFSisters), parts)),
        });
      }
    }
    asabaClaimed = true;
  } else if (effPBrothers > 0) {
    const parts = BigInt(effPBrothers * 2 + effPSisters);
    if (cmpFrac(remaining, ZERO_FRAC) > 0) {
      rawShares.push({
        key: 'pbrothers',
        baseHeirId: 'pBrothers',
        roleUr: 'عصبہ (2:1 تناسب)',
        roleBn: 'আসাবা (২:১ অনুপাতে)',
        headCount: effPBrothers,
        frac: mulFrac(remaining, frac(BigInt(effPBrothers * 2), parts)),
      });
      if (effPSisters > 0) {
        rawShares.push({
          key: 'psisters_asaba',
          baseHeirId: 'pSisters',
          roleUr: 'عصبہ بالغیر (2:1 تناسب)',
          roleBn: 'আসাবা বিল-গাইর (২:১ অনুপাতে)',
          headCount: effPSisters,
          frac: mulFrac(remaining, frac(BigInt(effPSisters), parts)),
        });
      }
    }
    asabaClaimed = true;
  } else if (daughterLineEarly && effFSisters > 0 && effFBrothers === 0) {
    if (cmpFrac(remaining, ZERO_FRAC) > 0) {
      rawShares.push({
        key: 'fsisters_maal_ghayr',
        baseHeirId: 'fSisters',
        roleUr: 'عصبہ مع الغیر',
        roleBn: 'আসাবা মাআল গাইর',
        headCount: effFSisters,
        frac: remaining,
      });
    }
    asabaClaimed = true;
  } else if (daughterLineEarly && effFSisters === 0 && effPSisters > 0 && effPBrothers === 0) {
    if (cmpFrac(remaining, ZERO_FRAC) > 0) {
      rawShares.push({
        key: 'psisters_maal_ghayr',
        baseHeirId: 'pSisters',
        roleUr: 'عصبہ مع الغیر',
        roleBn: 'আসাবা মাআল গাইর',
        headCount: effPSisters,
        frac: remaining,
      });
    }
    asabaClaimed = true;
  }

  // 10. Distant Agnates
  let currentTotal = rawShares.reduce((acc, s) => addFrac(acc, s.frac), ZERO_FRAC);
  if (
    !asabaClaimed &&
    cmpFrac(currentTotal, ONE_FRAC) < 0 &&
    !(input.father || input.dada || input.sons > 0 || input.sSons > 0)
  ) {
    const agnKey = AGN_ORDER.find(k => (input[k] as number) > 0);
    if (agnKey) {
      const count = input[agnKey] as number;
      const rem = subFrac(ONE_FRAC, currentTotal);
      rawShares.push({
        key: `agn_${agnKey}` as HeirLineKey,
        baseHeirId: agnKey,
        roleUr: 'عصبہ بعیدہ (بقیہ ترکہ)',
        roleBn: 'দূরবর্তী আসাবা (অবশিষ্ট)',
        headCount: count,
        frac: rem,
      });
      currentTotal = ONE_FRAC;
      asabaClaimed = true;
    }
  }

  // 11. Dhawil-Arham (only if no non-spouse fixed-share heir & no asaba)
  let isDhawilArham = false;
  const nonSpouseNow = rawShares.filter(s => s.baseHeirId !== 'husband' && s.baseHeirId !== 'wives');
  if (nonSpouseNow.length === 0 && !asabaClaimed) {
    const rest = subFrac(ONE_FRAC, currentTotal);
    const out: { id: keyof MirathInput; w: number }[] = [];

    if (input.dSon > 0 || input.dDaughter > 0) {
      if (input.dSon > 0) out.push({ id: 'dSon', w: input.dSon * 2 });
      if (input.dDaughter > 0) out.push({ id: 'dDaughter', w: input.dDaughter });
    } else if (input.nana) {
      out.push({ id: 'nana', w: 1 });
    } else if (input.sisSon > 0 || input.sisDaughter > 0 || input.broDaughter > 0) {
      const activeGroups =
        (input.sisSon > 0 ? 1 : 0) +
        (input.sisDaughter > 0 ? 1 : 0) +
        (input.broDaughter > 0 ? 1 : 0);
      if (input.sisSon > 0) out.push({ id: 'sisSon', w: input.sisSon * 2 });
      if (input.sisDaughter > 0) out.push({ id: 'sisDaughter', w: input.sisDaughter });
      if (input.broDaughter > 0) out.push({ id: 'broDaughter', w: input.broDaughter });
      if (activeGroups > 1) {
        notes.push({
          id: 'dar_mix',
          textUr:
            'صنفِ سوم (بہن بھائیوں کی اولاد) میں سگے، علاتی اور اخیافی کی نسبت سے فقہائے حنفیہ (امام ابویوسفؒ و امام محمدؒ) کے اصولوں میں تفصیلی فرق ہوتا ہے؛ حتمی تقسیم سے قبل مستند مفتی سے تصدیق کرا لیں۔',
          textBn:
            'তৃতীয় শ্রেণিতে (ভাইবোনের সন্তান) সহোদর, বৈমাত্রেয় ও বৈপিত্রেয় ভেদে হানাফি ফিকহে বিস্তারিত নিয়ম রয়েছে; চূড়ান্ত বণ্টনের আগে নির্ভরযোগ্য মুফতির পরামর্শ নিন।',
        });
      }
    } else if (input.phupi > 0 || input.mamu > 0 || input.khala > 0) {
      const hasPat = input.phupi > 0;
      const hasMat = input.mamu > 0 || input.khala > 0;
      const patFrac = hasPat && hasMat ? frac(2, 3) : hasPat ? ONE_FRAC : ZERO_FRAC;
      const matFrac = hasPat && hasMat ? frac(1, 3) : hasMat ? ONE_FRAC : ZERO_FRAC;
      if (hasPat) {
        rawShares.push({
          key: 'dar_phupi',
          baseHeirId: 'phupi',
          roleUr: 'ذوی الارحام (پدری جانب 2/3)',
          roleBn: 'যাওয়িল আরহাম (পিতৃপক্ষ ২/৩)',
          headCount: input.phupi,
          frac: mulFrac(rest, patFrac),
        });
      }
      if (hasMat) {
        const matTotalW = BigInt(input.mamu * 2 + input.khala);
        if (input.mamu > 0) {
          rawShares.push({
            key: 'dar_mamu',
            baseHeirId: 'mamu',
            roleUr: 'ذوی الارحام (مادری جانب)',
            roleBn: 'যাওয়িল আরহাম (মাতৃপক্ষ)',
            headCount: input.mamu,
            frac: mulFrac(mulFrac(rest, matFrac), frac(BigInt(input.mamu * 2), matTotalW)),
          });
        }
        if (input.khala > 0) {
          rawShares.push({
            key: 'dar_khala',
            baseHeirId: 'khala',
            roleUr: 'ذوی الارحام (مادری جانب)',
            roleBn: 'যাওয়িল আরহাম (মাতৃপক্ষ)',
            headCount: input.khala,
            frac: mulFrac(mulFrac(rest, matFrac), frac(BigInt(input.khala), matTotalW)),
          });
        }
      }
      isDhawilArham = true;
    }

    if (out.length > 0) {
      const totalW = BigInt(out.reduce((s, x) => s + x.w, 0));
      for (const item of out) {
        rawShares.push({
          key: `dar_${item.id}` as HeirLineKey,
          baseHeirId: item.id,
          roleUr: 'ذوی الارحام (أهل القرابة)',
          roleBn: 'যাওয়িল আরহাম (আহলুল কারাবাহ)',
          headCount: typeof input[item.id] === 'number' ? (input[item.id] as number) : 1,
          frac: mulFrac(rest, frac(BigInt(item.w), totalW)),
        });
      }
      isDhawilArham = true;
    }

    if (isDhawilArham) {
      notes.push({
        id: 'dar_note',
        textUr:
          'ذوی الارحام کی تقسیم حنفی مسلک کے مفتیٰ بہ اصول "أهل القرابة" کے مطابق کی گئی ہے؛ زوجین کو صرف ان کا مقررہ فرض ملتا ہے اور باقی ذوی الارحام میں تقسیم ہوتا ہے۔',
        textBn:
          'যাওয়িল আরহামের বণ্টন হানাফি মাযহাবের মুফতা বিহি নীতি "আহলুল কারাবাহ" অনুযায়ী করা হয়েছে; স্বামী/স্ত্রী কেবল নির্ধারিত ফরয পান এবং অবশিষ্ট যাওয়িল আরহামে বণ্টিত হয়।',
      });
    }
  }

  // 12. 'Awl or Radd (exact rational math!)
  currentTotal = rawShares.reduce((acc, s) => addFrac(acc, s.frac), ZERO_FRAC);
  let caseType: MirathResult['caseType'] = isAkdariyyah
    ? 'akdariyyah'
    : isMushtaraka
    ? 'mushtaraka'
    : isUmariyyatayn
    ? 'umariyyatayn'
    : isDhawilArham
    ? 'dhawil_arham'
    : 'normal';

  if (cmpFrac(currentTotal, ONE_FRAC) > 0) {
    // 'Awl: scale down all shares proportionally by 1 / currentTotal
    caseType = 'awl';
    for (const s of rawShares) {
      s.frac = divFrac(s.frac, currentTotal);
    }
    notes.push({
      id: 'awl_note',
      textUr:
        'اس مسئلے میں عوْل واقع ہوا ہے یعنی مقررہ حصوں کا مجموعہ 100% سے بڑھ گیا، اس لیے شرعی ضابطے کے مطابق تمام حصوں میں متناسب کمی کر دی گئی ہے۔',
      textBn:
        'এই মাসআলায় আউল হয়েছে অর্থাৎ নির্ধারিত অংশগুলোর যোগফল ১০০% ছাড়িয়ে গেছে; তাই শরয়ি নিয়ম অনুযায়ী সব অংশে আনুপাতিক হ্রাস করা হয়েছে।',
    });
  } else if (cmpFrac(currentTotal, ONE_FRAC) < 0) {
    const leftover = subFrac(ONE_FRAC, currentTotal);
    const nonSpouse = rawShares.filter(s => s.baseHeirId !== 'husband' && s.baseHeirId !== 'wives');
    const nonSpouseSum = nonSpouse.reduce((acc, s) => addFrac(acc, s.frac), ZERO_FRAC);

    if (cmpFrac(nonSpouseSum, ZERO_FRAC) > 0) {
      // Radd to non-spouse heirs proportionally
      caseType = 'radd';
      for (const s of rawShares) {
        if (s.baseHeirId !== 'husband' && s.baseHeirId !== 'wives') {
          const boost = mulFrac(leftover, divFrac(s.frac, nonSpouseSum));
          s.frac = addFrac(s.frac, boost);
        }
      }
      notes.push({
        id: 'radd_note',
        textUr:
          madhhab === 'shafii' || madhhab === 'maliki'
            ? `اس مسئلے میں رّد واقع ہوا ہے۔ ${
                madhhab === 'shafii' ? 'شافعی' : 'مالکی'
              } متأخرین کے مفتیٰ بہ فتویٰ (موجودہ دور میں منتظم شرعی بیت المال نہ ہونے کی بنا پر) بچا ہوا مال زوجین کے علاوہ باقی ذوی الفروض میں ان کے حصوں کے تناسب سے لوٹا دیا گیا ہے (قدیم قول میں بیت المال کو جاتا تھا)۔`
            : 'اس مسئلے میں رّد واقع ہوا ہے یعنی تمام حصوں کے بعد کچھ مال بچ گیا اور کوئی عصبہ موجود نہیں، لہٰذا بچا ہوا مال زوجین کے علاوہ باقی ذوی الفروض میں ان کے حصوں کے تناسب سے لوٹا دیا گیا ہے۔',
        textBn:
          madhhab === 'shafii' || madhhab === 'maliki'
            ? `এই মাসআলায় রদ্দ হয়েছে। পরবর্তী ${
                madhhab === 'shafii' ? 'শাফেয়ি' : 'মালেকি'
              } ফকিহদের ফতোয়া অনুযায়ী (বর্তমানে সুশৃঙ্খল বায়তুল মাল না থাকায়) অবশিষ্ট সম্পদ স্বামী/স্ত্রী ছাড়া অন্য ফরযপ্রাপ্তদের মাঝে আনুপাতিক হারে ফেরত দেওয়া হয়েছে।`
            : 'এই মাসআলায় রদ্দ হয়েছে অর্থাৎ অংশ বণ্টনের পর কিছু সম্পত্তি অবশিষ্ট আছে এবং কোনো আসাবা নেই; তাই স্বামী/স্ত্রী ব্যতীত অন্যান্য ফরযপ্রাপ্ত ওয়ারিশদের মাঝে আনুপাতিক হারে তা ফিরিয়ে দেওয়া হয়েছে।',
      });
    } else if (rawShares.length > 0) {
      caseType = 'spouse_only_leftover';
      notes.push({
        id: 'spouse_leftover',
        textUr:
          'صرف زوج یا زوجہ منتخب ہیں اور کوئی اور وارث منتخب نہیں۔ بقیہ مال ذوی الارحام یا بیت المال کا حق ہے؛ بعض متأخرین فقہاء نے بقیہ نہ ہونے کی صورت میں زوجین پر ردّ کی گنجائش دی ہے، اس لیے مقامی مستند مفتی سے فتویٰ لیں۔',
        textBn:
          'কেবল স্বামী বা স্ত্রী নির্বাচিত আছেন। অবশিষ্ট অংশ যাওয়িল আরহাম বা বায়তুল মালের প্রাপ্য; কোনো কোনো পরবর্তী ফকিহ অন্য ওয়ারিশ না থাকলে স্বামী/স্ত্রীর ওপর রদ্দের অনুমতি দিয়েছেন—তাই মুফতির পরামর্শ নিন।',
      });
    }
  }

  // Filter out 0-fraction entries (e.g. father residue when 0 remaining after Awl, or Himariyyah)
  const nonZeroShares = rawShares.filter(s => cmpFrac(s.frac, ZERO_FRAC) > 0);

  // Compute Asl al-Mas'alah / Tas'heeh (LCM of all per-person denominators so every Siham is an exact integer!)
  let aslMasalah = 1n;
  for (const s of nonZeroShares) {
    const perPerson = divFrac(s.frac, frac(BigInt(s.headCount), 1n));
    aslMasalah = lcmBig(aslMasalah, perPerson.den);
  }
  if (aslMasalah <= 0n) aslMasalah = 1n;

  const finalShares: ShareEntry[] = nonZeroShares.map(s => {
    const perPersonFrac = divFrac(s.frac, frac(BigInt(s.headCount), 1n));
    const sihamEach = (perPersonFrac.num * aslMasalah) / perPersonFrac.den;
    const sihamGroup = sihamEach * BigInt(s.headCount);
    return {
      key: s.key,
      baseHeirId: s.baseHeirId,
      labelUr: HEIR_LABELS[s.baseHeirId]?.ur || s.baseHeirId,
      labelBn: HEIR_LABELS[s.baseHeirId]?.bn || s.baseHeirId,
      roleUr: s.roleUr,
      roleBn: s.roleBn,
      groupFrac: s.frac,
      perPersonFrac,
      headCount: s.headCount,
      groupPct: fracToNumber(s.frac) * 100,
      perPersonPct: fracToNumber(perPersonFrac) * 100,
      sihamGroup,
      sihamEach,
    };
  });

  // Aggregate by baseHeirId (combines e.g. Father 1/6 fixed + Father residue into one clear summary!)
  const aggMap = new Map<string, AggregatedHeirShare>();
  for (const entry of finalShares) {
    const existing = aggMap.get(entry.baseHeirId);
    if (!existing) {
      aggMap.set(entry.baseHeirId, {
        baseHeirId: entry.baseHeirId,
        labelUr: entry.labelUr,
        labelBn: entry.labelBn,
        headCount: entry.headCount,
        totalGroupFrac: entry.groupFrac,
        perPersonFrac: entry.perPersonFrac,
        totalGroupPct: entry.groupPct,
        perPersonPct: entry.perPersonPct,
        sihamGroup: entry.sihamGroup,
        sihamEach: entry.sihamEach,
        rolesUr: [entry.roleUr],
        rolesBn: [entry.roleBn],
      });
    } else {
      const combinedGroup = addFrac(existing.totalGroupFrac, entry.groupFrac);
      const combinedPerPerson = divFrac(combinedGroup, frac(BigInt(existing.headCount), 1n));
      existing.totalGroupFrac = combinedGroup;
      existing.perPersonFrac = combinedPerPerson;
      existing.totalGroupPct = fracToNumber(combinedGroup) * 100;
      existing.perPersonPct = fracToNumber(combinedPerPerson) * 100;
      existing.sihamGroup += entry.sihamGroup;
      existing.sihamEach += entry.sihamEach;
      existing.rolesUr.push(entry.roleUr);
      existing.rolesBn.push(entry.roleBn);
    }
  }

  // Determine excluded heirs & exact reasons
  const gotSet = new Set(finalShares.map(s => s.baseHeirId));
  const excluded: ExcludedHeir[] = [];

  const pushExcl = (heirId: string, reasonUr: string, reasonBn: string) => {
    const lbl = HEIR_LABELS[heirId];
    if (!lbl) return;
    excluded.push({ heirId, labelUr: lbl.ur, labelBn: lbl.bn, reasonUr, reasonBn });
  };

  if (input.sSons > 0 && !gotSet.has('sSons')) {
    pushExcl(
      'sSons',
      input.sons > 0 ? 'میت کے بیٹے کی موجودگی کی وجہ سے محروم' : 'عوْل/استغراقِ فروض کی وجہ سے بقیہ نہ بچنے پر محروم',
      input.sons > 0 ? 'মৃতের পুত্র জীবিত থাকায় বঞ্চিত' : 'আউল/অবশিষ্ট না থাকায় বঞ্চিত'
    );
  }
  if (input.sDaughters > 0 && !gotSet.has('sDaughters')) {
    if (input.sons > 0) {
      pushExcl('sDaughters', 'میت کے بیٹے کی موجودگی کی وجہ سے محروم', 'মৃতের পুত্র জীবিত থাকায় বঞ্চিত');
    } else if (input.daughters >= 2 && input.sSons === 0) {
      pushExcl(
        'sDaughters',
        'دو یا زائد بیٹیوں کے 2/3 لینے کی وجہ سے (پوتا نہ ہونے پر) محروم',
        'দুই বা ততোধিক কন্যা ২/৩ অংশ নিয়ে নেওয়ায় (পৌত্র না থাকায়) বঞ্চিত'
      );
    } else {
      pushExcl('sDaughters', 'بقیہ مال نہ بچنے کی وجہ سے محروم', 'অবশিষ্ট না থাকায় বঞ্চিত');
    }
  }
  if (input.dada && !gotSet.has('dada')) {
    pushExcl('dada', 'والد کی موجودگی کی وجہ سے محروم', 'পিতা জীবিত থাকায় বঞ্চিত');
  }
  if (input.dadi && !gotSet.has('dadi')) {
    if (input.mother && input.father) {
      pushExcl('dadi', 'والدہ اور والد دونوں کی موجودگی کی وجہ سے محروم', 'মাতা ও পিতা উভয়ের উপস্থিতিতে বঞ্চিত');
    } else if (input.mother) {
      pushExcl('dadi', 'والدہ کی موجودگی کی وجہ سے محروم', 'মাতা জীবিত থাকায় বঞ্চিত');
    } else if (input.father) {
      pushExcl('dadi', 'والد کی موجودگی کی وجہ سے محروم (دادی باپ سے محجوب ہوتی ہیں)', 'পিতা জীবিত থাকায় বঞ্চিত (দাদী পিতার দ্বারা মাহজুব হন)');
    }
  }
  if (input.nani && !gotSet.has('nani')) {
    pushExcl('nani', 'والدہ کی موجودگی کی وجہ سے محروم', 'মাতা জীবিত থাকায় বঞ্চিত');
  }

  const sibReason = (heirId: string): { ur: string; bn: string } => {
    if (heirId === 'mSiblings') {
      if (hasAnyDescendant) return { ur: 'اولاد یا پوتے پوتی کی موجودگی سے محروم', bn: 'সন্তান বা পৌত্র-পৌত্রীর উপস্থিতিতে বঞ্চিত' };
      if (input.father) return { ur: 'والد کی موجودگی کی وجہ سے محروم', bn: 'পিতার উপস্থিতিতে বঞ্চিত' };
      if (input.dada) return { ur: 'دادا کی موجودگی کی وجہ سے محروم', bn: 'দাদার উপস্থিতিতে বঞ্চিত' };
      return { ur: 'اس ترکیب میں حصہ نہیں بنتا', bn: 'এই অবস্থায় অংশ নির্ধারিত হয়নি' };
    }
    if (input.sons > 0 || input.sSons > 0) {
      return { ur: 'بیٹے یا پوتے کی موجودگی سے محروم', bn: 'পুত্র বা পৌত্রের উপস্থিতিতে বঞ্চিত' };
    }
    if (input.father) {
      return { ur: 'والد کی موجودگی کی وجہ سے محروم', bn: 'পিতার উপস্থিতিতে বঞ্চিত' };
    }
    if (input.dada && madhhab === 'hanafi') {
      return {
        ur: 'دادا کی موجودگی سے محروم (امام ابوحنیفہؒ کا مفتیٰ بہ قول)',
        bn: 'দাদার উপস্থিতিতে বঞ্চিত (ইমাম আবু হানিফা রহ.-এর মুফতা বিহি মত)',
      };
    }
    if ((heirId === 'pBrothers' || heirId === 'pSisters') && input.fBrothers > 0) {
      return { ur: 'سگے بھائی کی موجودگی سے محروم', bn: 'সহোদর ভাইয়ের উপস্থিতিতে বঞ্চিত' };
    }
    if ((heirId === 'pBrothers' || heirId === 'pSisters') && daughterLineEarly && input.fSisters > 0) {
      return {
        ur: 'سگی بہن کے "عصبہ مع الغیر" بننے کی وجہ سے محروم',
        bn: 'সহোদর বোন "আসাবা মাআল গাইর" হওয়ায় বঞ্চিত',
      };
    }
    if (
      (heirId === 'pBrothers' || heirId === 'pSisters') &&
      jumhurDadaSibsMode &&
      input.fSisters > 0
    ) {
      return {
        ur: 'معادّہ میں دادا اور سگی بہنوں کے پورا حصہ لے لینے کی وجہ سے علاتی کے لیے بقیہ نہ بچا',
        bn: 'মুআদ্দাহ-তে দাদা ও সহোদর বোন সম্পূর্ণ অবশিষ্ট নেওয়ায় বৈমাত্রেয়দের জন্য কিছু অবশিষ্ট নেই',
      };
    }
    if (heirId === 'pSisters' && input.fSisters >= 2 && input.pBrothers === 0) {
      return {
        ur: 'دو یا زائد سگی بہنوں کے 2/3 لینے کی وجہ سے (علاتی بھائی نہ ہونے پر) محروم',
        bn: 'দুই বা ততোধিক সহোদর বোন ২/৩ অংশ নেওয়ায় (বৈমাত্রেয় ভাই না থাকায়) বঞ্চিত',
      };
    }
    return { ur: 'فروض سے مال پورا ہو جانے (جیسے مسئلۂ حمارية یا سدسِ دادا) کی وجہ سے کوئی بقیہ نہ بچا', bn: 'ফরয বণ্টনে সম্পদ শেষ হওয়ায় অবশিষ্ট নেই' };
  };

  for (const sId of ['fBrothers', 'fSisters', 'pBrothers', 'pSisters', 'mSiblings'] as const) {
    if ((input[sId] as number) > 0 && !gotSet.has(sId)) {
      const r = sibReason(sId);
      pushExcl(sId, r.ur, r.bn);
    }
  }

  for (const farId of [
    ...AGN_ORDER,
    'dSon',
    'dDaughter',
    'nana',
    'sisSon',
    'sisDaughter',
    'broDaughter',
    'khala',
    'mamu',
    'phupi',
  ] as const) {
    const val = input[farId];
    const present = typeof val === 'boolean' ? val : val > 0;
    if (present && !gotSet.has(farId)) {
      const isAgn = (AGN_ORDER as readonly string[]).includes(farId);
      pushExcl(
        farId,
        isAgn
          ? 'قریبی عصبہ (بیٹے/والد/دادا/بھائی وغیرہ) کی موجودگی سے محروم'
          : 'ذوی الفروض یا عصبہ یا قریبی درجے کے ذوی الارحام کی موجودگی سے محروم',
        isAgn
          ? 'নিকটবর্তী আসাবা (পুত্র/পিতা/দাদা/ভাই ইত্যাদি) থাকায় বঞ্চিত'
          : 'ফরযপ্রাপ্ত, আসাবা বা নিকটতর যাওয়িল আরহাম থাকায় বঞ্চিত'
      );
    }
  }

  if (
    madhhab === 'hanafi' &&
    effDada &&
    !hasMaleDescendantAsaba &&
    (input.fBrothers > 0 || input.fSisters > 0 || input.pBrothers > 0 || input.pSisters > 0)
  ) {
    notes.push({
      id: 'dada_ikhwah',
      textUr:
        'دادا کے ساتھ بھائی بہنوں کی محرومی حضرت امام ابوحنیفہؒ کا مفتیٰ بہ قول ہے (ائمہ ثلاثہ شافعی، مالکی، حنبلی اور صاحبینؒ کے نزدیک دادا بھائی بہنوں کے ساتھ شریک ہوتا ہے — اوپر سے مسلک بدل کر فرق دیکھ سکتے ہیں)۔',
      textBn:
        'দাদার উপস্থিতিতে ভাইবোনের বঞ্চনা ইমাম আবু হানিফা (রহ.)-এর মুফতা বিহি মত (অপর ৩ ইমামের মতে দাদা ভাইবোনের সাথে শরিক হন)।',
    });
  }

  const assignedTotal = finalShares.reduce((acc, s) => addFrac(acc, s.groupFrac), ZERO_FRAC);
  const unassignedRaw = subFrac(ONE_FRAC, assignedTotal);
  const unassignedFrac = cmpFrac(unassignedRaw, ZERO_FRAC) > 0 ? unassignedRaw : ZERO_FRAC;

  return {
    madhhab,
    shares: finalShares,
    aggregated: Array.from(aggMap.values()),
    excluded,
    notes,
    caseType,
    aslMasalah,
    unassignedFrac,
    unassignedPct: fracToNumber(unassignedFrac) * 100,
  };
}
