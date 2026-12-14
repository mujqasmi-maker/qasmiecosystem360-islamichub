import React, { useMemo, useState } from 'react';
import { AlertTriangle, BookOpen, CheckCircle2, Coins, Info, RotateCcw, Wheat } from 'lucide-react';
import { ZAKAT_GUIDE_TOPICS, ZAKAT_MADHHAB_META } from '../../data/zakatFiqhGuideData';
import {
  calculateUshr,
  calculateZakat,
  IrrigationType,
  MadhhabCode,
  NISAB_GOLD_GRAMS_HANAFI,
  NISAB_GOLD_GRAMS_JUMHUR,
  NISAB_SILVER_GRAMS_HANAFI,
  NISAB_SILVER_GRAMS_JUMHUR,
  NisabPolicy,
  ProduceUnit,
  WeightUnit,
} from '../../utils/zakatEngine';

interface Props {
  lang: 'ur' | 'bn';
}

const parseNonNeg = (val: string): number => {
  const n = parseFloat(val);
  return Number.isFinite(n) && n > 0 ? n : 0;
};

export const ZakatUshrCalculator: React.FC<Props> = ({ lang }) => {
  const [subMode, setSubMode] = useState<'zakat' | 'ushr'>('zakat');
  const [madhhab, setMadhhab] = useState<MadhhabCode>('hanafi');
  const [activeGuideTab, setActiveGuideTab] = useState<string | null>('definitions');

  // Zakat state
  const [isWornJewelry, setIsWornJewelry] = useState(false);
  const [cash, setCash] = useState('');
  const [business, setBusiness] = useState('');
  const [resalePlots, setResalePlots] = useState('');
  const [receivables, setReceivables] = useState('');
  const [investments, setInvestments] = useState('');
  const [goldQty, setGoldQty] = useState('');
  const [goldUnit, setGoldUnit] = useState<WeightUnit>('tola');
  const [goldPrice, setGoldPrice] = useState('');
  const [silverQty, setSilverQty] = useState('');
  const [silverUnit, setSilverUnit] = useState<WeightUnit>('tola');
  const [silverPrice, setSilverPrice] = useState('');
  const [debts, setDebts] = useState('');
  const [surplusPersonal, setSurplusPersonal] = useState('');
  const [nisabPolicy, setNisabPolicy] = useState<NisabPolicy>('auto_hanafi');

  // Ushr state
  const [produceQty, setProduceQty] = useState('');
  const [produceUnit, setProduceUnit] = useState<ProduceUnit>('maund40');
  const [cropValue, setCropValue] = useState('');
  const [irrigation, setIrrigation] = useState<IrrigationType>('irrigated');

  const zakatResult = useMemo(
    () =>
      calculateZakat({
        madhhab,
        isPersonalWornJewelry: isWornJewelry,
        cashAndBank: parseNonNeg(cash),
        businessGoods: parseNonNeg(business),
        resalePlotsValue: parseNonNeg(resalePlots),
        receivables: parseNonNeg(receivables),
        investments: parseNonNeg(investments),
        goldQty: parseNonNeg(goldQty),
        goldUnit,
        goldPricePerUnit: parseNonNeg(goldPrice),
        silverQty: parseNonNeg(silverQty),
        silverUnit,
        silverPricePerUnit: parseNonNeg(silverPrice),
        immediateDebts: parseNonNeg(debts),
        surplusPersonalValue: parseNonNeg(surplusPersonal),
        nisabPolicy,
      }),
    [
      madhhab,
      isWornJewelry,
      cash,
      business,
      resalePlots,
      receivables,
      investments,
      goldQty,
      goldUnit,
      goldPrice,
      silverQty,
      silverUnit,
      silverPrice,
      debts,
      surplusPersonal,
      nisabPolicy,
    ]
  );

  const ushrResult = useMemo(
    () =>
      calculateUshr({
        madhhab,
        produceQty: parseNonNeg(produceQty),
        produceUnit,
        marketValue: parseNonNeg(cropValue),
        irrigation,
      }),
    [madhhab, produceQty, produceUnit, cropValue, irrigation]
  );

  const resetAll = () => {
    setCash('');
    setBusiness('');
    setResalePlots('');
    setReceivables('');
    setInvestments('');
    setGoldQty('');
    setGoldPrice('');
    setSilverQty('');
    setSilverPrice('');
    setDebts('');
    setSurplusPersonal('');
    setProduceQty('');
    setCropValue('');
  };

  const unitLabel = (u: WeightUnit) => {
    if (lang === 'bn') {
      return u === 'tola' ? 'ভরি/তোলা' : u === 'gram' ? 'গ্রাম' : u === 'masha' ? 'আনা/মাশা' : 'আউন্স';
    }
    return u === 'tola' ? 'تولہ / بھری' : u === 'gram' ? 'گرام' : u === 'masha' ? 'ماشہ' : 'اونس';
  };

  return (
    <div className="space-y-6">
      {/* Sub-mode switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline)] pb-4">
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[var(--surface-alt)] border border-[var(--hairline)]">
          <button
            type="button"
            onClick={() => setSubMode('zakat')}
            className={`px-4 py-2 rounded-md text-xs font-bold transition-colors flex items-center gap-2 whitespace-nowrap ${
              subMode === 'zakat'
                ? 'bg-[var(--accent)] text-[#0A0F1D]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            <Coins className="w-4 h-4" />
            <span>{lang === 'bn' ? 'যাকাত ক্যালকুলেটর (২.৫%)' : 'زکوٰۃ کیلکولیٹر (2.5%)'}</span>
          </button>
          <button
            type="button"
            onClick={() => setSubMode('ushr')}
            className={`px-4 py-2 rounded-md text-xs font-bold transition-colors flex items-center gap-2 whitespace-nowrap ${
              subMode === 'ushr'
                ? 'bg-[var(--accent)] text-[#0A0F1D]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            <Wheat className="w-4 h-4" />
            <span>{lang === 'bn' ? 'কৃষি ফসলের উশর (৫% / ১০%)' : 'کاشتکاری کا عُشر (5% / 10%)'}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Madhhab Selector Dropdown */}
          <div className="flex items-center gap-2">
            <label className="text-xs font-bold text-[var(--accent)] whitespace-nowrap">
              {lang === 'bn' ? 'মাযহাব নির্বাচন:' : 'مسلک کا انتخاب (ائمہ اربعہ):'}
            </label>
            <select
              value={madhhab}
              onChange={e => setMadhhab(e.target.value as MadhhabCode)}
              className="rounded-lg border border-[var(--accent)]/60 bg-[var(--surface)] px-3 py-2 text-xs font-bold text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            >
              {(['hanafi', 'shafii', 'maliki', 'hanbali'] as MadhhabCode[]).map(m => (
                <option key={m} value={m}>
                  {lang === 'bn' ? ZAKAT_MADHHAB_META[m].nameBn : ZAKAT_MADHHAB_META[m].nameUr}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={resetAll}
            className="px-3 py-2 rounded-lg border border-[var(--hairline)] text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--accent)] flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{lang === 'bn' ? 'রিসেট করুন' : 'سب صاف کریں'}</span>
          </button>
        </div>
      </div>

      {/* Active Madhhab Policy Banner */}
      <div className="rounded-xl border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-4 py-3 text-xs text-[var(--ink)] flex flex-wrap items-center justify-between gap-2">
        <div>
          <strong className="text-[var(--accent)]">
            {lang === 'bn' ? ZAKAT_MADHHAB_META[madhhab].nameBn : ZAKAT_MADHHAB_META[madhhab].nameUr}:
          </strong>{' '}
          {subMode === 'zakat'
            ? lang === 'bn'
              ? ZAKAT_MADHHAB_META[madhhab].nisabSummaryBn
              : ZAKAT_MADHHAB_META[madhhab].nisabSummaryUr
            : lang === 'bn'
            ? ZAKAT_MADHHAB_META[madhhab].ushrRuleBn
            : ZAKAT_MADHHAB_META[madhhab].ushrRuleUr}
        </div>
      </div>

      {subMode === 'zakat' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Inputs */}
          <div className="lg:col-span-7 space-y-5 rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-5">
            <div>
              <h3 className="text-base font-bold text-[var(--accent)]">
                {lang === 'bn' ? 'যাকাতযোগ্য সম্পদের বিবরণ' : 'قابلِ زکوٰۃ اموال کی تفصیل'}
              </h3>
              <p className="text-xs text-[var(--ink-muted)] mt-1">
                {lang === 'bn'
                  ? 'নেতিবাচক সংখ্যা স্বয়ংক্রিয়ভাবে বাতিল হবে। সোনা বা রূপার পরিমাণ গ্রাম বা ভরিতে লিখতে পারবেন।'
                  : 'منفی عدد کسی صورت قبول نہیں ہوگا۔ سونا چاندی گرام یا تولہ/بھری دونوں میں درج کر سکتے ہیں۔'}
              </p>
            </div>

            {/* Nisab Policy Selector */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[var(--ink)]">
                {lang === 'bn' ? 'নিসাবের মানদণ্ড' : 'نصاب کا معیار (منتخب مسلک کے مطابق)'}
              </label>
              <select
                value={nisabPolicy}
                onChange={e => setNisabPolicy(e.target.value as NisabPolicy)}
                className="w-full rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] px-3 py-2.5 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              >
                <option value="auto_hanafi">
                  {lang === 'bn'
                    ? `স্বয়ংক্রিয় মাযহাবি বিধান (${zakatResult.goldNisabGrams} গ্রাম স্বর্ণ / ${zakatResult.silverNisabGrams} গ্রাম রূপা)`
                    : `خودکار مسلکی اصول (سونا ${zakatResult.goldNisabGrams} گرام / چاندی ${zakatResult.silverNisabGrams} گرام)`}
                </option>
                <option value="silver">
                  {lang === 'bn'
                    ? `রূপার নিসাব (${
                        madhhab === 'hanafi' ? NISAB_SILVER_GRAMS_HANAFI : NISAB_SILVER_GRAMS_JUMHUR
                      } গ্রাম)`
                    : `چاندی کا نصاب (${
                        madhhab === 'hanafi' ? NISAB_SILVER_GRAMS_HANAFI : NISAB_SILVER_GRAMS_JUMHUR
                      } گرام)`}
                </option>
                <option value="gold">
                  {lang === 'bn'
                    ? `স্বর্ণের নিসাব (${
                        madhhab === 'hanafi' ? NISAB_GOLD_GRAMS_HANAFI : NISAB_GOLD_GRAMS_JUMHUR
                      } গ্রাম)`
                    : `سونے کا نصاب (${
                        madhhab === 'hanafi' ? NISAB_GOLD_GRAMS_HANAFI : NISAB_GOLD_GRAMS_JUMHUR
                      } گرام)`}
                </option>
              </select>
            </div>

            {/* Worn Personal Jewelry Toggle */}
            <label className="flex items-start gap-2.5 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] p-3 text-xs cursor-pointer hover:border-[var(--accent)]/60">
              <input
                type="checkbox"
                checked={isWornJewelry}
                onChange={e => setIsWornJewelry(e.target.checked)}
                className="w-4 h-4 mt-0.5 accent-[var(--accent)]"
              />
              <div>
                <div className="font-bold text-[var(--ink)]">
                  {lang === 'bn'
                    ? 'স্বর্ণ-রূপা নারীদের দৈনন্দিন ব্যবহারের গহনা (হুলিউ মুবাহ)'
                    : 'درج کردہ سونا چاندی خواتین کے روزمرہ پہننے کے مباح زیورات ہیں'}
                </div>
                <div className="text-[11px] text-[var(--ink-muted)] mt-0.5">
                  {lang === 'bn'
                    ? ZAKAT_MADHHAB_META[madhhab].jewelryRuleBn
                    : ZAKAT_MADHHAB_META[madhhab].jewelryRuleUr}
                </div>
              </div>
            </label>

            {/* Gold Row */}
            <div className="border-t border-[var(--hairline)] pt-4 space-y-2">
              <div className="text-xs font-bold text-[var(--accent)]">
                {lang === 'bn' ? 'স্বর্ণ (গহনা, বার বা কয়েন)' : 'سونا (زیورات، بسکٹ یا سکے)'}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-[11px] text-[var(--ink-muted)] mb-1">
                    {lang === 'bn' ? 'পরিমাণ' : 'مقدار'}
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    value={goldQty}
                    onChange={e => setGoldQty(e.target.value)}
                    placeholder="0"
                    className="w-full font-num rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[var(--ink-muted)] mb-1">
                    {lang === 'bn' ? 'একক' : 'وزن کی اکائی'}
                  </label>
                  <select
                    value={goldUnit}
                    onChange={e => setGoldUnit(e.target.value as WeightUnit)}
                    className="w-full rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                  >
                    <option value="tola">{unitLabel('tola')}</option>
                    <option value="gram">{unitLabel('gram')}</option>
                    <option value="masha">{unitLabel('masha')}</option>
                    <option value="oz">{unitLabel('oz')}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] text-[var(--ink-muted)] mb-1">
                    {lang === 'bn' ? `প্রতি ${unitLabel(goldUnit)} দাম` : `فی ${unitLabel(goldUnit)} قیمت`}
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    value={goldPrice}
                    onChange={e => setGoldPrice(e.target.value)}
                    placeholder="0"
                    className="w-full font-num rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                  />
                </div>
              </div>
            </div>

            {/* Silver Row */}
            <div className="border-t border-[var(--hairline)] pt-4 space-y-2">
              <div className="text-xs font-bold text-[var(--accent)]">
                {lang === 'bn' ? 'রূপা (এবং রূপার নিসাব যাচাইয়ের দর)' : 'چاندی (اور نصاب کے لیے چاندی کا ریٹ)'}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-[11px] text-[var(--ink-muted)] mb-1">
                    {lang === 'bn' ? 'পরিমাণ' : 'مقدار'}
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    value={silverQty}
                    onChange={e => setSilverQty(e.target.value)}
                    placeholder="0"
                    className="w-full font-num rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[var(--ink-muted)] mb-1">
                    {lang === 'bn' ? 'একক' : 'وزن کی اکائی'}
                  </label>
                  <select
                    value={silverUnit}
                    onChange={e => setSilverUnit(e.target.value as WeightUnit)}
                    className="w-full rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                  >
                    <option value="tola">{unitLabel('tola')}</option>
                    <option value="gram">{unitLabel('gram')}</option>
                    <option value="masha">{unitLabel('masha')}</option>
                    <option value="oz">{unitLabel('oz')}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] text-[var(--ink-muted)] mb-1">
                    {lang === 'bn' ? `প্রতি ${unitLabel(silverUnit)} দাম` : `فی ${unitLabel(silverUnit)} قیمت`}
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    value={silverPrice}
                    onChange={e => setSilverPrice(e.target.value)}
                    placeholder="0"
                    className="w-full font-num rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                  />
                </div>
              </div>
            </div>

            {/* Cash, Business, Receivables, Investments */}
            <div className="border-t border-[var(--hairline)] pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-[var(--ink)] mb-1">
                  {lang === 'bn' ? 'নগদ অর্থ ও ব্যাংক জমা' : 'نقدی اور بینک بیلنس'}
                </label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={cash}
                  onChange={e => setCash(e.target.value)}
                  placeholder="0"
                  className="w-full font-num rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[var(--ink)] mb-1">
                  {lang === 'bn' ? 'ব্যবসায়িক পণ্য / স্টক (মার্কেট মূল্য)' : 'مالِ تجارت (موجودہ قیمتِ فروخت)'}
                </label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={business}
                  onChange={e => setBusiness(e.target.value)}
                  placeholder="0"
                  className="w-full font-num rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[var(--ink)] mb-1">
                  {lang === 'bn' ? 'পাওনা টাকা (যা ফেরত পাওয়ার আশা আছে)' : 'قرضِ حسنہ / وصول طلب رقم (جو ملنے کی امید ہو)'}
                </label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={receivables}
                  onChange={e => setReceivables(e.target.value)}
                  placeholder="0"
                  className="w-full font-num rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[var(--ink)] mb-1">
                  {lang === 'bn' ? 'শেয়ার / বিনিয়োগের যাকাতযোগ্য অংশ' : 'شیئرز / سرمایہ کاری کا قابلِ زکوٰۃ حصہ'}
                </label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={investments}
                  onChange={e => setInvestments(e.target.value)}
                  placeholder="0"
                  className="w-full font-num rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold text-[var(--accent)] mb-1">
                  {lang === 'bn'
                    ? 'বিক্রির নিয়তে কেনা প্লট / জমি / ফ্ল্যাটের বর্তমান বাজারমূল্য (মাল-ই-তিজারাত)'
                    : 'بیچنے کی نیت سے خریدے ہوئے پلاٹ / فلیٹ / زمین کی موجودہ قیمتِ فروخت'}
                </label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={resalePlots}
                  onChange={e => setResalePlots(e.target.value)}
                  placeholder="0"
                  className="w-full font-num rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                />
                <p className="text-[11px] text-[var(--ink-muted)] mt-1">
                  {lang === 'bn'
                    ? 'শর্ত: জমি কেনার সময়ই পুনরায় বিক্রির দৃঢ় নিয়ত থাকতে হবে। নিজের বসবাস, ভাড়া বা চাষাবাদের প্লটের মূল্যের ওপর যাকাত নেই।'
                    : 'شرط: خریدتے وقت بیچنے کی پختہ نیت ہو تو یہ مالِ تجارت ہے اور اس کی کل موجودہ قیمت پر 2.5% زکوٰۃ واجب ہوگی؛ رہائشی، کرایہ یا ذاتی کاشتکاری کی زمین کی قیمت پر زکوٰۃ نہیں۔'}
                </p>
              </div>
            </div>

            {/* Immediate Debts */}
            <div className="border-t border-[var(--hairline)] pt-4 space-y-1.5">
              <label className="block text-xs font-bold text-[var(--ink)]">
                {lang === 'bn'
                  ? 'তাৎক্ষণিক পরিশোধযোগ্য ঋণ ও বকেয়া (বাদ যাবে)'
                  : 'واجب الادا قرض اور فوری ذمہ داریاں (منہا ہوں گی)'}
              </label>
              <input
                type="number"
                min="0"
                step="any"
                value={debts}
                onChange={e => setDebts(e.target.value)}
                placeholder="0"
                className="w-full font-num rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              />
              <p className="text-[11px] text-[var(--ink-muted)]">
                {lang === 'bn'
                  ? 'দীর্ঘমেয়াদী ঋণের কেবল চলতি বছরের কিস্তি বা তাৎক্ষণিক দেনাই বাদ দেওয়া হয়।'
                  : 'تنبیہ: بیوی کا مؤجل مہر یا طویل مدتی قرض کی صرف اس سال کی واجب قسط منہا کی جاتی ہے، پوری آئندہ مدت کا قرض نہیں۔'}
              </p>
            </div>

            {/* Surplus Personal Items (Hawaij-e-Asliya se zaid saman) */}
            <div className="border-t border-[var(--hairline)] pt-4 space-y-1.5">
              <label className="block text-xs font-bold text-[var(--accent)]">
                {lang === 'bn'
                  ? 'প্রয়োজনের অতিরিক্ত অ-ব্যবসায়িক সামগ্রী (যেমন বাড়তি কাপড়, বসবাস/সঞ্চয়ের প্লট, আসবাব)'
                  : 'حوائجِ اصلیہ سے زائد غیر تجارتی سامان (مثلاً استعمال سے زائد کپڑے، رہائشی/بچت پلاٹ، فالتو سامان)'}
              </label>
              <input
                type="number"
                min="0"
                step="any"
                value={surplusPersonal}
                onChange={e => setSurplusPersonal(e.target.value)}
                placeholder="0"
                className="w-full font-num rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              />
              <p className="text-[11px] text-[var(--ink-muted)] leading-relaxed">
                {lang === 'bn'
                  ? 'হানাফি ফিকহ: অতিরিক্ত কাপড় বা ব্যক্তিগত সামগ্রীর ওপর ২.৫% যাকাত ফরয নয়; তবে এগুলোর মূল্য মিলিয়ে নিসাব পূর্ণ হলে কুরবানি ও সদকায়ে ফিতর ওয়াজিব হয় এবং যাকাত গ্রহণ হারাম হয়।'
                  : 'فقہ حنفی کی باریک وضاحت: ضرورت سے زائد کپڑوں یا غیر تجارتی سامان پر 2.5% زکوٰۃ واجب نہیں ہوتی (اس لیے یہ اوپر زکوٰۃ کے حساب میں شامل نہیں ہوگا)، البتہ ان کو ملا کر چاندی کا نصاب پورا ہو جائے تو قربانی، صدقۂ فطر واجب اور زکوٰۃ لینا ناجائز ہو جاتا ہے۔'}
              </p>
            </div>
          </div>

          {/* Zakat Result Panel */}
          <div className="lg:col-span-5 space-y-4 rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-5">
            <h3 className="text-base font-bold text-[var(--accent)]">
              {lang === 'bn' ? 'যাকাতের হিসাব ও ফলাফল' : 'زکوٰۃ کا حتمی حساب'}
            </h3>

            <div className="space-y-2.5 text-xs border-b border-[var(--hairline)] pb-4">
              <div className="flex justify-between">
                <span className="text-[var(--ink-muted)]">
                  {lang === 'bn' ? 'মোট সোনার দাম' : 'سونے کی کل مالیت'}
                </span>
                <span className="font-num font-bold text-[var(--ink)]">
                  {Math.round(zakatResult.goldValue).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--ink-muted)]">
                  {lang === 'bn' ? 'মোট রূপার দাম' : 'چاندی کی کل مالیت'}
                </span>
                <span className="font-num font-bold text-[var(--ink)]">
                  {Math.round(zakatResult.silverValue).toLocaleString()}
                </span>
              </div>
              {zakatResult.resalePlotsValue > 0 && (
                <div className="flex justify-between">
                  <span className="text-[var(--ink-muted)]">
                    {lang === 'bn' ? 'বিক্রির নিয়তে প্লট (ব্যবসায়িক)' : 'تجارتی پلاٹ (بیچنے کی نیت)'}
                  </span>
                  <span className="font-num font-bold text-[var(--ink)]">
                    {Math.round(zakatResult.resalePlotsValue).toLocaleString()}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-[var(--ink-muted)]">
                  {lang === 'bn' ? 'মোট যাকাতযোগ্য সম্পদ' : 'کل قابلِ زکوٰۃ اثاثہ جات (قرض سے قبل)'}
                </span>
                <span className="font-num font-bold text-[var(--ink)]">
                  {Math.round(zakatResult.grossWealth).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--ink-muted)]">
                  {lang === 'bn' ? 'বাদকৃত ঋণ' : 'منہا شدہ قرض'}
                </span>
                <span className="font-num font-bold text-[var(--ink)]">
                  {Math.round(zakatResult.deductibleDebts).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[var(--hairline)]">
                <span className="font-bold text-[var(--ink)]">
                  {lang === 'bn' ? 'নিট যাকাতযোগ্য সম্পদ' : 'خالص قابلِ زکوٰۃ مال'}
                </span>
                <span className="font-num font-bold text-sm text-[var(--accent)]">
                  {Math.round(zakatResult.netZakatableWealth).toLocaleString()}
                </span>
              </div>
              {zakatResult.nisabThresholdValue > 0 && (
                <div className="flex justify-between">
                  <span className="text-[var(--ink-muted)]">
                    {lang === 'bn'
                      ? `নিসাব সীমা (${zakatResult.appliedStandard === 'silver' ? 'রূপা' : 'স্বর্ণ'})`
                      : `نصاب کی حد (${zakatResult.appliedStandard === 'silver' ? 'چاندی' : 'سونا'})`}
                  </span>
                  <span className="font-num font-bold text-[var(--ink)]">
                    {Math.round(zakatResult.nisabThresholdValue).toLocaleString()}
                  </span>
                </div>
              )}
            </div>

            {zakatResult.missingPriceWarning !== 'none' ? (
              <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3.5 space-y-1.5 text-xs">
                <div className="flex items-center gap-2 font-bold text-amber-400">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>
                    {lang === 'bn' ? 'দর/মূল্য প্রয়োজন' : 'موجودہ ریٹ درکار ہے'}
                  </span>
                </div>
                <p className="text-[var(--ink)] leading-relaxed">
                  {lang === 'bn' ? zakatResult.rulingNoteBn : zakatResult.rulingNoteUr}
                </p>
              </div>
            ) : (
              <div
                className={`rounded-lg border p-4 space-y-2 ${
                  zakatResult.isZakatDue
                    ? 'border-[var(--emerald-ink)]/50 bg-[var(--emerald-ink)]/10'
                    : 'border-[var(--hairline)] bg-[var(--surface-alt)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[var(--ink)] flex items-center gap-1.5">
                    {zakatResult.isZakatDue ? (
                      <CheckCircle2 className="w-4 h-4 text-[var(--emerald-ink)]" />
                    ) : (
                      <Info className="w-4 h-4 text-[var(--ink-muted)]" />
                    )}
                    <span>
                      {zakatResult.isZakatDue
                        ? lang === 'bn'
                          ? 'মোট প্রদেয় যাকাত (২.৫%)'
                          : 'واجب الادا زکوٰۃ (2.5%)'
                        : lang === 'bn'
                        ? 'যাকাত ফরয নয়'
                        : '2.5% زکوٰۃ واجب نہیں'}
                    </span>
                  </span>
                </div>
                <div className="text-2xl font-bold font-num text-[var(--accent)]">
                  {zakatResult.zakatPayable.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                </div>
                <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                  {lang === 'bn' ? zakatResult.rulingNoteBn : zakatResult.rulingNoteUr}
                </p>
              </div>
            )}

            {/* Active Madhhab Notes */}
            {(lang === 'bn' ? zakatResult.madhhabNotesBn : zakatResult.madhhabNotesUr).length > 0 && (
              <div className="space-y-1.5">
                {(lang === 'bn' ? zakatResult.madhhabNotesBn : zakatResult.madhhabNotesUr).map((note, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-[var(--accent)]/40 bg-[var(--accent-soft)] p-3 text-xs text-[var(--ink)] flex items-start gap-2"
                  >
                    <Info className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                    <span>{note}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Qurbani / Sadaqatul Fitr / Zakat-Eligibility Panel for Surplus Personal Items */}
            {zakatResult.qurbaniFitr.status !== 'not_applicable' && (
              <div
                className={`rounded-lg border p-4 space-y-2 text-xs ${
                  zakatResult.qurbaniFitr.status === 'due'
                    ? 'border-amber-500/40 bg-amber-500/10'
                    : 'border-[var(--hairline)] bg-[var(--surface-alt)]'
                }`}
              >
                <div className="font-bold text-[var(--accent)]">
                  {lang === 'bn'
                    ? 'কুরবানি, সদকায়ে ফিতর ও যাকাত গ্রহণের হুকুম (অতিরিক্ত সামগ্রীসহ)'
                    : 'قربانی، صدقۂ فطر اور زکوٰۃ لینے کا حکم (استعمال سے زائد کپڑوں/سامان سمیت)'}
                </div>
                <p className="text-[var(--ink)] leading-relaxed">
                  {lang === 'bn' ? zakatResult.qurbaniFitr.noteBn : zakatResult.qurbaniFitr.noteUr}
                </p>
              </div>
            )}

            <div className="rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] p-3 text-[11px] text-[var(--ink-muted)] leading-relaxed">
              {lang === 'bn'
                ? 'টীকা: সারা বছর চারণভূমিতে চরে এমন গবাদি পশুর (সায়েমা — উট, গরু/মহিষ, ছাগল/ভেড়া) পৃথক নিসাব রয়েছে; তবে বিক্রির নিয়তে পালিত পশু উপরের "ব্যবসায়িক পণ্য" ঘরে অন্তর্ভুক্ত হবে।'
                : 'تنبیہ: اگر آپ کے پاس سال کا اکثر حصہ جنگل/چراگاہ میں چرنے والے جانور (سائمہ اونٹ، گائے/بھینس، بکری/بھیڑ) ہوں تو ان کا عدد کے اعتبار سے الگ نصاب ہے؛ البتہ بیچنے کی نیت سے رکھے جانور اوپر "مالِ تجارت" میں شامل ہوں گے۔'}
            </div>
          </div>
        </div>
      ) : (
        /* Ushr Calculator */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4 rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-5">
            <div>
              <h3 className="text-base font-bold text-[var(--accent)]">
                {lang === 'bn' ? 'কৃষিজমির ফসল ও উশর হিসাব' : 'زرعی پیداوار اور عُشر کا حساب'}
              </h3>
              <p className="text-xs text-[var(--ink-muted)] mt-1">
                {lang === 'bn'
                  ? 'চাষের ধরন অনুযায়ী ফসলের ৫% বা ১০% উশর আদায় করতে হয়।'
                  : 'زمین کی آبپاشی کے طریقے کے مطابق پیداوار کا 10% (عشر) یا 5% (نصف عشر) واجب ہوتا ہے۔'}
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[var(--ink)]">
                {lang === 'bn' ? 'সেচের ধরন নির্বাচন করুন' : 'آبپاشی کی قسم منتخب کریں'}
              </label>
              <select
                value={irrigation}
                onChange={e => setIrrigation(e.target.value as IrrigationType)}
                className="w-full rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] px-3 py-2.5 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              >
                <option value="rain">
                  {lang === 'bn'
                    ? 'বৃষ্টি / প্রাকৃতিক পানি (বিনা খরচে সেচ) — ১০% উশর'
                    : 'بارانی / قدرتی پانی (بغیر مشقت و خرچ کے) — 10% (پورا عُشر)'}
                </option>
                <option value="irrigated">
                  {lang === 'bn'
                    ? 'টিউবওয়েল / সেচ পাম্প / খাল (খরচ সাপেক্ষ সেচ) — ৫% নিসফে উশর'
                    : 'ٹیوب ویل / نہری / خریدا ہوا پانی (خرچ و مشقت سے) — 5% (نصف عُشر)'}
                </option>
                <option value="mixed">
                  {lang === 'bn'
                    ? 'উভয় (আধা প্রাকৃতিক ও আধা কৃত্রিম সেচ) — ৭.৫%'
                    : 'مخلوط آبپاشی (بارش اور ٹیوب ویل برابر) — 7.5%'}
                </option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[var(--ink)] mb-1">
                  {lang === 'bn' ? 'মোট ফসলের পরিমাণ' : 'کل پیداوار کی مقدار'}
                </label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={produceQty}
                  onChange={e => setProduceQty(e.target.value)}
                  placeholder="0"
                  className="w-full font-num rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[var(--ink)] mb-1">
                  {lang === 'bn' ? 'ওজনের একক' : 'وزن کی اکائی'}
                </label>
                <select
                  value={produceUnit}
                  onChange={e => setProduceUnit(e.target.value as ProduceUnit)}
                  className="w-full rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                >
                  <option value="maund40">{lang === 'bn' ? 'মণ (৪০ কেজি)' : 'مَن (40 کلوگرام)'}</option>
                  <option value="maund_trad">{lang === 'bn' ? 'পুরনো মণ (৩৭.৩২ কেজি)' : 'روایتی مَن (37.32 کلوگرام)'}</option>
                  <option value="kg">{lang === 'bn' ? 'কেজি' : 'کلوگرام'}</option>
                  <option value="quintal">{lang === 'bn' ? 'কুইন্টাল (১০০ কেজি)' : 'کوئنٹل (100 کلو)'}</option>
                  <option value="tonne">{lang === 'bn' ? 'টন (১০০০ কেজি)' : 'ٹن (1000 کلو)'}</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[var(--ink)] mb-1">
                {lang === 'bn'
                  ? 'ফসলের মোট বাজারমূল্য (ঐচ্ছিক — টাকায় আদায় করতে চাইলে)'
                  : 'فصل کی مجموعی بازاری قیمت (اختیاری — اگر رقم کی صورت میں ادا کریں)'}
              </label>
              <input
                type="number"
                min="0"
                step="any"
                value={cropValue}
                onChange={e => setCropValue(e.target.value)}
                placeholder="0"
                className="w-full font-num rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4 rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-5">
            <h3 className="text-base font-bold text-[var(--accent)]">
              {lang === 'bn' ? 'প্রদেয় উশরের পরিমাণ' : 'واجب الادا عُشر کا نتیجہ'}
            </h3>
            <div className="rounded-lg border border-[var(--emerald-ink)]/40 bg-[var(--emerald-ink)]/10 p-4 space-y-2.5">
              <div className="flex justify-between text-xs">
                <span className="text-[var(--ink-muted)]">{lang === 'bn' ? 'উশরের হার' : 'عُشر کی شرح'}</span>
                <span className="font-num font-bold text-[var(--ink)]">{ushrResult.ratePct}%</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[var(--ink-muted)]">
                  {lang === 'bn' ? 'উশর (কেজি হিসাবে)' : 'واجب عُشر (کلوگرام میں)'}
                </span>
                <span className="font-num font-bold text-base text-[var(--accent)]">
                  {ushrResult.ushrKg.toLocaleString(undefined, { maximumFractionDigits: 2 })} kg
                </span>
              </div>
              {ushrResult.ushrKg > 0 && (
                <div className="flex justify-between text-xs">
                  <span className="text-[var(--ink-muted)]">
                    {lang === 'bn' ? 'উশর (৪০ কেজি মণ হিসাবে)' : 'واجب عُشر (40 کلو مَن میں)'}
                  </span>
                  <span className="font-num font-bold text-[var(--ink)]">
                    {(ushrResult.ushrKg / 40).toLocaleString(undefined, { maximumFractionDigits: 2 })}{' '}
                    {lang === 'bn' ? 'মণ' : 'من'}
                  </span>
                </div>
              )}
              {ushrResult.ushrMarketValue > 0 && (
                <div className="flex justify-between text-xs pt-2 border-t border-[var(--hairline)]">
                  <span className="text-[var(--ink-muted)]">
                    {lang === 'bn' ? 'নগদ মূল্যে উশর' : 'رقم کی صورت میں عُشر'}
                  </span>
                  <span className="font-num font-bold text-base text-[var(--emerald-ink)]">
                    {ushrResult.ushrMarketValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                  </span>
                </div>
              )}
            </div>
            <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
              {lang === 'bn' ? ushrResult.noteBn : ushrResult.noteUr}
            </p>
            <div className="rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] p-3 text-[11px] text-[var(--ink-muted)] leading-relaxed">
              {lang === 'bn'
                ? 'বর্গা/ইজারা জমি: বর্গা চাষে (ভাগচাষ) জমির মালিক ও চাষি উভয়ে নিজ নিজ প্রাপ্ত ফসলের অংশের ওপর উশর দেবেন। নগদ ইজারায় (লিজ) মুফতা বিহি মত অনুযায়ী ফসলের উশর চাষির (ইজারাদারের) ওপর এবং মালিকের প্রাপ্ত ভাড়ার ওপর বছর পূর্তিতে যাকাতের বিধান প্রযোজ্য।'
                : 'بٹائی و ٹھیکہ کی زمین: بٹائی (مزارعت) میں زمین کا مالک اور کاشتکار ہر ایک اپنے اپنے حاصل شدہ حصے کا عُشر ادا کرے گا۔ نقد ٹھیکے (اجارہ) میں صاحبینؒ کے مفتیٰ بہ قول کے مطابق پیداوار کا عُشر کاشتکار کے ذمہ ہے اور مالک کو ملنے والے کرائے پر دیگر اموالِ زکوٰۃ کے ساتھ نصاب و سال کے مطابق زکوٰۃ لاگو ہوگی۔'}
            </div>
          </div>
        </div>
      )}

      {/* SCHOLARLY SECTION: مسائلِ زکوٰۃ، فطرہ و صدقات اور استعمال کا طریقہ */}
      <section className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline)] pb-3">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[var(--accent)]" />
            <h3 className="text-base sm:text-lg font-bold text-[var(--accent)]">
              {lang === 'bn'
                ? 'মাসাইলে যাকাত, ফিতরা ও সদকা এবং ক্যালকুলেটর ব্যবহারবিধি'
                : 'مسائلِ زکوٰۃ، فطرہ و صدقات اور کیلکولیٹر استعمال کرنے کا طریقہ'}
            </h3>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="flex flex-wrap gap-1.5">
          {ZAKAT_GUIDE_TOPICS.map(t => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveGuideTab(prev => (prev === t.id ? null : t.id))}
              className={`px-3 py-2 rounded-lg text-xs font-bold transition-colors border ${
                activeGuideTab === t.id
                  ? 'bg-[var(--accent)] text-[#0A0F1D] border-[var(--accent)]'
                  : 'bg-[var(--surface-alt)] text-[var(--ink-muted)] border-[var(--hairline)] hover:text-[var(--ink)]'
              }`}
            >
              {lang === 'bn' ? t.titleBn : t.titleUr}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setActiveGuideTab(prev => (prev === 'madhhabs' ? null : 'madhhabs'))}
            className={`px-3 py-2 rounded-lg text-xs font-bold transition-colors border ${
              activeGuideTab === 'madhhabs'
                ? 'bg-[var(--accent)] text-[#0A0F1D] border-[var(--accent)]'
                : 'bg-[var(--surface-alt)] text-[var(--ink-muted)] border-[var(--hairline)] hover:text-[var(--ink)]'
            }`}
          >
            {lang === 'bn' ? 'চার মাযহাবের তুলনামূলক বিধান' : 'ائمہ اربعہ کا تقابلی خلاصہ'}
          </button>
        </div>

        {/* Active Tab Body */}
        {activeGuideTab === null ? null : activeGuideTab === 'madhhabs' ? (
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="border-b border-[var(--hairline)] text-[var(--accent)] text-right">
                  <th className="py-2.5 px-2">{lang === 'bn' ? 'মাযহাব' : 'مسلک'}</th>
                  <th className="py-2.5 px-2">{lang === 'bn' ? 'নিসাব ও মানদণ্ড' : 'نصاب کا وزن و معیار'}</th>
                  <th className="py-2.5 px-2">{lang === 'bn' ? 'ব্যবহার্য গহনা' : 'مستعمل زیورات'}</th>
                  <th className="py-2.5 px-2">{lang === 'bn' ? 'ঋণের বিধান' : 'قرض کی کٹوتی'}</th>
                  <th className="py-2.5 px-2">{lang === 'bn' ? 'উশরের নিসাব' : 'عُشر کا نصاب'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--hairline)]">
                {(['hanafi', 'shafii', 'maliki', 'hanbali'] as MadhhabCode[]).map(m => {
                  const meta = ZAKAT_MADHHAB_META[m];
                  return (
                    <tr key={m} className={m === madhhab ? 'bg-[var(--accent-soft)]' : ''}>
                      <td className="py-2.5 px-2 font-bold text-[var(--ink)] whitespace-nowrap">
                        {lang === 'bn' ? meta.nameBn : meta.nameUr}
                      </td>
                      <td className="py-2.5 px-2 text-[var(--ink-muted)]">
                        {lang === 'bn' ? meta.nisabSummaryBn : meta.nisabSummaryUr}
                      </td>
                      <td className="py-2.5 px-2 text-[var(--ink-muted)]">
                        {lang === 'bn' ? meta.jewelryRuleBn : meta.jewelryRuleUr}
                      </td>
                      <td className="py-2.5 px-2 text-[var(--ink-muted)]">
                        {lang === 'bn' ? meta.debtRuleBn : meta.debtRuleUr}
                      </td>
                      <td className="py-2.5 px-2 text-[var(--ink-muted)]">
                        {lang === 'bn' ? meta.ushrRuleBn : meta.ushrRuleUr}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="space-y-4">
            {ZAKAT_GUIDE_TOPICS.find(t => t.id === activeGuideTab)?.blocks.map((blk, bi) => (
              <div
                key={bi}
                className="rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] p-4 space-y-2.5"
              >
                <h4 className="text-sm font-bold text-[var(--accent)]">
                  {lang === 'bn' ? blk.headingBn : blk.headingUr}
                </h4>
                <ul className="space-y-2 text-xs text-[var(--ink)] leading-relaxed list-disc ms-5">
                  {(lang === 'bn' ? blk.pointsBn : blk.pointsUr).map((pt, pi) => (
                    <li key={pi}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
