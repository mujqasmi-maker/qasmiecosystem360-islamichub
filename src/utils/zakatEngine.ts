// Verified Four-Madhhab (Hanafi, Shafi'i, Maliki, Hanbali) Zakat & Agricultural Ushr Engine
// Strict non-negative guarantees, Gold & Silver Nisab per Madhhab, Worn Jewelry rules,
// Debt deduction rules per Madhhab, Resale Plots (Mal-e-Tijarat), Surplus Personal Items,
// and Ushr (10% / 5% / 7.5% with 5 Awsuq = 653 kg Jumhur Nisab).

export type MadhhabCode = 'hanafi' | 'shafii' | 'maliki' | 'hanbali';
export type WeightUnit = 'gram' | 'tola' | 'masha' | 'oz';
export type NisabPolicy = 'auto_hanafi' | 'silver' | 'gold';
export type IrrigationType = 'rain' | 'irrigated' | 'mixed';
export type ProduceUnit = 'kg' | 'maund40' | 'maund_trad' | 'quintal' | 'tonne';

// Classical Hanafi (Subcontinent 7.5 / 52.5 tola) vs Jumhur (Shafi'i / Maliki / Hanbali 85g / 595g)
export const NISAB_GOLD_GRAMS_HANAFI = 87.48;
export const NISAB_SILVER_GRAMS_HANAFI = 612.36;
export const NISAB_GOLD_GRAMS_JUMHUR = 85;
export const NISAB_SILVER_GRAMS_JUMHUR = 595;
export const NISAB_USHR_KG = 653; // 5 Awsuq

// Backward-compatible named exports
export const NISAB_GOLD_GRAMS = NISAB_GOLD_GRAMS_HANAFI;
export const NISAB_SILVER_GRAMS = NISAB_SILVER_GRAMS_HANAFI;

export const WEIGHT_UNIT_GRAMS: Record<WeightUnit, number> = {
  gram: 1,
  tola: 11.6638, // 1 Tola / Bhori
  masha: 0.971983,
  oz: 31.1034768,
};

export const PRODUCE_UNIT_KG: Record<ProduceUnit, number> = {
  kg: 1,
  maund40: 40,
  maund_trad: 37.3242,
  quintal: 100,
  tonne: 1000,
};

export interface ZakatInput {
  madhhab?: MadhhabCode;
  isPersonalWornJewelry?: boolean;
  cashAndBank: number;
  businessGoods: number;
  resalePlotsValue: number;
  receivables: number;
  investments: number;
  goldQty: number;
  goldUnit: WeightUnit;
  goldPricePerUnit: number;
  silverQty: number;
  silverUnit: WeightUnit;
  silverPricePerUnit: number;
  immediateDebts: number;
  surplusPersonalValue: number;
  nisabPolicy: NisabPolicy;
}

export interface QurbaniFitrCheck {
  surplusPersonalValue: number;
  combinedNisabWealth: number;
  silverNisabValue: number;
  status: 'not_applicable' | 'due' | 'not_due' | 'need_silver_price' | 'need_gold_price' | 'jumhur_info';
  noteUr: string;
  noteBn: string;
}

export interface ZakatResult {
  madhhab: MadhhabCode;
  goldNisabGrams: number;
  silverNisabGrams: number;
  goldGrams: number;
  silverGrams: number;
  goldValue: number;
  silverValue: number;
  resalePlotsValue: number;
  grossWealth: number;
  deductibleDebts: number;
  netZakatableWealth: number;
  appliedStandard: 'gold' | 'silver';
  nisabThresholdValue: number;
  missingPriceWarning: 'none' | 'need_silver_price' | 'need_gold_price';
  isZakatDue: boolean;
  zakatPayable: number;
  effectiveRatePct: number;
  rulingNoteUr: string;
  rulingNoteBn: string;
  madhhabNotesUr: string[];
  madhhabNotesBn: string[];
  qurbaniFitr: QurbaniFitrCheck;
}

function safeNonNeg(n: unknown): number {
  const v = typeof n === 'number' ? n : Number(n);
  if (!Number.isFinite(v) || v <= 0) return 0;
  return v;
}

