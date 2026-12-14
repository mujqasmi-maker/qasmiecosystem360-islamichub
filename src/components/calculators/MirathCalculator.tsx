import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Info,
  Landmark,
  Plus,
  RotateCcw,
  Scale,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { LAW_GUIDANCE_ITEMS, LawCountryCode } from '../../data/mirathLawData';
import { MIRATH_GUIDE_TOPICS, MIRATH_MADHHAB_META } from '../../data/mirathFiqhGuideData';
import {
  BD_DISTRICTS,
  BD_PROFILES,
  IN_PROFILES,
  PK_PROFILES,
  SubRegionProfile,
} from '../../data/regionalLandData';
import {
  ASSET_TYPES,
  AssetRowInput,
  AssetTypeId,
  BASE_UNITS,
  computeAssetPartition,
  LandUnitDef,
  REGION_CHAINS,
  RegionCode,
} from '../../utils/assetPartition';
import {
  calculateMirath,
  DEFAULT_MIRATH_INPUT,
  DeceasedGender,
  formatFrac,
  fracToNumber,
  HEIR_LABELS,
  MadhhabCode,
  MirathInput,
} from '../../utils/mirathEngine';

interface Props {
  lang: 'ur' | 'bn';
}

const STORAGE_UNIT_KEY = 'qasmi_mirath_land_store_v2';

const NEAR_KEYS: (keyof MirathInput)[] = [
  'husband',
  'wives',
  'sons',
  'daughters',
  'sSons',
  'sDaughters',
  'father',
  'mother',
  'dada',
  'dadi',
  'nani',
  'fBrothers',
  'fSisters',
  'pBrothers',
  'pSisters',
  'mSiblings',
];

const FAR_AGN_KEYS: (keyof MirathInput)[] = [
  'fbSon',
  'pbSon',
  'fUncle',
  'pUncle',
  'fUncleSon',
  'pUncleSon',
];

const FAR_DAR_KEYS: (keyof MirathInput)[] = [
  'dSon',
  'dDaughter',
  'nana',
  'sisSon',
  'sisDaughter',
  'broDaughter',
  'khala',
  'mamu',
  'phupi',
];

const parsePos = (v: string): number => {
  const n = parseFloat(v);
  return Number.isFinite(n) && n > 0 ? n : 0;
};