function buildQurbaniFitrCheck(
  madhhab: MadhhabCode,
  surplusPersonalValue: number,
  grossWealth: number,
  immediateDebts: number,
  silverNisabGrams: number,
  silverPricePerGram: number,
  goldGrams: number,
  goldPricePerGram: number
): QurbaniFitrCheck {
  const silverNisabValue = silverPricePerGram > 0 ? silverNisabGrams * silverPricePerGram : 0;
  const combined = Math.max(0, grossWealth + surplusPersonalValue - immediateDebts);

  if (surplusPersonalValue <= 0) {
    return {
      surplusPersonalValue: 0,
      combinedNisabWealth: combined,
      silverNisabValue,
      status: 'not_applicable',
      noteUr: '',
      noteBn: '',
    };
  }

  if (madhhab !== 'hanafi') {
    return {
      surplusPersonalValue,
      combinedNisabWealth: combined,
      silverNisabValue,
      status: 'jumhur_info',
      noteUr:
        'جمہور (شافعی، مالکی، حنبلی) کا حکم: استعمال سے زائد کپڑوں/سامان پر زکوٰۃ نہیں اور نہ ہی قربانی یا صدقۂ فطر کے لیے 52.5 تولہ چاندی کا نصاب شرط ہے؛ بلکہ صدقۂ فطر عید کے دن و رات کی خوراک سے زائد استطاعت پر فرض ہے اور قربانی صاحبِ استطاعت کے لیے سنتِ مؤکدہ ہے۔',
      noteBn:
        'জুমহুর (শাফেয়ি, মালেকি, হাম্বলি) বিধান: অতিরিক্ত কাপড় বা সামগ্রীর ওপর যাকাত নেই এবং কুরবানি বা ফিতরার জন্য রূপার নিসাব শর্ত নয়; ঈদের দিন-রাতের খাবারের অতিরিক্ত সামর্থ্য থাকলে সদকায়ে ফিতর ফরয এবং সামর্থ্যবানের ওপর কুরবানি সুন্নাতে মুয়াক্কাদাহ।',
    };
  }

  if (goldGrams > 0 && goldPricePerGram <= 0) {
    return {
      surplusPersonalValue,
      combinedNisabWealth: combined,
      silverNisabValue,
      status: 'need_gold_price',
      noteUr: 'زائد سامان اور سونے کو ملا کر قربانی/فطرانہ کا نصاب جانچنے کے لیے سونے کا ریٹ بھی درج کریں۔',
      noteBn: 'অতিরিক্ত মালামাল ও স্বর্ণ মিলিয়ে কুরবানি/ফিতরার নিসাব যাচাইয়ের জন্য স্বর্ণের দামও লিখুন।',
    };
  }

  if (silverPricePerGram <= 0) {
    return {
      surplusPersonalValue,
      combinedNisabWealth: combined,
      silverNisabValue: 0,
      status: 'need_silver_price',
      noteUr:
        'استعمال سے زائد کپڑوں/غیر تجارتی سامان پر 2.5% زکوٰۃ تو واجب نہیں، لیکن حنفی مسلک کے مطابق قربانی، صدقۂ فطر اور زکوٰۃ لینے کے جواز کو جانچنے کے لیے چاندی کا موجودہ ریٹ درج کریں۔',
      noteBn:
        'প্রয়োজনের অতিরিক্ত কাপড় বা অ-ব্যবসায়িক সামগ্রীর ওপর ২.৫% যাকাত ফরয নয়; তবে হানাফি মতে কুরবানি, সদকায়ে ফিতর ও যাকাত গ্রহণের বিধান জানতে রূপার দাম লিখুন।',
    };
  }

  const isDue = combined >= silverNisabValue;
  return {
    surplusPersonalValue,
    combinedNisabWealth: combined,
    silverNisabValue,
    status: isDue ? 'due' : 'not_due',
    noteUr: isDue
      ? `اہم حنفی مسئلہ: استعمال سے زائد کپڑوں اور غیر تجارتی سامان پر 2.5% زکوٰۃ ہرگز واجب نہیں، البتہ چونکہ آپ کے قابلِ زکوٰۃ مال اور ضرورت سے زائد سامان کی خالص مجموعی مالیت (قرض نکال کر ${Math.round(
          combined
        ).toLocaleString()}) چاندی کے نصاب (${Math.round(
          silverNisabValue
        ).toLocaleString()}) تک پہنچ گئی ہے، اس لیے آپ پر قربانی اور صدقۂ فطر واجب ہے اور آپ کے لیے زکوٰۃ لینا جائز نہیں۔`
      : `قرض منہا کرنے کے بعد آپ کے قابلِ زکوٰۃ مال اور ضرورت سے زائد کپڑوں/سامان کا مجموعہ (${Math.round(
          combined
        ).toLocaleString()}) بھی چاندی کے نصاب (${Math.round(
          silverNisabValue
        ).toLocaleString()}) سے کم ہے؛ اس لیے نہ زکوٰۃ واجب ہے اور نہ قربانی/صدقۂ فطر۔`,
    noteBn: isDue
      ? `গুরুত্বপূর্ণ হানাফি মাসআলা: প্রয়োজনের অতিরিক্ত কাপড় বা অ-ব্যবসায়িক সামগ্রীর ওপর ২.৫% যাকাত ফরয নয়; তবে ঋণ বাদে আপনার যাকাতযোগ্য সম্পদ ও অতিরিক্ত সামগ্রী মিলিয়ে (${Math.round(
          combined
        ).toLocaleString()}) রূপার নিসাব (${Math.round(
          silverNisabValue
        ).toLocaleString()}) পূর্ণ হওয়ায় আপনার ওপর কুরবানি ও সদকায়ে ফিতর ওয়াজিব এবং আপনি যাকাত গ্রহণ করতে পারবেন না।`
      : `ঋণ বাদ দেওয়ার পর আপনার সম্পদ ও অতিরিক্ত সামগ্রী মিলিয়েও (${Math.round(
          combined
        ).toLocaleString()}) রূপার নিসাবের কম হওয়ায় যাকাত, কুরবানি ও সদকায়ে ফিতর ওয়াজিব নয়।`,
  };
}