export const MirathCalculator: React.FC<Props> = ({ lang }) => {
  const [mode, setMode] = useState<'assets' | 'value'>('assets');
  const [input, setInput] = useState<MirathInput>(DEFAULT_MIRATH_INPUT);
  const [showDistant, setShowDistant] = useState(false);
  const [showUnitEditor, setShowUnitEditor] = useState(false);
  const [activeGuideTab, setActiveGuideTab] = useState<string | null>('virtue');

  // Value mode estate input
  const [estateValue, setEstateValue] = useState('');

  // Region & Sub-profiles
  const [region, setRegion] = useState<RegionCode>('in');
  const [bdDistrict, setBdDistrict] = useState<string>('');
  const [subProfileId, setSubProfileId] = useState<string>('in_up_pucca');
  const [chainId, setChainId] = useState<string>('in_up_biswa');

  // Unit overrides & custom units
  const [unitOverrides, setUnitOverrides] = useState<Record<string, number>>({});
  const [customUnits, setCustomUnits] = useState<LandUnitDef[]>([]);
  const [newUnitName, setNewUnitName] = useState('');
  const [newUnitSqFt, setNewUnitSqFt] = useState('');

  // Assets mode rows
  const [assets, setAssets] = useState<AssetRowInput[]>([
    { id: 1, type: 'land', label: '', qty: 0, unitId: 'bigha', estimatedMoneyValue: 0 },
  ]);
  const [nextAssetId, setNextAssetId] = useState(2);
  const [funeralAndDebts, setFuneralAndDebts] = useState('');
  const [bequestPct, setBequestPct] = useState('');

  // Country Law Advisory
  const [lawCountry, setLawCountry] = useState<LawCountryCode>('IN');

  // Load saved custom units / overrides
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_UNIT_KEY) || 'null');
      if (saved) {
        if (saved.overrides) setUnitOverrides(saved.overrides);
        if (Array.isArray(saved.customUnits)) setCustomUnits(saved.customUnits);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const persistStore = (overrides: Record<string, number>, custom: LandUnitDef[]) => {
    try {
      localStorage.setItem(STORAGE_UNIT_KEY, JSON.stringify({ overrides, customUnits: custom }));
    } catch {
      // ignore
    }
  };

  const activeProfilesList: SubRegionProfile[] = useMemo(() => {
    if (region === 'bd') return BD_PROFILES;
    if (region === 'pk') return PK_PROFILES;
    if (region === 'in') return IN_PROFILES;
    return [];
  }, [region]);

  const activeProfile: SubRegionProfile | undefined = useMemo(
    () => activeProfilesList.find(p => p.id === subProfileId) || activeProfilesList[0],
    [activeProfilesList, subProfileId]
  );

  const getUnitsForContext = (reg: RegionCode, profId: string, fams: string[]) => {
    const profList = reg === 'bd' ? BD_PROFILES : reg === 'pk' ? PK_PROFILES : reg === 'in' ? IN_PROFILES : [];
    const prof = profList.find(p => p.id === profId) || profList[0];
    const profKeys = prof ? Object.keys(prof.unitOverridesSqFt) : [];
    return allUnits.filter(
      u =>
        fams.includes(u.fam) &&
        (customUnits.some(c => c.id === u.id) ||
          (u.reg.includes(reg) && (!u.profOnly || profKeys.includes(u.id))))
    );
  };

  const getPreferredLandUnit = (reg: RegionCode, profId: string) => {
    if (reg === 'pk') return profId === 'pk_sindh' ? 'gunta' : 'marla';
    if (reg === 'bd') return 'shatak';
    if (reg === 'in') {
      if (profId === 'in_bhulekh') return 'hectare';
      if (profId === 'in_maharashtra') return 'gunta';
      if (profId === 'in_south') return 'shatak';
      if (profId === 'in_punjab') return 'marla';
      return 'bigha';
    }
    return 'acre';
  };

  const reconcileAssetsForContext = (nextReg: RegionCode, nextProfId: string) => {
    const prefLand = getPreferredLandUnit(nextReg, nextProfId);
    setAssets(prev =>
      prev.map(row => {
        const typ = ASSET_TYPES.find(t => t.id === row.type);
        if (!typ) return row;
        const allowed = getUnitsForContext(nextReg, nextProfId, typ.fams);
        if (allowed.length > 0 && !allowed.some(u => u.id === row.unitId)) {
          const fallback =
            row.type === 'land'
              ? allowed.some(u => u.id === prefLand)
                ? prefLand
                : allowed[0].id
              : allowed[0].id;
          return { ...row, unitId: fallback };
        }
        return row;
      })
    );
  };

  // Sync region change -> default subprofile + chain + law country + reconcile asset units
  const handleRegionChange = (nextReg: RegionCode) => {
    setRegion(nextReg);
    const chains = REGION_CHAINS[nextReg];
    let nextProfId = '';
    if (nextReg === 'bd') {
      nextProfId = 'bd_std';
      setSubProfileId(nextProfId);
      setBdDistrict('');
      setChainId('bd_std_khatian');
      setLawCountry('BD');
    } else if (nextReg === 'pk') {
      nextProfId = 'pk_rural';
      setSubProfileId(nextProfId);
      setChainId('pk_acre_kanal');
      setLawCountry('PK');
    } else if (nextReg === 'in') {
      nextProfId = 'in_up_pucca';
      setSubProfileId(nextProfId);
      setChainId('in_up_biswa');
      setLawCountry('IN');
    } else {
      setSubProfileId('');
      setChainId(chains[0].id);
      setLawCountry('');
    }
    reconcileAssetsForContext(nextReg, nextProfId);
  };

  const handleDistrictChange = (distId: string) => {
    setBdDistrict(distId);
    const d = BD_DISTRICTS.find(x => x.id === distId);
    const profId = d ? d.profileId : 'bd_std';
    setSubProfileId(profId);
    const prof = BD_PROFILES.find(p => p.id === profId);
    if (prof) setChainId(prof.defaultChainId);
    reconcileAssetsForContext('bd', profId);
  };

  const handleProfileChange = (profId: string) => {
    setSubProfileId(profId);
    const prof = activeProfilesList.find(p => p.id === profId);
    if (prof) setChainId(prof.defaultChainId);
    reconcileAssetsForContext(region, profId);
  };

  // Effective unit conversion map: Base -> Active Profile -> User Manual Override
  const effectiveFactorMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const u of BASE_UNITS) {
      map[u.id] = u.f;
    }
    if (activeProfile) {
      for (const [k, v] of Object.entries(activeProfile.unitOverridesSqFt)) {
        if (v > 0) map[k] = v;
      }
    }
    for (const [k, v] of Object.entries(unitOverrides)) {
      if (v > 0) map[k] = v;
    }
    for (const cu of customUnits) {
      if (cu.f > 0) map[cu.id] = cu.f;
    }
    return map;
  }, [activeProfile, unitOverrides, customUnits]);

  const allUnits = useMemo(() => [...BASE_UNITS, ...customUnits], [customUnits]);

  const visibleUnitsForFams = (fams: string[]) => {
    const profKeys = activeProfile ? Object.keys(activeProfile.unitOverridesSqFt) : [];
    return allUnits.filter(
      u =>
        fams.includes(u.fam) &&
        (customUnits.some(c => c.id === u.id) ||
          (u.reg.includes(region) && (!u.profOnly || profKeys.includes(u.id))))
    );
  };

  const selectedChain = useMemo(() => {
    const list = REGION_CHAINS[region];
    return list.find(c => c.id === chainId) || list[0];
  }, [region, chainId]);

  // Run Mirath calculation
  const hasAnyHeir = useMemo(() => {
    return Object.entries(input).some(([k, v]) => {
      if (k === 'deceasedGender' || k === 'madhhab') return false;
      return typeof v === 'boolean' ? v : (v as number) > 0;
    });
  }, [input]);

  const mirathResult = useMemo(() => calculateMirath(input), [input]);

  const partitionResult = useMemo(
    () =>
      computeAssetPartition(
        mirathResult,
        {
          assets,
          funeralAndDebts: parsePos(funeralAndDebts),
          bequestPct: parsePos(bequestPct),
          region,
          chainUnits: selectedChain.units,
          unitFactors: effectiveFactorMap,
          customUnits,
        },
        lang
      ),
    [mirathResult, assets, funeralAndDebts, bequestPct, region, selectedChain, effectiveFactorMap, customUnits, lang]
  );

  // Handlers
  const setGender = (g: DeceasedGender) => {
    setInput(prev => ({
      ...prev,
      deceasedGender: g,
      husband: g === 'female' ? prev.husband : false,
      wives: g === 'male' ? prev.wives : 0,
    }));
  };

  const stepHeir = (key: keyof MirathInput, delta: number) => {
    const max = HEIR_LABELS[key]?.max;
    setInput(prev => {
      const cur = Number(prev[key]) || 0;
      let next = Math.max(0, cur + delta);
      if (max !== undefined) next = Math.min(max, next);
      return { ...prev, [key]: next };
    });
  };

  const setCountHeir = (key: keyof MirathInput, raw: string) => {
    const max = HEIR_LABELS[key]?.max;
    let val = Math.max(0, Math.floor(parsePos(raw)));
    if (max !== undefined) val = Math.min(max, val);
    setInput(prev => ({ ...prev, [key]: val }));
  };

  const toggleHeir = (key: keyof MirathInput, checked: boolean) => {
    setInput(prev => ({ ...prev, [key]: checked }));
  };

  const addAssetRow = () => {
    const defaultLandUnit = getPreferredLandUnit(region, subProfileId);
    setAssets(prev => [
      ...prev,
      { id: nextAssetId, type: 'land', label: '', qty: 0, unitId: defaultLandUnit, estimatedMoneyValue: 0 },
    ]);
    setNextAssetId(n => n + 1);
  };

  const updateAssetRow = (id: number, patch: Partial<AssetRowInput>) => {
    setAssets(prev =>
      prev.map(row => {
        if (row.id !== id) return row;
        const updated = { ...row, ...patch };
        if (patch.type && patch.type !== row.type) {
          const typ = ASSET_TYPES.find(t => t.id === patch.type);
          const allowed = typ ? visibleUnitsForFams(typ.fams) : [];
          if (allowed.length > 0 && !allowed.some(u => u.id === updated.unitId)) {
            const pref =
              patch.type === 'land'
                ? getPreferredLandUnit(region, subProfileId)
                : patch.type === 'gold' || patch.type === 'silver'
                ? 'tola'
                : patch.type === 'produce'
                ? 'maund'
                : patch.type === 'cash'
                ? 'money'
                : 'piece';
            updated.unitId = allowed.some(u => u.id === pref) ? pref : allowed[0].id;
          }
        }
        return updated;
      })
    );
  };

  const removeAssetRow = (id: number) => {
    setAssets(prev => (prev.length <= 1 ? prev : prev.filter(r => r.id !== id)));
  };

  const handleAddCustomUnit = () => {
    const name = newUnitName.trim();
    const f = parsePos(newUnitSqFt);
    if (!name || f <= 0) return;
    const cu: LandUnitDef = {
      id: `custom_${Date.now()}`,
      fam: 'area',
      f,
      nameUr: name,
      nameBn: name,
      nameEn: name,
      reg: ['gen', 'bd', 'pk', 'in'],
    };
    const next = [...customUnits, cu];
    setCustomUnits(next);
    persistStore(unitOverrides, next);
    setNewUnitName('');
    setNewUnitSqFt('');
  };

  const applyPreset = (
    preset: 'umariyyatayn' | 'minbariyyah' | 'radd_wife' | 'father_takmila' | 'akdariyyah' | 'mushtaraka'
  ) => {
    const activeM = input.madhhab || 'hanafi';
    if (preset === 'umariyyatayn') {
      setInput({ ...DEFAULT_MIRATH_INPUT, madhhab: activeM, deceasedGender: 'female', husband: true, mother: true, father: true });
    } else if (preset === 'minbariyyah') {
      setInput({ ...DEFAULT_MIRATH_INPUT, madhhab: activeM, deceasedGender: 'male', wives: 1, mother: true, father: true, daughters: 2 });
    } else if (preset === 'radd_wife') {
      setInput({ ...DEFAULT_MIRATH_INPUT, madhhab: activeM, deceasedGender: 'male', wives: 1, mother: true, daughters: 1 });
    } else if (preset === 'akdariyyah') {
      setInput({ ...DEFAULT_MIRATH_INPUT, madhhab: activeM, deceasedGender: 'female', husband: true, mother: true, dada: true, fSisters: 1 });
    } else if (preset === 'mushtaraka') {
      setInput({ ...DEFAULT_MIRATH_INPUT, madhhab: activeM, deceasedGender: 'female', husband: true, mother: true, mSiblings: 2, fBrothers: 1 });
    } else {
      setInput({ ...DEFAULT_MIRATH_INPUT, madhhab: activeM, deceasedGender: 'male', wives: 1, daughters: 1, sDaughters: 1, father: true });
    }
  };

  const caseBadgeText = () => {
    const ct = mirathResult.caseType;
    if (lang === 'bn') {
      if (ct === 'awl') return 'আউল (আনুপাতিক হ্রাস)';
      if (ct === 'radd') return 'রদ্দ (অবশিষ্ট প্রত্যাবর্তন)';
      if (ct === 'umariyyatayn') return 'উমারিয়্যাতাইন / গারাওয়াইন';
      if (ct === 'akdariyyah') return 'আকদারিয়্যাহ (জুমহুর)';
      if (ct === 'mushtaraka') return 'মুশতারাকা (হিমারিয়্যাহ)';
      if (ct === 'dhawil_arham') return 'যাওয়িল আরহাম';
      if (ct === 'spouse_only_leftover') return 'কেবল স্বামী/স্ত্রী (অবশিষ্ট বায়তুল মাল)';
      return 'স্বাভাবিক বণ্টন';
    }
    if (ct === 'awl') return 'عوْل (مقررہ حصوں میں متناسب کمی)';
    if (ct === 'radd') return 'رّد (بقیہ مال غیر زوجین پر لوٹایا گیا)';
    if (ct === 'umariyyatayn') return 'مسئلۂ عمریتان / غراوین';
    if (ct === 'akdariyyah') return 'مسئلۂ اکدریہ (جمہور)';
    if (ct === 'mushtaraka') return 'مسئلۂ مشترکہ / حماریہ';
    if (ct === 'dhawil_arham') return 'ذوی الارحام (أهل القرابة)';
    if (ct === 'spouse_only_leftover') return 'صرف زوج/زوجہ (بقیہ ذوی الارحام/بیت المال)';
    return 'معمول کی شرعی تقسیم';
  };

  const bdDivisions = useMemo(() => [...new Set(BD_DISTRICTS.map(d => d.div))], []);

  const estateNum = parsePos(estateValue);
  const hasLandInAssets = assets.some(a => a.type === 'land' && a.qty > 0);
  const hasOrphanGrandchild =
    input.sSons > 0 || input.sDaughters > 0 || input.dSon > 0 || input.dDaughter > 0;

  const filteredLaws = useMemo(() => {
    if (!lawCountry) return [];
    return LAW_GUIDANCE_ITEMS.filter(
      item => item.countries.includes('ALL') || item.countries.includes(lawCountry)
    );
  }, [lawCountry]);

  const debtsNum = parsePos(funeralAndDebts);
  const totalCashEntered = assets
    .filter(a => a.type === 'cash' && a.qty > 0)
    .reduce((s, a) => s + a.qty, 0);
  const needsAssetValuation = mode === 'assets' && debtsNum > totalCashEntered;

  const renderHeirCard = (key: keyof MirathInput) => {
    const meta = HEIR_LABELS[key];
    if (!meta) return null;
    const disabled =
      (key === 'husband' && input.deceasedGender === 'male') ||
      (key === 'wives' && input.deceasedGender === 'female');
    const label = lang === 'bn' ? meta.bn : meta.ur;

    if (meta.isToggle) {
      const checked = Boolean(input[key]);
      return (
        <label
          key={key}
          className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-xs transition-colors ${
            disabled
              ? 'opacity-40 cursor-not-allowed border-[var(--hairline)] bg-[var(--surface-alt)]'
              : checked
              ? 'border-[var(--accent)] bg-[var(--accent-soft)] cursor-pointer'
              : 'border-[var(--hairline)] bg-[var(--surface-alt)] hover:border-[var(--accent)]/60 cursor-pointer'
          }`}
        >
          <span className="font-medium text-[var(--ink)]">{label}</span>
          <input
            type="checkbox"
            disabled={disabled}
            checked={checked}
            onChange={e => toggleHeir(key, e.target.checked)}
            className="w-4 h-4 accent-[var(--accent)]"
          />
        </label>
      );
    }

    const val = Number(input[key]) || 0;
    return (
      <div
        key={key}
        className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs ${
          disabled
            ? 'opacity-40 border-[var(--hairline)] bg-[var(--surface-alt)]'
            : val > 0
            ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
            : 'border-[var(--hairline)] bg-[var(--surface-alt)]'
        }`}
      >
        <span className="font-medium text-[var(--ink)] truncate">{label}</span>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            disabled={disabled}
            onClick={() => stepHeir(key, -1)}
            className="w-7 h-7 rounded-md border border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--accent)] font-bold disabled:opacity-40"
          >
            −
          </button>
          <input
            type="number"
            min="0"
            max={meta.max}
            disabled={disabled}
            value={val}
            onChange={e => setCountHeir(key, e.target.value)}
            className="w-10 text-center font-num bg-transparent text-xs font-bold text-[var(--ink)] outline-none"
          />
          <button
            type="button"
            disabled={disabled}
            onClick={() => stepHeir(key, 1)}
            className="w-7 h-7 rounded-md border border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--accent)] font-bold disabled:opacity-40"
          >
            +
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Mode & Presets Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline)] pb-4">
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[var(--surface-alt)] border border-[var(--hairline)]">
          <button
            type="button"
            onClick={() => setMode('assets')}
            className={`px-4 py-2 rounded-md text-xs font-bold transition-colors whitespace-nowrap ${
              mode === 'assets'
                ? 'bg-[var(--accent)] text-[#0A0F1D]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            {lang === 'bn' ? 'জমি ও সম্পদ অনুসারে বণ্টন (সরাসরি)' : 'کاشتکاری زمین و اثاثہ جات کے مطابق (عینی تقسیم)'}
          </button>
          <button
            type="button"
            onClick={() => setMode('value')}
            className={`px-4 py-2 rounded-md text-xs font-bold transition-colors whitespace-nowrap ${
              mode === 'value'
                ? 'bg-[var(--accent)] text-[#0A0F1D]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            {lang === 'bn' ? 'মোট অর্থমূল্য অনুসারে বণ্টন' : 'کل رقم / مالیت کے حساب سے'}
          </button>
        </div>

        {/* Madhhab Dropdown, Presets & Reset */}
        <div className="flex flex-wrap items-center gap-2 no-print">
          <div className="flex items-center gap-2">
            <label className="text-xs font-bold text-[var(--accent)] whitespace-nowrap">
              {lang === 'bn' ? 'মাযহাব নির্বাচন:' : 'مسلک (ائمہ اربعہ):'}
            </label>
            <select
              value={input.madhhab || 'hanafi'}
              onChange={e =>
                setInput(prev => ({ ...prev, madhhab: e.target.value as MadhhabCode }))
              }
              className="rounded-lg border border-[var(--accent)]/60 bg-[var(--surface)] px-2.5 py-1.5 text-xs font-bold text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            >
              {(['hanafi', 'shafii', 'maliki', 'hanbali'] as MadhhabCode[]).map(m => (
                <option key={m} value={m}>
                  {lang === 'bn' ? MIRATH_MADHHAB_META[m].nameBn : MIRATH_MADHHAB_META[m].nameUr}
                </option>
              ))}
            </select>
          </div>

          <span className="text-[11px] text-[var(--ink-muted)]">
            {lang === 'bn' ? 'নমুনা:' : 'مثالیں:'}
          </span>
          <button
            type="button"
            onClick={() => applyPreset('umariyyatayn')}
            className="px-2.5 py-1.5 rounded-md border border-[var(--hairline)] bg-[var(--surface)] text-[11px] text-[var(--ink)] hover:border-[var(--accent)]"
          >
            {lang === 'bn' ? 'উমারিয়্যাতাইন' : 'عمریتان'}
          </button>
          <button
            type="button"
            onClick={() => applyPreset('minbariyyah')}
            className="px-2.5 py-1.5 rounded-md border border-[var(--hairline)] bg-[var(--surface)] text-[11px] text-[var(--ink)] hover:border-[var(--accent)]"
          >
            {lang === 'bn' ? 'মিনবারিয়্যাহ (২৭)' : 'منبریہ (27)'}
          </button>
          <button
            type="button"
            onClick={() => applyPreset('akdariyyah')}
            className="px-2.5 py-1.5 rounded-md border border-[var(--hairline)] bg-[var(--surface)] text-[11px] text-[var(--ink)] hover:border-[var(--accent)]"
          >
            {lang === 'bn' ? 'আকদারিয়্যাহ' : 'اکدریہ'}
          </button>
          <button
            type="button"
            onClick={() => applyPreset('mushtaraka')}
            className="px-2.5 py-1.5 rounded-md border border-[var(--hairline)] bg-[var(--surface)] text-[11px] text-[var(--ink)] hover:border-[var(--accent)]"
          >
            {lang === 'bn' ? 'হিমারিয়্যাহ / মুশতারাকা' : 'حماریہ / مشترکہ'}
          </button>
          <button
            type="button"
            onClick={() => applyPreset('radd_wife')}
            className="px-2.5 py-1.5 rounded-md border border-[var(--hairline)] bg-[var(--surface)] text-[11px] text-[var(--ink)] hover:border-[var(--accent)]"
          >
            {lang === 'bn' ? 'রদ্দ (স্ত্রীসহ)' : 'رّد'}
          </button>
          <button
            type="button"
            onClick={() => {
              setInput(prev => ({ ...DEFAULT_MIRATH_INPUT, madhhab: prev.madhhab || 'hanafi' }));
              setEstateValue('');
              setFuneralAndDebts('');
              setBequestPct('');
            }}
            className="px-2.5 py-1.5 rounded-md border border-[var(--hairline)] text-[11px] text-[var(--ink-muted)] hover:text-[var(--ink)] flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" />
            <span>{lang === 'bn' ? 'রিসেট' : 'صاف کریں'}</span>
          </button>
        </div>
      </div>

      {/* Active Madhhab Fara'id Note */}
      {(() => {
        const m = (input.madhhab || 'hanafi') as MadhhabCode;
        const meta = MIRATH_MADHHAB_META[m];
        return (
          <div className="rounded-xl border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-4 py-3 text-xs text-[var(--ink)]">
            <strong className="text-[var(--accent)]">
              {lang === 'bn' ? meta.nameBn : meta.nameUr}:
            </strong>{' '}
            {lang === 'bn' ? meta.dadaRuleBn : meta.dadaRuleUr}
          </div>
        );
      })()}

      {/* SECTION 1: ESTATE / REGIONAL AGRICULTURAL LAND */}
      {mode === 'value' ? (
        <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-5 space-y-2">
          <label className="block text-xs font-bold text-[var(--accent)]">
            {lang === 'bn'
              ? 'নিট পরিত্যক্ত সম্পত্তির মূল্য (দাফন-কাফন, ঋণ ও বৈধ অসিয়ত বাদ দিয়ে)'
              : 'خالص قابلِ تقسیم ترکہ کی مالیت (تجہیز و تکفین، قرض اور جائز وصیت نکال کر)'}
          </label>
          <input
            type="number"
            min="0"
            step="any"
            value={estateValue}
            onChange={e => setEstateValue(e.target.value)}
            placeholder="0"
            className="w-full sm:max-w-md font-num rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] px-3.5 py-2.5 text-sm font-bold text-[var(--ink)] outline-none focus:border-[var(--accent)]"
          />
        </div>
      ) : (
        <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-5 space-y-5">
          <div>
            <h3 className="text-base font-bold text-[var(--accent)]">
              {lang === 'bn'
                ? 'অঞ্চল ও জমির পরিমাপ (ভারত, পাকিস্তান ও বাংলাদেশ)'
                : 'ملک / علاقے کا انتخاب اور کاشتکاری زمین کی اکائیاں'}
            </h3>
            <p className="text-xs text-[var(--ink-muted)] mt-1">
              {lang === 'bn'
                ? 'দাম নির্ধারণ না করেই জমি (বিঘা/কাঠা/শতক/কানি/মারলা/হেক্টর), স্বর্ণ, নগদ ও ফসল নিজের এলাকার মাপে বণ্টন করুন।'
                : 'قیمت لگائے بغیر کاشتکاری کی زمین، مکان، سونا، چاندی، فصل اور نقدی اپنے علاقے کے پیمانوں میں تقسیم کریں۔'}
            </p>
          </div>

          {/* Region + Area Breakdown Chain */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[var(--ink)] mb-1">
                {lang === 'bn' ? 'দেশ / অঞ্চলের মাপকাঠি' : 'ملک / علاقے کا پیمانہ منتخب کریں'}
              </label>
              <select
                value={region}
                onChange={e => handleRegionChange(e.target.value as RegionCode)}
                className="w-full rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] px-3 py-2.5 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              >
                <option value="in">
                  {lang === 'bn'
                    ? 'ভারত (হেক্টর, ইউপি বিঘা-বিসওয়া, বিহার ধুর, বাংলা, আসাম)'
                    : 'ہندوستان (یوپی پکّا/کچّا بیگھا، بہار، بنگال، آسام، ہیکٹر، گنٹھا)'}
                </option>
                <option value="bd">
                  {lang === 'bn'
                    ? 'বাংলাদেশ (৬৪ জেলা — শতক, কানি, পাখি, বিঘা, খতিয়ান হিস্যা)'
                    : 'بنگلہ دیش (64 اضلاع — شتک، کانی، گنڈہ، پاکھی، کھتیان حصّہ)'}
                </option>
                <option value="pk">
                  {lang === 'bn'
                    ? 'পাকিস্তান (একর, কানাল, মারলা ২৭২.২৫/২২৫, সিন্ধু গুন্ঠা)'
                    : 'پاکستان (ایکڑ، کنال، دیہی/شہری مرلہ، سندھ گنٹھا، مربع)'}
                </option>
                <option value="gen">
                  {lang === 'bn' ? 'সাধারণ (একর / হেক্টর / বর্গফুট)' : 'عمومی / بین الاقوامی (ایکڑ / ہیکٹر / مربع فٹ)'}
                </option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[var(--ink)] mb-1">
                {lang === 'bn' ? 'জমির ফলাফল যে ক্রমে দেখাবে' : 'زمین کے حصے کس ترتیب سے دکھائے جائیں؟'}
              </label>
              <select
                value={chainId}
                onChange={e => setChainId(e.target.value)}
                className="w-full rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] px-3 py-2.5 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              >
                {REGION_CHAINS[region].map(c => (
                  <option key={c.id} value={c.id}>
                    {lang === 'bn' ? c.labelBn : c.labelUr}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Sub-profile / District Selector */}
          {region !== 'gen' && (
            <div className="rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] p-3.5 space-y-2.5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {region === 'bd' && (
                  <div>
                    <label className="block text-[11px] font-bold text-[var(--accent)] mb-1">
                      {lang === 'bn' ? 'জেলা (বাংলাদেশ — ৬৪ জেলা)' : 'ضلع منتخب کریں (بنگلہ دیش کے 64 اضلاع)'}
                    </label>
                    <select
                      value={bdDistrict}
                      onChange={e => handleDistrictChange(e.target.value)}
                      className="w-full rounded-lg border border-[var(--hairline)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--ink)] outline-none"
                    >
                      <option value="">
                        {lang === 'bn' ? '— জেলা নির্বাচন করুন / আদর্শ মান —' : '— ضلع منتخب کریں / معیاری —'}
                      </option>
                      {bdDivisions.map(div => (
                        <optgroup key={div} label={div}>
                          {BD_DISTRICTS.filter(d => d.div === div).map(d => (
                            <option key={d.id} value={d.id}>
                              {lang === 'bn' ? d.bn : `${d.ur} (${d.en})`}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>
                )}

                <div className={region === 'bd' ? '' : 'md:col-span-2'}>
                  <label className="block text-[11px] font-bold text-[var(--accent)] mb-1">
                    {region === 'in'
                      ? lang === 'bn'
                        ? 'ভারতের রাজ্য ও স্থানীয় পরিমাপ প্রোফাইল'
                        : 'ہندوستان کی ریاست / علاقے کا مقامی پروفائل'
                      : region === 'pk'
                      ? lang === 'bn'
                        ? 'পাকিস্তানের অঞ্চল / মারলা সাইজ প্রোফাইল'
                        : 'پاکستان کا علاقائی / مرلہ پروفائل'
                      : lang === 'bn'
                      ? 'এককের প্রোফাইল'
                      : 'ضلع / علاقے کا پروفائل'}
                  </label>
                  <select
                    value={subProfileId}
                    onChange={e => handleProfileChange(e.target.value)}
                    className="w-full rounded-lg border border-[var(--hairline)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--ink)] outline-none"
                  >
                    {activeProfilesList.map(p => (
                      <option key={p.id} value={p.id}>
                        {lang === 'bn' ? p.nameBn : p.nameUr}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {activeProfile && (
                <div className="text-[11px] text-[var(--ink-muted)] space-y-1 leading-relaxed">
                  {Object.keys(activeProfile.unitOverridesSqFt).length > 0 && (
                    <div>
                      <span className="font-bold text-[var(--ink)]">
                        {lang === 'bn' ? 'প্রযুক্ত মান: ' : 'لاگو شدہ پیمانہ: '}
                      </span>
                      {Object.entries(activeProfile.unitOverridesSqFt)
                        .map(([uid, sqft]) => {
                          const u = allUnits.find(x => x.id === uid);
                          if (!u) return '';
                          const eff = effectiveFactorMap[uid] || sqft;
                          return `1 ${lang === 'bn' ? u.nameBn : u.nameUr} = ${Number(
                            eff.toFixed(2)
                          ).toLocaleString()} ${lang === 'bn' ? 'বর্গফুট' : 'مربع فٹ'}`;
                        })
                        .filter(Boolean)
                        .join(' · ')}
                    </div>
                  )}
                  {(lang === 'bn' ? activeProfile.conflictsBn : activeProfile.conflictsUr).map((c, idx) => (
                    <div key={idx} className="text-amber-400 flex items-start gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{c}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Assets Rows */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[var(--ink)]">
                {lang === 'bn' ? 'মৃতের পরিত্যক্ত সম্পত্তির তালিকা' : 'میت کے متروکہ اثاثہ جات درج کریں'}
              </span>
              {needsAssetValuation && (
                <span className="text-[11px] text-amber-400 font-bold">
                  {lang === 'bn'
                    ? 'ঋণ নগদ থেকে বেশি — অনুমানিক মূল্য দিন'
                    : 'قرض نقدی سے زیادہ ہے — غیر نقد اثاثے کی تخمینی قیمت درج کریں'}
                </span>
              )}
            </div>

            {assets.map(row => {
              const typ = ASSET_TYPES.find(t => t.id === row.type) || ASSET_TYPES[0];
              const allowedUnits = visibleUnitsForFams(typ.fams);
              return (
                <div
                  key={row.id}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] p-2.5"
                >
                  <select
                    value={row.type}
                    onChange={e => updateAssetRow(row.id, { type: e.target.value as AssetTypeId })}
                    className="sm:col-span-3 rounded-md border border-[var(--hairline)] bg-[var(--surface)] px-2.5 py-2 text-xs text-[var(--ink)] outline-none"
                  >
                    {ASSET_TYPES.map(t => (
                      <option key={t.id} value={t.id}>
                        {lang === 'bn' ? t.nameBn : t.nameUr}
                      </option>
                    ))}
                  </select>

                  <input
                    type="text"
                    value={row.label}
                    onChange={e => updateAssetRow(row.id, { label: e.target.value })}
                    placeholder={lang === 'bn' ? 'বিবরণ (যেমন: দাগ নং ১০২)' : 'نام / خسرہ یا داغ نمبر (اختیاری)'}
                    className="sm:col-span-3 rounded-md border border-[var(--hairline)] bg-[var(--surface)] px-2.5 py-2 text-xs text-[var(--ink)] outline-none"
                  />

                  <input
                    type="number"
                    min="0"
                    step="any"
                    value={row.qty || ''}
                    onChange={e => updateAssetRow(row.id, { qty: parsePos(e.target.value) })}
                    placeholder={lang === 'bn' ? 'পরিমাণ' : 'مقدار'}
                    className="sm:col-span-2 font-num rounded-md border border-[var(--hairline)] bg-[var(--surface)] px-2.5 py-2 text-xs font-bold text-[var(--ink)] outline-none"
                  />

                  <select
                    value={row.unitId}
                    onChange={e => updateAssetRow(row.id, { unitId: e.target.value })}
                    className="sm:col-span-3 rounded-md border border-[var(--hairline)] bg-[var(--surface)] px-2.5 py-2 text-xs text-[var(--ink)] outline-none"
                  >
                    {allowedUnits.map(u => (
                      <option key={u.id} value={u.id}>
                        {lang === 'bn' ? u.nameBn : u.nameUr}
                      </option>
                    ))}
                  </select>

                  <div className="sm:col-span-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => removeAssetRow(row.id)}
                      disabled={assets.length <= 1}
                      aria-label="Remove asset"
                      className="p-2 text-red-400 hover:text-red-300 disabled:opacity-30"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {row.type !== 'cash' && (
                    <div className="sm:col-span-12 flex flex-wrap items-center gap-2 pt-1 border-t border-[var(--hairline)]/60">
                      <span className="text-[11px] text-[var(--ink-muted)]">
                        {lang === 'bn'
                          ? 'আনুমানিক বাজারমূল্য (শুধু ঋণ নগদের চেয়ে বেশি হলে দরকার):'
                          : 'تخمینی قیمت (صرف تب ضروری جب قرض نقدی سے زیادہ ہو):'}
                      </span>
                      <input
                        type="number"
                        min="0"
                        step="any"
                        value={row.estimatedMoneyValue || ''}
                        onChange={e =>
                          updateAssetRow(row.id, { estimatedMoneyValue: parsePos(e.target.value) })
                        }
                        placeholder="0"
                        className="w-36 font-num rounded-md border border-[var(--hairline)] bg-[var(--surface)] px-2.5 py-1 text-xs text-[var(--ink)] outline-none"
                      />
                    </div>
                  )}
                </div>
              );
            })}

            <button
              type="button"
              onClick={addAssetRow}
              className="w-full py-2.5 rounded-lg border border-dashed border-[var(--accent)]/60 text-xs font-bold text-[var(--accent)] hover:bg-[var(--accent-soft)] flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>
                {lang === 'bn' ? 'আরও সম্পত্তি / জমি যোগ করুন' : 'مزید زمین یا اثاثہ شامل کریں'}
              </span>
            </button>
          </div>

          {/* Funeral/Debts & Wasiyyat */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[var(--hairline)]">
            <div>
              <label className="block text-xs font-bold text-[var(--ink)] mb-1">
                {lang === 'bn'
                  ? 'দাফন-কাফন খরচ ও ঋণ (টাকার অঙ্ক)'
                  : 'تجہیز و تکفین اور قرض کی کل رقم (مہر سمیت)'}
              </label>
              <input
                type="number"
                min="0"
                step="any"
                value={funeralAndDebts}
                onChange={e => setFuneralAndDebts(e.target.value)}
                placeholder="0"
                className="w-full font-num rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[var(--ink)] mb-1">
                {lang === 'bn'
                  ? 'বৈধ অসিয়ত (% — গাইরে ওয়ারিশের জন্য, সর্বোচ্চ ৩৩.৩৩%)'
                  : 'جائز وصیت (فیصد میں — غیر وارث کے لیے، زیادہ سے زیادہ 33.33%)'}
              </label>
              <input
                type="number"
                min="0"
                max="33.33"
                step="0.01"
                value={bequestPct}
                onChange={e => setBequestPct(e.target.value)}
                placeholder="0"
                className="w-full font-num rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              />
            </div>
          </div>

          {/* Editable Regional Unit Table */}
          <div className="border-t border-[var(--hairline)] pt-3">
            <button
              type="button"
              onClick={() => setShowUnitEditor(v => !v)}
              className="flex items-center gap-2 text-xs font-bold text-[var(--accent)]"
            >
              {showUnitEditor ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              <span>
                {lang === 'bn'
                  ? 'এককের মান সম্পাদনা বা নতুন একক যোগ করুন (আপনার ডিভাইসে সংরক্ষিত থাকবে)'
                  : 'اکائیوں کے مربع فٹ / وزن خود تبدیل کریں یا نئی مقامی اکائی شامل کریں'}
              </span>
            </button>

            {showUnitEditor && (
              <div className="mt-3 space-y-3 rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] p-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {visibleUnitsForFams(['area', 'weight']).map(u => {
                    const val = effectiveFactorMap[u.id] || u.f;
                    const isOverridden = u.id in unitOverrides;
                    return (
                      <div
                        key={u.id}
                        className="flex items-center justify-between gap-2 rounded border border-[var(--hairline)] bg-[var(--surface)] px-2.5 py-1.5 text-[11px]"
                      >
                        <span className="truncate text-[var(--ink)]">
                          1 {lang === 'bn' ? u.nameBn : u.nameUr}
                        </span>
                        <div className="flex items-center gap-1 shrink-0">
                          <input
                            type="number"
                            min="0"
                            step="any"
                            value={Number(val.toFixed(4))}
                            onChange={e => {
                              const nextVal = parsePos(e.target.value);
                              if (nextVal > 0) {
                                const next = { ...unitOverrides, [u.id]: nextVal };
                                setUnitOverrides(next);
                                persistStore(next, customUnits);
                              }
                            }}
                            className="w-20 font-num rounded border border-[var(--hairline)] bg-[var(--surface-alt)] px-1.5 py-1 text-[11px] text-[var(--ink)] text-right"
                          />
                          <span className="text-[10px] text-[var(--ink-muted)]">
                            {u.fam === 'area' ? 'ft²' : 'g'}
                          </span>
                          {isOverridden && (
                            <button
                              type="button"
                              onClick={() => {
                                const next = { ...unitOverrides };
                                delete next[u.id];
                                setUnitOverrides(next);
                                persistStore(next, customUnits);
                              }}
                              className="text-amber-400 text-[10px] px-1"
                              title="Reset"
                            >
                              ↺
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Add custom area unit */}
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--hairline)]">
                  <input
                    type="text"
                    value={newUnitName}
                    onChange={e => setNewUnitName(e.target.value)}
                    placeholder={lang === 'bn' ? 'নতুন এককের নাম (যেমন: স্থানীয় বিঘা)' : 'نئی مقامی اکائی کا نام'}
                    className="flex-1 min-w-[160px] rounded border border-[var(--hairline)] bg-[var(--surface)] px-2.5 py-1.5 text-xs text-[var(--ink)]"
                  />
                  <input
                    type="number"
                    min="0"
                    step="any"
                    value={newUnitSqFt}
                    onChange={e => setNewUnitSqFt(e.target.value)}
                    placeholder={lang === 'bn' ? 'মোট বর্গফুট' : 'مربع فٹ'}
                    className="w-28 font-num rounded border border-[var(--hairline)] bg-[var(--surface)] px-2.5 py-1.5 text-xs text-[var(--ink)]"
                  />
                  <button
                    type="button"
                    onClick={handleAddCustomUnit}
                    className="px-3 py-1.5 rounded bg-[var(--accent)] text-[#0A0F1D] text-xs font-bold"
                  >
                    {lang === 'bn' ? 'যোগ করুন' : 'شامل کریں'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SECTION 2: DECEASED GENDER & HEIRS SELECTION */}
      <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline)] pb-4">
          <div className="flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-[var(--accent)]" />
            <h3 className="text-base font-bold text-[var(--accent)]">
              {lang === 'bn' ? 'মৃত ব্যক্তি ও জীবিত ওয়ারিশদের নির্বাচন' : 'میت کی جنس اور موجود ورثاء کا انتخاب'}
            </h3>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-[var(--surface-alt)] border border-[var(--hairline)]">
            <button
              type="button"
              onClick={() => setGender('male')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${
                input.deceasedGender === 'male'
                  ? 'bg-[var(--accent)] text-[#0A0F1D]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {lang === 'bn' ? 'মৃত: পুরুষ (স্বামী)' : 'میت: مرد (شوہر فوت ہوئے)'}
            </button>
            <button
              type="button"
              onClick={() => setGender('female')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${
                input.deceasedGender === 'female'
                  ? 'bg-[var(--accent)] text-[#0A0F1D]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {lang === 'bn' ? 'মৃত: নারী (স্ত্রী)' : 'میت: عورت (بیوی فوت ہوئیں)'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {NEAR_KEYS.map(k => renderHeirCard(k))}
        </div>

        <div className="pt-2 border-t border-[var(--hairline)]">
          <button
            type="button"
            onClick={() => setShowDistant(v => !v)}
            className="flex items-center gap-2 text-xs font-bold text-[var(--accent)]"
          >
            {showDistant ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            <span>
              {lang === 'bn'
                ? 'দূরবর্তী ওয়ারিশ (আসাবায়ে বাইদা ও যাওয়িল আরহাম — ভাতিজা, চাচা, নাতি, খালা/মামা...)'
                : 'دور کے رشتہ دار (عصباتِ بعیدہ اور ذوی الارحام — بھتیجے، چچا، نواسا نواسی، خالہ ماموں، پھوپھی)'}
            </span>
          </button>

          {showDistant && (
            <div className="mt-3 space-y-4">
              <div className="space-y-2">
                <div className="text-[11px] font-bold text-[var(--ink-muted)]">
                  {lang === 'bn'
                    ? 'দূরবর্তী আসাবা (নিকটবর্তী আসাবা না থাকলে অবশিষ্ট পাবেন)'
                    : 'عصباتِ بعیدہ (صرف قریبی عصبہ نہ ہونے کی صورت میں)'}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {FAR_AGN_KEYS.map(k => renderHeirCard(k))}
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-[11px] font-bold text-[var(--ink-muted)]">
                  {lang === 'bn'
                    ? 'যাওয়িল আরহাম (কোনো আসাবা ও স্বামী/স্ত্রী ব্যতীত ফরযপ্রাপ্ত না থাকলে)'
                    : 'ذوی الارحام (صرف تب جب زوجین کے سوا کوئی ذوی الفروض یا عصبہ نہ ہو)'}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {FAR_DAR_KEYS.map(k => renderHeirCard(k))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* SECTION 3: SHARIAH CALCULATION OUTPUT */}
      {hasAnyHeir && (
        <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-5 space-y-5">
          {/* Summary Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline)] pb-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
                <span>{caseBadgeText()}</span>
                <span aria-hidden="true">·</span>
                <span className="font-num">
                  {lang === 'bn'
                    ? `আসল মাসআলা / তাসহীহ (মোট সিহাম): ${mirathResult.aslMasalah.toString()}`
                    : `اصل المسألة / کل سہام (تصحیح): ${mirathResult.aslMasalah.toString()}`}
                </span>
                {mirathResult.unassignedFrac.num > 0n && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-num text-amber-400 font-bold">
                      {lang === 'bn'
                        ? `অবশিষ্ট (রদ্দ/বায়তুল মাল): ${formatFrac(mirathResult.unassignedFrac)} (${mirathResult.unassignedPct.toFixed(2)}%)`
                        : `بقیہ غیر منقسم (ذوی الارحام/بیت المال): ${formatFrac(mirathResult.unassignedFrac)} (${mirathResult.unassignedPct.toFixed(2)}%)`}
                    </span>
                  </>
                )}
              </div>
              <h3 className="text-lg font-bold text-[var(--accent)] flex items-center gap-2">
                <Scale className="w-5 h-5" />
                <span>
                  {lang === 'bn'
                    ? 'শরয়ি মিরাস বণ্টনের চূড়ান্ত ফলাফল'
                    : 'شرعی تقسیمِ میراث کا حتمی نتیجہ'}
                </span>
              </h3>
            </div>
          </div>

          {/* Warnings from debt/wasiyyat */}
          {mode === 'assets' && partitionResult.warnings.length > 0 && (
            <div className="space-y-2">
              {partitionResult.warnings.map(w => (
                <div
                  key={w.id}
                  className={`rounded-lg border p-3 text-xs flex items-start gap-2 ${
                    w.severity === 'error'
                      ? 'border-red-500/40 bg-red-500/10 text-red-300'
                      : 'border-amber-500/40 bg-amber-500/10 text-amber-300'
                  }`}
                >
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{lang === 'bn' ? w.textBn : w.textUr}</span>
                </div>
              ))}
            </div>
          )}

          {/* Wasiyyat Section if applicable */}
          {mode === 'assets' && partitionResult.bequestAllocations.length > 0 && (
            <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3.5 space-y-2">
              <div className="text-xs font-bold text-amber-300">
                {lang === 'bn'
                  ? `বৈধ অসিয়ত (গাইরে ওয়ারিশ) — ${partitionResult.bequestPctApplied.toFixed(2)}%`
                  : `جائز وصیت (غیر وارث کے لیے) — ${partitionResult.bequestPctApplied.toFixed(2)}%`}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[var(--ink)]">
                {partitionResult.bequestAllocations.map(b => {
                  const u = allUnits.find(x => x.id === b.unitId);
                  return (
                    <div key={b.assetId}>
                      <span className="font-bold">{b.assetLabel}: </span>
                      <span className="font-num font-bold">
                        {b.amountInUnit.toLocaleString(undefined, { maximumFractionDigits: 4 })}{' '}
                        {u ? (lang === 'bn' ? u.nameBn : u.nameUr) : ''}
                      </span>
                      {b.chainText && (
                        <span className="text-[var(--accent)]"> ({b.chainText})</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Heirs Share Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="border-b border-[var(--hairline)] text-[var(--ink-muted)] text-right">
                  <th className="py-2.5 px-2">{lang === 'bn' ? 'ওয়ারিশ' : 'وارث'}</th>
                  <th className="py-2.5 px-2">{lang === 'bn' ? 'শরয়ি অবস্থা' : 'شرعی حیثیت'}</th>
                  <th className="py-2.5 px-2">{lang === 'bn' ? 'ভগ্নাংশ / সিহাম' : 'کسر / سہام'}</th>
                  <th className="py-2.5 px-2">{lang === 'bn' ? 'শতাংশ / হিস্যা' : 'فیصد / کھتیان حصّہ'}</th>
                  <th className="py-2.5 px-2">
                    {mode === 'value'
                      ? lang === 'bn'
                        ? 'প্রাপ্য অর্থ (মোট ও প্রতি জন)'
                        : 'ملنے والی رقم (مجموعی و فی کس)'
                      : lang === 'bn'
                      ? 'জমি ও সম্পত্তির অংশ (মোট ও প্রতি জন)'
                      : 'زمین و جائیداد کا حصہ (مجموعی و فی کس)'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--hairline)]">
                {mirathResult.aggregated.map(heir => {
                  const assetAlloc = partitionResult.heirAllocations.find(
                    a => a.heir.baseHeirId === heir.baseHeirId
                  );
                  const hissaGroup = fracToNumber(heir.totalGroupFrac);
                  const hissaEach = fracToNumber(heir.perPersonFrac);
                  const valGroup = estateNum * hissaGroup;
                  const valEach = estateNum * hissaEach;

                  return (
                    <tr key={heir.baseHeirId} className="align-top hover:bg-[var(--surface-alt)]/50">
                      <td className="py-3 px-2 font-bold text-[var(--ink)] whitespace-nowrap">
                        {lang === 'bn' ? heir.labelBn : heir.labelUr}
                        {heir.headCount > 1 && (
                          <span className="font-num text-[var(--accent)]"> × {heir.headCount}</span>
                        )}
                      </td>
                      <td className="py-3 px-2 text-[var(--ink-muted)] min-w-[140px]">
                        {(lang === 'bn' ? heir.rolesBn : heir.rolesUr).join(' + ')}
                      </td>
                      <td className="py-3 px-2 font-num text-[var(--ink)] whitespace-nowrap">
                        <div className="font-bold text-[var(--accent)]">
                          {formatFrac(heir.totalGroupFrac)}
                        </div>
                        <div className="text-[11px] text-[var(--ink-muted)]">
                          {heir.sihamGroup.toString()} / {mirathResult.aslMasalah.toString()}{' '}
                          {lang === 'bn' ? 'সিহাম' : 'سہام'}
                        </div>
                        {heir.headCount > 1 && (
                          <div className="text-[11px] text-[var(--emerald-ink)]">
                            {lang === 'bn' ? 'প্রতি জন:' : 'فی کس:'}{' '}
                            {formatFrac(heir.perPersonFrac)} ({heir.sihamEach.toString()}/
                            {mirathResult.aslMasalah.toString()})
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-2 font-num text-[var(--ink)] whitespace-nowrap">
                        <div className="font-bold">{heir.totalGroupPct.toFixed(2)}%</div>
                        <div className="text-[11px] text-[var(--ink-muted)]">
                          {lang === 'bn' ? 'হিস্যা:' : 'کھتیان:'} {hissaGroup.toFixed(4)}
                        </div>
                        {heir.headCount > 1 && (
                          <div className="text-[11px] text-[var(--emerald-ink)]">
                            {lang === 'bn' ? 'প্রতি জন:' : 'فی کس:'} {heir.perPersonPct.toFixed(2)}% (
                            {hissaEach.toFixed(4)})
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-2 text-[var(--ink)] min-w-[230px]">
                        {mode === 'value' ? (
                          estateNum > 0 ? (
                            <div className="space-y-0.5 font-num">
                              <div className="font-bold text-sm text-[var(--accent)]">
                                {valGroup.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                              </div>
                              {heir.headCount > 1 && (
                                <div className="text-[11px] text-[var(--emerald-ink)]">
                                  {lang === 'bn' ? 'প্রতি জন:' : 'فی کس:'}{' '}
                                  {valEach.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                                </div>
                              )}
                            </div>
                          ) : (
                            <span className="text-[11px] text-[var(--ink-muted)]">
                              {lang === 'bn' ? 'উপরে মোট টাকা লিখুন' : 'اوپر کل رقم درج کریں'}
                            </span>
                          )
                        ) : assetAlloc && assetAlloc.items.length > 0 ? (
                          <div className="space-y-2">
                            {assetAlloc.items.map(item => {
                              const u = allUnits.find(x => x.id === item.unitId);
                              const uName = u ? (lang === 'bn' ? u.nameBn : u.nameUr) : '';
                              return (
                                <div key={item.assetId} className="space-y-0.5">
                                  <div className="font-bold text-[11px] text-[var(--ink-muted)]">
                                    {item.assetLabel}:
                                  </div>
                                  <div className="font-num font-bold text-[var(--accent)]">
                                    {item.groupAmountInUnit.toLocaleString(undefined, {
                                      maximumFractionDigits: 4,
                                    })}{' '}
                                    {uName}
                                    {item.groupChainText && (
                                      <span className="font-normal text-[var(--ink)]">
                                        {' '}
                                        ({item.groupChainText})
                                      </span>
                                    )}
                                  </div>
                                  {heir.headCount > 1 && (
                                    <div className="font-num text-[11px] text-[var(--emerald-ink)]">
                                      {lang === 'bn' ? 'প্রতি জন:' : 'فی کس:'}{' '}
                                      {item.eachAmountInUnit.toLocaleString(undefined, {
                                        maximumFractionDigits: 4,
                                      })}{' '}
                                      {uName}
                                      {item.eachChainText && ` (${item.eachChainText})`}
                                    </div>
                                  )}
                                  {!item.divisible && (
                                    <div className="text-[10px] text-amber-400">
                                      {lang === 'bn'
                                        ? 'বাস্তবে ভাগ করা সম্ভব না হলে বিক্রি করে মূল্য বণ্টন বা আপোষে সমন্বয় করুন।'
                                        : 'اگر عینی تقسیم ممکن نہ ہو تو بیچ کر قیمت یا باہمی رضامندی سے متبادل طے کریں۔'}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        ) : (
                          <span className="text-[11px] text-[var(--ink-muted)]">
                            {lang === 'bn'
                              ? 'উপরে জমি বা সম্পদের পরিমাণ লিখুন'
                              : 'اوپر زمین یا اثاثے کی مقدار درج کریں'}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Excluded Heirs */}
          {mirathResult.excluded.length > 0 && (
            <div className="rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] p-3.5 space-y-1.5 text-xs">
              <div className="font-bold text-[var(--ink)]">
                {lang === 'bn' ? 'বঞ্চিত (মাহজুব) ওয়ারিশ ও কারণ:' : 'محروم (محجوب) ورثاء اور شرعی وجہ:'}
              </div>
              <ul className="list-disc ms-5 space-y-1 text-[var(--ink-muted)]">
                {mirathResult.excluded.map(ex => (
                  <li key={ex.heirId}>
                    <strong className="text-[var(--ink)]">
                      {lang === 'bn' ? ex.labelBn : ex.labelUr}:
                    </strong>{' '}
                    {lang === 'bn' ? ex.reasonBn : ex.reasonUr}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Notes */}
          {mirathResult.notes.length > 0 && (
            <div className="space-y-1.5">
              {mirathResult.notes.map(n => (
                <div
                  key={n.id}
                  className="rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] p-3 text-xs text-[var(--ink)] flex items-start gap-2"
                >
                  <Info className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                  <span>{lang === 'bn' ? n.textBn : n.textUr}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SECTION 4: COUNTRY LAW & AGRICULTURAL REVENUE OVERLAY (SEPARATE FROM SHARIAH) */}
      <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Landmark className="w-4 h-4 text-[var(--accent)]" />
            <h3 className="text-sm font-bold text-[var(--accent)]">
              {lang === 'bn'
                ? 'সরকারি ভূমি আইন ও নামজারি গাইড (শরয়ি হিসাব থেকে পৃথক)'
                : 'ملکی سرکاری قانون و محکمہ مال کی رہنمائی (شرعی حصوں سے الگ)'}
            </h3>
          </div>
          <select
            value={lawCountry}
            onChange={e => setLawCountry(e.target.value as LawCountryCode)}
            className="rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] px-3 py-1.5 text-xs text-[var(--ink)] outline-none"
          >
            <option value="">{lang === 'bn' ? '— দেশ নির্বাচন নেই —' : '— کوئی ملک منتخب نہیں —'}</option>
            <option value="IN">{lang === 'bn' ? 'ভারত (India)' : 'ہندوستان (India)'}</option>
            <option value="PK">{lang === 'bn' ? 'পাকিস্তান (Pakistan)' : 'پاکستان (Pakistan)'}</option>
            <option value="BD">{lang === 'bn' ? 'বাংলাদেশ (Bangladesh)' : 'بنگلہ دیش (Bangladesh)'}</option>
            <option value="AE">{lang === 'bn' ? 'সংযুক্ত আরব আমিরাত (UAE)' : 'متحدہ عرب امارات (UAE)'}</option>
          </select>
        </div>

        {lawCountry && (
          <div className="space-y-3 text-xs">
            {filteredLaws.map(item => {
              const highlighted =
                (item.triggerOnOrphanGrandchild && hasOrphanGrandchild) ||
                (item.triggerOnLandAsset && hasLandInAssets);
              return (
                <div
                  key={item.id}
                  className={`rounded-lg border p-3.5 space-y-1.5 ${
                    highlighted
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                      : 'border-[var(--hairline)] bg-[var(--surface-alt)]'
                  }`}
                >
                  <div className="font-bold text-[var(--ink)] flex flex-wrap items-center gap-2">
                    <span>{lang === 'bn' ? item.titleBn : item.titleUr}</span>
                    {highlighted && (
                      <span className="text-[11px] text-[var(--accent)]">
                        · {lang === 'bn' ? 'আপনার বিষয়ের সাথে প্রাসঙ্গিক' : 'آپ کے کیس سے متعلق'}
                      </span>
                    )}
                  </div>
                  <p className="text-[var(--ink-muted)] leading-relaxed">
                    {lang === 'bn' ? item.textBn : item.textUr}
                  </p>
                  {item.sources.length > 0 && (
                    <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px]">
                      {item.sources.map(src => (
                        <a
                          key={src.url}
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--accent)] hover:underline inline-flex items-center gap-1"
                        >
                          <span>{src.label}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <p className="text-[11px] italic text-[var(--ink-muted)]">
              {lang === 'bn'
                ? 'নোট: এই আইনি তথ্য কেবল সচেতনতার জন্য, এটি উপরের শরয়ি ফারায়েজ হিসাব পরিবর্তন করে না। যেকোনো চূড়ান্ত আইনি পদক্ষেপে স্থানীয় আইনজীবী ও মুফতির পরামর্শ নিন।'
                : 'تنبیہ: یہ قانونی رہنمائی اوپر کے شرعی حصوں کو نہیں بدلتی؛ کاغذی کارروائی کے لیے متعلقہ علاقے کے وکیل اور شرعی فتویٰ کے لیے مستند مفتی سے تصدیق ضرور کروائیں۔'}
            </p>
          </div>
        )}
      </div>

      {/* SECTION 5: مسائلِ میراث اور استعمال کا طریقہ */}
      <section className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline)] pb-3">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[var(--accent)]" />
            <h3 className="text-base sm:text-lg font-bold text-[var(--accent)]">
              {lang === 'bn'
                ? 'মাসাইলে মিরাস, শরয়ি ও রাষ্ট্রীয় বিধান এবং ক্যালকুলেটর ব্যবহারবিধি'
                : 'مسائلِ میراث اور کیلکولیٹر استعمال کرنے کا طریقہ'}
            </h3>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="flex flex-wrap gap-1.5">
          {MIRATH_GUIDE_TOPICS.map(t => (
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
                  <th className="py-2.5 px-2">{lang === 'bn' ? 'দাদা ও ভাইবোন' : 'دادا اور بھائی بہن'}</th>
                  <th className="py-2.5 px-2">{lang === 'bn' ? 'হিমারিয়্যাহ / মুশতারাকা' : 'مسئلۂ حماریہ / مشترکہ'}</th>
                  <th className="py-2.5 px-2">{lang === 'bn' ? 'পিতার সাথে দাদী' : 'والد کے ساتھ دادی'}</th>
                  <th className="py-2.5 px-2">{lang === 'bn' ? 'রদ্দ ও যাওয়িল আরহাম' : 'رّد اور ذوی الارحام'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--hairline)]">
                {(['hanafi', 'shafii', 'maliki', 'hanbali'] as MadhhabCode[]).map(m => {
                  const meta = MIRATH_MADHHAB_META[m];
                  return (
                    <tr
                      key={m}
                      className={m === (input.madhhab || 'hanafi') ? 'bg-[var(--accent-soft)]' : ''}
                    >
                      <td className="py-2.5 px-2 font-bold text-[var(--ink)] whitespace-nowrap">
                        {lang === 'bn' ? meta.nameBn : meta.nameUr}
                      </td>
                      <td className="py-2.5 px-2 text-[var(--ink-muted)]">
                        {lang === 'bn' ? meta.dadaRuleBn : meta.dadaRuleUr}
                      </td>
                      <td className="py-2.5 px-2 text-[var(--ink-muted)]">
                        {lang === 'bn' ? meta.himariyyahRuleBn : meta.himariyyahRuleUr}
                      </td>
                      <td className="py-2.5 px-2 text-[var(--ink-muted)]">
                        {lang === 'bn' ? meta.dadiRuleBn : meta.dadiRuleUr}
                      </td>
                      <td className="py-2.5 px-2 text-[var(--ink-muted)]">
                        {lang === 'bn' ? meta.raddRuleBn : meta.raddRuleUr}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="space-y-4">
            {MIRATH_GUIDE_TOPICS.find(t => t.id === activeGuideTab)?.blocks.map((blk, bi) => (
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