export function calculateZakat(raw: ZakatInput): ZakatResult {
  const madhhab: MadhhabCode = raw.madhhab || 'hanafi';
  const isPersonalWornJewelry = Boolean(raw.isPersonalWornJewelry);

  const goldNisabGrams = madhhab === 'hanafi' ? NISAB_GOLD_GRAMS_HANAFI : NISAB_GOLD_GRAMS_JUMHUR;
  const silverNisabGrams = madhhab === 'hanafi' ? NISAB_SILVER_GRAMS_HANAFI : NISAB_SILVER_GRAMS_JUMHUR;

  const cashAndBank = safeNonNeg(raw.cashAndBank);
  const businessGoods = safeNonNeg(raw.businessGoods);
  const resalePlotsValue = safeNonNeg(raw.resalePlotsValue);
  const receivables = safeNonNeg(raw.receivables);
  const investments = safeNonNeg(raw.investments);
  const surplusPersonalValue = safeNonNeg(raw.surplusPersonalValue);

  const rawGoldQty = safeNonNeg(raw.goldQty);
  const goldPricePerUnit = safeNonNeg(raw.goldPricePerUnit);
  const rawSilverQty = safeNonNeg(raw.silverQty);
  const silverPricePerUnit = safeNonNeg(raw.silverPricePerUnit);
  const immediateDebts = safeNonNeg(raw.immediateDebts);

  const goldUnitGrams = WEIGHT_UNIT_GRAMS[raw.goldUnit] || 1;
  const silverUnitGrams = WEIGHT_UNIT_GRAMS[raw.silverUnit] || 1;

  const enteredGoldGrams = rawGoldQty * goldUnitGrams;
  const enteredSilverGrams = rawSilverQty * silverUnitGrams;

  const madhhabNotesUr: string[] = [];
  const madhhabNotesBn: string[] = [];

  // Worn jewelry rule across the 4 Madhhabs
  let goldGrams = enteredGoldGrams;
  let silverGrams = enteredSilverGrams;
  if (isPersonalWornJewelry && (enteredGoldGrams > 0 || enteredSilverGrams > 0)) {
    if (madhhab === 'hanafi') {
      madhhabNotesUr.push('فقہ حنفی: عورتوں کے روزمرہ استعمال کے سونے چاندی کے زیورات پر بھی زکوٰۃ فرض ہے۔');
      madhhabNotesBn.push('হানাফি মত: নারীদের ব্যবহার্য স্বর্ণ-রূপার গহনার ওপরও যাকাত ফরয।');
    } else {
      goldGrams = 0;
      silverGrams = 0;
      madhhabNotesUr.push(
        `فقہ ${
          madhhab === 'shafii' ? 'شافعی' : madhhab === 'maliki' ? 'مالکی' : 'حنبلی'
        }: جائز ذاتی استعمال کے مباح زیورات (حلیِ مباح) پر زکوٰۃ واجب نہیں؛ اس لیے زیورات کو زکوٰۃ کے حساب سے مستثنیٰ رکھا گیا ہے۔`
      );
      madhhabNotesBn.push(
        `${
          madhhab === 'shafii' ? 'শাফেয়ি' : madhhab === 'maliki' ? 'মালেকি' : 'হাম্বলি'
        } মত: বৈধ ব্যক্তিগত ব্যবহারের গহনায় যাকাত ফরয নয়; তাই তা হিসাব থেকে বাদ দেওয়া হয়েছে।`
      );
    }
  }

  const goldPricePerGram = goldPricePerUnit / goldUnitGrams;
  const silverPricePerGram = silverPricePerUnit / silverUnitGrams;

  const goldValue = goldGrams * goldPricePerGram;
  const silverValue = silverGrams * silverPricePerGram;

  const grossWealth =
    cashAndBank +
    businessGoods +
    resalePlotsValue +
    receivables +
    investments +
    goldValue +
    silverValue;

  // Debt rule across the 4 Madhhabs
  let deductibleDebts = immediateDebts;
  if (immediateDebts > 0) {
    if (madhhab === 'shafii') {
      deductibleDebts = 0;
      madhhabNotesUr.push(
        'معتمد شافعی (جدید) قول کے مطابق قرض زکوٰۃ سے مانع نہیں، اس لیے یہاں قرض منہا نہیں کیا گیا (البتہ امام شافعیؒ کے قدیم قول اور حنفی/حنبلی مسلک میں قرض منہا ہوتا ہے)۔'
      );
      madhhabNotesBn.push(
        'মুতামাদ শাফেয়ি (জাদিদ) মত অনুযায়ী ঋণ যাকাত থেকে বাদ যায় না (যদিও শাফেয়ি কাদিম ও হানাফি/হাম্বলি মতে ঋণ বাদ যায়)।'
      );
    } else if (madhhab === 'maliki' && surplusPersonalValue > 0) {
      deductibleDebts = Math.max(0, immediateDebts - surplusPersonalValue);
      madhhabNotesUr.push(
        'فقہ مالکی: قرض صرف اتنی حد تک نقدی/سونے چاندی سے منہا ہوتا ہے جب اسے اتارنے کے لیے زائد غیر تجارتی سامان (عروضِ قنیہ) موجود نہ ہو۔'
      );
      madhhabNotesBn.push(
        'মালেকি মত: অতিরিক্ত অ-ব্যবসায়িক সম্পদ না থাকলেই কেবল নগদ/স্বর্ণ থেকে ঋণ বাদ দেওয়া হয়।'
      );
    }
  }

  const netZakatableWealth = Math.max(0, grossWealth - deductibleDebts);

  const qurbaniFitr = buildQurbaniFitrCheck(
    madhhab,
    surplusPersonalValue,
    grossWealth,
    deductibleDebts,
    silverNisabGrams,
    silverPricePerGram,
    goldGrams,
    goldPricePerGram
  );

  const hasFiatOrTrade =
    cashAndBank > 0 || businessGoods > 0 || resalePlotsValue > 0 || receivables > 0 || investments > 0;
  const hasNonGoldZakatableAssets = hasFiatOrTrade || silverGrams > 0;
  const hasNonSilverZakatableAssets = hasFiatOrTrade || goldGrams > 0;

  let appliedStandard: 'gold' | 'silver';
  if (raw.nisabPolicy === 'gold') {
    appliedStandard = 'gold';
  } else if (raw.nisabPolicy === 'silver') {
    appliedStandard = 'silver';
  } else {
    // Auto per-Madhhab Nisab choice
    if (madhhab === 'hanafi' || madhhab === 'hanbali') {
      // Hanafi (precaution) & Hanbali (الأحظ للفقراء) use Silver when mixed/fiat wealth exists, Gold when only Gold
      appliedStandard = hasNonGoldZakatableAssets ? 'silver' : 'gold';
    } else {
      // Shafi'i & Maliki: use Gold (85g) for cash/trade/mixed unless user has ONLY Silver
      appliedStandard = !hasNonSilverZakatableAssets && silverGrams > 0 ? 'silver' : 'gold';
    }
  }

  // Shafi'i special rule: Gold and Silver alone (with NO cash/trade) are NEVER combined (عدمِ ضم)
  if (
    madhhab === 'shafii' &&
    !hasFiatOrTrade &&
    goldGrams > 0 &&
    silverGrams > 0
  ) {
    madhhabNotesUr.push(
      'فقہ شافعی (عدمِ ضم): خالص سونا اور چاندی نصاب مکمل کرنے کے لیے آپس میں نہیں ملائے جاتے؛ دونوں کو الگ الگ 85 گرام اور 595 گرام پر پرکھا گیا ہے۔'
    );
    madhhabNotesBn.push(
      'শাফেয়ি মত: স্বর্ণ ও রূপা নিসাব পূরণের জন্য একসাথে যোগ করা হয় না; উভয়টি পৃথকভাবে ৮৫ গ্রাম ও ৫৯৫ গ্রামে যাচাই করা হয়েছে।'
    );
    const goldMeets = goldGrams >= goldNisabGrams;
    const silverMeets = silverGrams >= silverNisabGrams;
    if (goldMeets && goldPricePerGram <= 0) {
      return {
        madhhab,
        goldNisabGrams,
        silverNisabGrams,
        goldGrams,
        silverGrams,
        goldValue: 0,
        silverValue,
        resalePlotsValue,
        grossWealth,
        deductibleDebts,
        netZakatableWealth,
        appliedStandard: 'gold',
        nisabThresholdValue: 0,
        missingPriceWarning: 'need_gold_price',
        isZakatDue: true,
        zakatPayable: 0,
        effectiveRatePct: 2.5,
        rulingNoteUr: 'شافعی مسلک میں سونا 85 گرام نصاب کو پہنچ چکا ہے؛ رقم معلوم کرنے کے لیے سونے کی قیمت درج کریں۔',
        rulingNoteBn: 'শাফেয়ি মতে স্বর্ণ ৮৫ গ্রাম নিসাব পূর্ণ করেছে; টাকার হিসাব জানতে স্বর্ণের দাম লিখুন।',
        madhhabNotesUr,
        madhhabNotesBn,
        qurbaniFitr,
      };
    }
    if (silverMeets && silverPricePerGram <= 0) {
      return {
        madhhab,
        goldNisabGrams,
        silverNisabGrams,
        goldGrams,
        silverGrams,
        goldValue,
        silverValue: 0,
        resalePlotsValue,
        grossWealth,
        deductibleDebts,
        netZakatableWealth,
        appliedStandard: 'silver',
        nisabThresholdValue: 0,
        missingPriceWarning: 'need_silver_price',
        isZakatDue: true,
        zakatPayable: 0,
        effectiveRatePct: 2.5,
        rulingNoteUr: 'شافعی مسلک میں چاندی 595 گرام نصاب کو پہنچ چکی ہے؛ رقم معلوم کرنے کے لیے چاندی کی قیمت درج کریں۔',
        rulingNoteBn: 'শাফেয়ি মতে রূপা ৫৯৫ গ্রাম নিসাব পূর্ণ করেছে; টাকার হিসাব জানতে রূপার দাম লিখুন।',
        madhhabNotesUr,
        madhhabNotesBn,
        qurbaniFitr,
      };
    }
    const zakatPayable = (goldMeets ? goldValue * 0.025 : 0) + (silverMeets ? silverValue * 0.025 : 0);
    const isDue = goldMeets || silverMeets;
    return {
      madhhab,
      goldNisabGrams,
      silverNisabGrams,
      goldGrams,
      silverGrams,
      goldValue,
      silverValue,
      resalePlotsValue,
      grossWealth,
      deductibleDebts,
      netZakatableWealth,
      appliedStandard: goldMeets ? 'gold' : 'silver',
      nisabThresholdValue: goldMeets
        ? goldNisabGrams * goldPricePerGram
        : silverNisabGrams * silverPricePerGram,
      missingPriceWarning: 'none',
      isZakatDue: isDue,
      zakatPayable,
      effectiveRatePct: 2.5,
      rulingNoteUr: isDue
        ? 'فقہ شافعی میں جو دھات اپنے الگ نصاب (سونا 85g / چاندی 595g) تک پہنچی ہے صرف اس پر 2.5% زکوٰۃ واجب ہے۔'
        : 'فقہ شافعی میں سونا چاندی کو آپس میں نہیں ملایا جاتا اور دونوں الگ الگ نصاب سے کم ہیں، لہٰذا زکوٰۃ واجب نہیں۔',
      rulingNoteBn: isDue
        ? 'শাফেয়ি মতে যে ধাতুটি নিজস্ব নিসাব (স্বর্ণ ৮৫ গ্রাম / রূপা ৫৯৫ গ্রাম) পূর্ণ করেছে কেবল তার ওপর ২.৫% যাকাত ফরয।'
        : 'শাফেয়ি মতে স্বর্ণ-রূপা একসাথে যুক্ত হয় না এবং পৃথকভাবে নিসাবের কম হওয়ায় যাকাত ফরয নয়।',
      madhhabNotesUr,
      madhhabNotesBn,
      qurbaniFitr,
    };
  }

  // Gold-only without price & zero deductible debts
  if (!hasNonGoldZakatableAssets && goldGrams > 0 && goldPricePerGram === 0 && deductibleDebts === 0) {
    const isDueByWeight = goldGrams >= goldNisabGrams;
    return {
      madhhab,
      goldNisabGrams,
      silverNisabGrams,
      goldGrams,
      silverGrams,
      goldValue: 0,
      silverValue: 0,
      resalePlotsValue,
      grossWealth: 0,
      deductibleDebts,
      netZakatableWealth: 0,
      appliedStandard: 'gold',
      nisabThresholdValue: 0,
      missingPriceWarning: isDueByWeight ? 'need_gold_price' : 'none',
      isZakatDue: isDueByWeight,
      zakatPayable: 0,
      effectiveRatePct: 2.5,
      rulingNoteUr: isDueByWeight
        ? `آپ کے پاس صرف سونا ہے جو نصاب (${goldNisabGrams} گرام) سے زیادہ ہے، اس لیے 2.5% زکوٰۃ (${(
            goldGrams * 0.025
          ).toFixed(3)} گرام سونا) واجب ہے۔ رقم معلوم کرنے کے لیے سونے کی قیمت درج کریں۔`
        : `آپ کے پاس صرف سونا ہے اور وہ سونے کے نصاب (${goldNisabGrams} گرام) سے کم ہے، لہٰذا زکوٰۃ واجب نہیں۔`,
      rulingNoteBn: isDueByWeight
        ? `আপনার কাছে কেবল স্বর্ণ আছে যা নিসাব (${goldNisabGrams} গ্রাম) পূর্ণ করেছে; তাই ২.৫% যাকাত (${(
            goldGrams * 0.025
          ).toFixed(3)} গ্রাম স্বর্ণ) ফরয। টাকার হিসাব পেতে স্বর্ণের দাম লিখুন।`
        : `আপনার কাছে কেবল স্বর্ণ আছে এবং তা ${goldNisabGrams} গ্রাম নিসাবের কম হওয়ায় যাকাত ফরয নয়।`,
      madhhabNotesUr,
      madhhabNotesBn,
      qurbaniFitr,
    };
  }

  // Silver-only without price & zero deductible debts
  if (!hasNonSilverZakatableAssets && silverGrams > 0 && silverPricePerGram === 0 && deductibleDebts === 0) {
    const isDueByWeight = silverGrams >= silverNisabGrams;
    return {
      madhhab,
      goldNisabGrams,
      silverNisabGrams,
      goldGrams,
      silverGrams,
      goldValue: 0,
      silverValue: 0,
      resalePlotsValue,
      grossWealth: 0,
      deductibleDebts,
      netZakatableWealth: 0,
      appliedStandard: 'silver',
      nisabThresholdValue: 0,
      missingPriceWarning: isDueByWeight ? 'need_silver_price' : 'none',
      isZakatDue: isDueByWeight,
      zakatPayable: 0,
      effectiveRatePct: 2.5,
      rulingNoteUr: isDueByWeight
        ? `آپ کے پاس صرف چاندی ہے جو نصاب (${silverNisabGrams} گرام) سے زیادہ ہے، اس لیے 2.5% زکوٰۃ (${(
            silverGrams * 0.025
          ).toFixed(3)} گرام چاندی) واجب ہے۔ رقم معلوم کرنے کے لیے چاندی کا ریٹ درج کریں۔`
        : `آپ کے پاس صرف چاندی ہے اور وہ چاندی کے نصاب (${silverNisabGrams} گرام) سے کم ہے، لہٰذا زکوٰۃ واجب نہیں۔`,
      rulingNoteBn: isDueByWeight
        ? `আপনার কাছে কেবল রূপা আছে যা নিসাব (${silverNisabGrams} গ্রাম) পূর্ণ করেছে; তাই ২.৫% যাকাত (${(
            silverGrams * 0.025
          ).toFixed(3)} গ্রাম রূপা) ফরয। টাকার হিসাব পেতে রূপার দাম লিখুন।`
        : `আপনার কাছে কেবল রূপা আছে এবং তা ${silverNisabGrams} গ্রাম নিসাবের কম হওয়ায় যাকাত ফরয নয়।`,
      madhhabNotesUr,
      madhhabNotesBn,
      qurbaniFitr,
    };
  }

  if (goldGrams > 0 && goldPricePerGram <= 0) {
    return {
      madhhab,
      goldNisabGrams,
      silverNisabGrams,
      goldGrams,
      silverGrams,
      goldValue: 0,
      silverValue,
      resalePlotsValue,
      grossWealth,
      deductibleDebts,
      netZakatableWealth,
      appliedStandard,
      nisabThresholdValue: 0,
      missingPriceWarning: 'need_gold_price',
      isZakatDue: false,
      zakatPayable: 0,
      effectiveRatePct: 2.5,
      rulingNoteUr:
        'آپ نے سونے کی مقدار درج کی ہے؛ سونے کی کل مالیت شامل کرنے اور قرض/نصاب کا درست حساب لگانے کے لیے سونے کا موجودہ ریٹ درج کریں۔',
      rulingNoteBn:
        'আপনি স্বর্ণের পরিমাণ লিখেছেন; মোট সম্পদ ও নিসাব সঠিকভাবে হিসাব করার জন্য স্বর্ণের বর্তমান বাজারমূল্য লিখুন।',
      madhhabNotesUr,
      madhhabNotesBn,
      qurbaniFitr,
    };
  }

  if (silverGrams > 0 && silverPricePerGram <= 0) {
    return {
      madhhab,
      goldNisabGrams,
      silverNisabGrams,
      goldGrams,
      silverGrams,
      goldValue,
      silverValue: 0,
      resalePlotsValue,
      grossWealth,
      deductibleDebts,
      netZakatableWealth,
      appliedStandard,
      nisabThresholdValue: 0,
      missingPriceWarning: 'need_silver_price',
      isZakatDue: false,
      zakatPayable: 0,
      effectiveRatePct: 2.5,
      rulingNoteUr:
        'آپ نے چاندی کی مقدار درج کی ہے؛ چاندی کی کل مالیت شامل کرنے اور درست حساب لگانے کے لیے چاندی کا موجودہ ریٹ درج کریں۔',
      rulingNoteBn:
        'আপনি রূপার পরিমাণ লিখেছেন; মোট সম্পদ ও নিসাব সঠিকভাবে হিসাব করার জন্য রূপার বর্তমান বাজারমূল্য লিখুন।',
      madhhabNotesUr,
      madhhabNotesBn,
      qurbaniFitr,
    };
  }

  if (netZakatableWealth <= 0) {
    return {
      madhhab,
      goldNisabGrams,
      silverNisabGrams,
      goldGrams,
      silverGrams,
      goldValue,
      silverValue,
      resalePlotsValue,
      grossWealth,
      deductibleDebts,
      netZakatableWealth: 0,
      appliedStandard,
      nisabThresholdValue:
        appliedStandard === 'silver'
          ? silverNisabGrams * silverPricePerGram
          : goldNisabGrams * goldPricePerGram,
      missingPriceWarning: 'none',
      isZakatDue: false,
      zakatPayable: 0,
      effectiveRatePct: 2.5,
      rulingNoteUr: 'قرض نکالنے کے بعد قابلِ زکوٰۃ خالص مالیت صفر یا منفی ہے، اس لیے زکوٰۃ واجب نہیں۔',
      rulingNoteBn: 'ঋণ বাদ দেওয়ার পর যাকাতযোগ্য নিট সম্পদ শূন্য বা কম হওয়ায় যাকাত ফরয নয়।',
      madhhabNotesUr,
      madhhabNotesBn,
      qurbaniFitr,
    };
  }

  if (appliedStandard === 'silver' && silverPricePerGram <= 0) {
    return {
      madhhab,
      goldNisabGrams,
      silverNisabGrams,
      goldGrams,
      silverGrams,
      goldValue,
      silverValue,
      resalePlotsValue,
      grossWealth,
      deductibleDebts,
      netZakatableWealth,
      appliedStandard: 'silver',
      nisabThresholdValue: 0,
      missingPriceWarning: 'need_silver_price',
      isZakatDue: false,
      zakatPayable: 0,
      effectiveRatePct: 2.5,
      rulingNoteUr: `اس صورت میں چاندی کے نصاب (${silverNisabGrams} گرام) پر حساب ہوگا۔ درست فیصلہ کے لیے آج کے چاندی کا ریٹ درج کریں یا اوپر سے سونے کا معیار منتخب کریں۔`,
      rulingNoteBn: `এই ক্ষেত্রে রূপার নিসাব (${silverNisabGrams} গ্রাম) অনুযায়ী হিসাব হবে। সঠিক সিদ্ধান্তের জন্য রূপার দাম লিখুন অথবা স্বর্ণের নিসাব নির্বাচন করুন।`,
      madhhabNotesUr,
      madhhabNotesBn,
      qurbaniFitr,
    };
  }

  if (appliedStandard === 'gold' && goldPricePerGram <= 0) {
    return {
      madhhab,
      goldNisabGrams,
      silverNisabGrams,
      goldGrams,
      silverGrams,
      goldValue,
      silverValue,
      resalePlotsValue,
      grossWealth,
      deductibleDebts,
      netZakatableWealth,
      appliedStandard: 'gold',
      nisabThresholdValue: 0,
      missingPriceWarning: 'need_gold_price',
      isZakatDue: false,
      zakatPayable: 0,
      effectiveRatePct: 2.5,
      rulingNoteUr: `سونے کے معیار (${goldNisabGrams} گرام) پر نصاب جانچنے کے لیے سونے کا موجودہ ریٹ درج کریں۔`,
      rulingNoteBn: `স্বর্ণের নিসাব (${goldNisabGrams} গ্রাম) যাচাইয়ের জন্য স্বর্ণের বর্তমান বাজারমূল্য লিখুন।`,
      madhhabNotesUr,
      madhhabNotesBn,
      qurbaniFitr,
    };
  }

  const nisabThresholdValue =
    appliedStandard === 'silver'
      ? silverNisabGrams * silverPricePerGram
      : goldNisabGrams * goldPricePerGram;

  const isZakatDue = netZakatableWealth >= nisabThresholdValue;
  const zakatPayable = isZakatDue ? Math.max(0, netZakatableWealth * 0.025) : 0;

  const rulingNoteUr = isZakatDue
    ? appliedStandard === 'silver'
      ? `آپ کا خالص قابلِ زکوٰۃ مال چاندی کے نصاب (${silverNisabGrams} گرام) کے برابر یا زیادہ ہے، اس لیے سال گزرنے پر ڈھائی فیصد (2.5%) زکوٰۃ واجب ہے۔`
      : `آپ کا خالص قابلِ زکوٰۃ مال سونے کے نصاب (${goldNisabGrams} گرام) کے برابر یا زیادہ ہے، اس لیے سال گزرنے پر ڈھائی فیصد (2.5%) زکوٰۃ واجب ہے۔`
    : `آپ کا خالص قابلِ زکوٰۃ مال (${Math.round(netZakatableWealth).toLocaleString()}) مقررہ نصاب (${Math.round(
        nisabThresholdValue
      ).toLocaleString()}) سے کم ہے، لہٰذا 2.5% زکوٰۃ واجب نہیں۔`;

  const rulingNoteBn = isZakatDue
    ? appliedStandard === 'silver'
      ? `আপনার নিট যাকাতযোগ্য সম্পদ রূপার নিসাব (${silverNisabGrams} গ্রাম) বা তার বেশি হওয়ায় ১ বছর পূর্ণ হলে ২.৫% যাকাত ফরয।`
      : `আপনার নিট যাকাতযোগ্য সম্পদ স্বর্ণের নিসাব (${goldNisabGrams} গ্রাম) বা তার বেশি হওয়ায় ১ বছর পূর্ণ হলে ২.৫% যাকাত ফরয।`
    : `আপনার নিট যাকাতযোগ্য সম্পদ নির্ধারিত নিসাবের চেয়ে কম হওয়ায় ২.৫% যাকাত ফরয নয়।`;

  return {
    madhhab,
    goldNisabGrams,
    silverNisabGrams,
    goldGrams,
    silverGrams,
    goldValue,
    silverValue,
    resalePlotsValue,
    grossWealth,
    deductibleDebts,
    netZakatableWealth,
    appliedStandard,
    nisabThresholdValue,
    missingPriceWarning: 'none',
    isZakatDue,
    zakatPayable,
    effectiveRatePct: 2.5,
    rulingNoteUr,
    rulingNoteBn,
    madhhabNotesUr,
    madhhabNotesBn,
    qurbaniFitr,
  };
}

// ---------- Agricultural Ushr Calculator ----------

export interface UshrInput {
  madhhab?: MadhhabCode;
  produceQty: number;
  produceUnit: ProduceUnit;
  marketValue: number;
  irrigation: IrrigationType;
}

export interface UshrResult {
  madhhab: MadhhabCode;
  produceKg: number;
  rate: number;
  ratePct: number;
  isUshrDue: boolean;
  ushrKg: number;
  ushrMarketValue: number;
  aboveSahibaynNisab: boolean;
  noteUr: string;
  noteBn: string;
}

export function calculateUshr(raw: UshrInput): UshrResult {
  const madhhab: MadhhabCode = raw.madhhab || 'hanafi';
  const qty = safeNonNeg(raw.produceQty);
  const marketValue = safeNonNeg(raw.marketValue);
  const unitKg = PRODUCE_UNIT_KG[raw.produceUnit] || 1;
  const produceKg = qty * unitKg;

  const rate =
    raw.irrigation === 'rain' ? 0.1 : raw.irrigation === 'irrigated' ? 0.05 : 0.075;
  const aboveSahibaynNisab = produceKg >= NISAB_USHR_KG;

  const hasAnyProduce = produceKg > 0 || marketValue > 0;
  // In Hanafi (Imam Abu Hanifa), NO minimum nisab; in Shafi'i/Maliki/Hanbali, 653 kg nisab applies (when weight entered)
  const nisabMet =
    madhhab === 'hanafi'
      ? hasAnyProduce
      : produceKg > 0
      ? aboveSahibaynNisab
      : marketValue > 0; // If user entered only money value without weight, calculate tentatively and warn

  const ushrKg = nisabMet ? Math.max(0, produceKg * rate) : 0;
  const ushrMarketValue = nisabMet ? Math.max(0, marketValue * rate) : 0;

  let noteUr = '';
  let noteBn = '';
  if (!hasAnyProduce) {
    noteUr = 'فصل کی مقدار (کلو/من) یا قیمت درج کریں۔';
    noteBn = 'ফসলের পরিমাণ বা বাজারমূল্য লিখুন।';
  } else if (madhhab === 'hanafi') {
    noteUr = `امام ابوحنیفہؒ کے نزدیک زرعی پیداوار خواہ کم ہو یا زیادہ، ہر پیداوار پر عُشر (${rate * 100}%) واجب ہے (اور کاشتکاری کے اخراجات مثلاً بیج، کھاد، مزدوری عُشر سے پہلے منہا نہیں کیے جاتے)۔ صاحبینؒ و جمہور کے نزدیک نصاب تقریباً 653 کلوگرام (5 وسق) ہے۔`;
    noteBn = `ইমাম আবু হানিফা (রহ.)-এর মতে ফসল কম হোক বা বেশি, প্রতিটি ফলনের ওপরই উশর (${
      rate * 100
    }%) ফরয (এবং চাষাবাদের খরচ বাদ দেওয়া হয় না)। সাহিবাইন ও জুমহুরের মতে নিসাব প্রায় ৬৫৩ কেজি।`;
  } else if (produceKg > 0 && !aboveSahibaynNisab) {
    noteUr = `جمہور ائمہ (شافعی، مالکی، حنبلی) کے نزدیک زرعی عُشر کا نصاب 5 وسق (تقریباً ${NISAB_USHR_KG} کلوگرام) ہے؛ آپ کی درج کردہ پیداوار (${produceKg.toFixed(
      1
    )} کلو) اس نصاب سے کم ہے، لہٰذا اس پر عُشر فرض نہیں۔`;
    noteBn = `জুমহুর ইমামদের (শাফেয়ি, মালেকি, হাম্বলি) মতে উশরের নিসাব ৫ ওয়াসাক (প্রায় ${NISAB_USHR_KG} কেজি); আপনার ফসল (${produceKg.toFixed(
      1
    )} কেজি) এর চেয়ে কম হওয়ায় উশর ফরয নয়।`;
  } else {
    noteUr = `جمہور ائمہ (شافعی، مالکی، حنبلی) کے نزدیک پیداوار 5 وسق (653 کلو) یا اس سے زیادہ ہونے پر عُشر (${
      rate * 100
    }%) فرض ہے (نوٹ: شافعی و مالکی میں صرف ذخیرہ ہونے والے غلہ اور خشک پھل پر عُشر ہوتا ہے، تازہ سبزیوں پر نہیں)۔`;
    noteBn = `জুমহুর ইমামদের মতে ফসল ৫ ওয়াসাক (৬৫৩ কেজি) পূর্ণ হওয়ায় ${
      rate * 100
    }% উশর ফরয (শাফেয়ি ও মালেকি মতে কেবল সংরক্ষণযোগ্য শস্য ও শুকনো ফলের ওপর উশর হয়, শাকসবজিতে নয়)।`;
  }

  return {
    madhhab,
    produceKg,
    rate,
    ratePct: rate * 100,
    isUshrDue: nisabMet,
    ushrKg,
    ushrMarketValue,
    aboveSahibaynNisab,
    noteUr,
    noteBn,
  };
}
