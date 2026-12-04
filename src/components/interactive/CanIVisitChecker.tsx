'use client';

import { useEffect, useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, CircleAlert, CircleX, RotateCcw } from 'lucide-react';
import { useSite } from '@/components/layout/Providers';
import { Button } from '@/components/ui/Button';
import { Badge, type Tone } from '@/components/ui/Badge';
import { Select } from '@/components/ui/Input';
import { ADVISORIES_AR } from '@/lib/arContent';
import { cn, logistics } from '@/lib/utils';

type Verdict = 'go' | 'caution' | 'stop';
type Route = 'coast' | 'nafusa' | 'east' | 'sahara';

const ROUTES: { id: Route; en: string; ar: string; detailEn: string; detailAr: string; tier: 'A' | 'B' }[] = [
  { id: 'coast', en: 'Tripoli, Sabratha & Leptis Magna', ar: 'طرابلس وصبراتة ولبدة الكبرى', detailEn: 'Coastal corridor, 4–5 days', detailAr: 'الممر الساحلي، 4–5 أيام', tier: 'A' },
  { id: 'nafusa', en: 'Nafusa Mountains & Ghadames', ar: 'جبل نفوسة وغدامس', detailEn: 'Ghadames needs desert permits', detailAr: 'غدامس تتطلب تصاريح صحراوية', tier: 'B' },
  { id: 'east', en: 'Cyrene, Apollonia & the Green Mountain', ar: 'شحات وسوسة والجبل الأخضر', detailEn: 'Fly into Benghazi', detailAr: 'الوصول عبر مطار بنغازي', tier: 'A' },
  { id: 'sahara', en: 'Acacus, Ubari lakes & Fezzan', ar: 'أكاكوس وبحيرات أوباري وفزان', detailEn: 'Full expedition, 8+ days', detailAr: 'رحلة صحراوية كاملة، 8+ أيام', tier: 'B' },
];

const LEAD = [
  { id: 'lt2', en: 'Less than 2 weeks', ar: 'أقل من أسبوعين', weeks: 1 },
  { id: '2to4', en: '2–4 weeks', ar: 'من أسبوعين إلى 4 أسابيع', weeks: 3 },
  { id: '4to6', en: '4–6 weeks', ar: 'من 4 إلى 6 أسابيع', weeks: 5 },
  { id: '6plus', en: 'More than 6 weeks', ar: 'أكثر من 6 أسابيع', weeks: 8 },
];

const focusOnMount = (el: HTMLElement | null) => el?.focus();

const STEPS = [
  { en: 'Passport', ar: 'الجواز' },
  { en: 'Visa path', ar: 'التأشيرة' },
  { en: 'Itinerary', ar: 'المسار' },
  { en: 'Operator', ar: 'المنظم' },
] as const;

const VERDICT: Record<Verdict, { tone: Tone; en: string; ar: string; Icon: typeof Check }> = {
  go: { tone: 'open', en: 'Ready', ar: 'جاهز', Icon: Check },
  caution: { tone: 'permit', en: 'Needs attention', ar: 'يحتاج انتباهاً', Icon: CircleAlert },
  stop: { tone: 'closed', en: 'Blocked', ar: 'غير متاح حالياً', Icon: CircleX },
};

function Choice({
  checked,
  onChange,
  type = 'radio',
  name,
  children,
}: {
  checked: boolean;
  onChange: () => void;
  type?: 'radio' | 'checkbox';
  name: string;
  children: React.ReactNode;
}) {
  return (
    <label
      className={cn(
        'flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors',
        checked ? 'border-sea bg-sea-soft/60' : 'border-line bg-white hover:border-line-strong',
      )}
    >
      <input type={type} name={name} checked={checked} onChange={onChange} className="mt-1 size-4 accent-[#104068]" />
      <span className="text-sm leading-relaxed">{children}</span>
    </label>
  );
}

export default function CanIVisitChecker() {
  const { lang } = useSite();
  const isAr = lang === 'ar';
  const uid = useId();
  const [step, setStep] = useState(0);
  const [passportId, setPassportId] = useState('');
  const [validity, setValidity] = useState<'yes' | 'no' | ''>('');
  const [stamps, setStamps] = useState<'yes' | 'no' | ''>('');
  const [lead, setLead] = useState('');
  const [routes, setRoutes] = useState<Route[]>([]);
  const [checks, setChecks] = useState<number[]>([]);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get('passport');
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (p && logistics.passports.some((x) => x.id === p)) setPassportId(p);
  }, []);

  const passport = logistics.passports.find((p) => p.id === passportId);
  const advisory = logistics.advisories.find((a) => a.id === passport?.advisory);
  const advAr = advisory ? ADVISORIES_AR[advisory.id] : null;
  const leadWeeks = LEAD.find((l) => l.id === lead)?.weeks ?? 0;
  const hasSahara = routes.some((r) => ROUTES.find((x) => x.id === r)?.tier === 'B');
  const total = logistics.operatorChecklist.length;

  const results: { title: string; verdict: Verdict; body: string }[] = [
    {
      title: isAr ? 'جواز السفر' : 'Passport',
      verdict: passport?.blocked || validity === 'no' ? 'stop' : stamps === 'yes' ? 'caution' : 'go',
      body: passport?.blocked
        ? isAr
          ? 'الدخول غير متاح بهذا الجواز وفق القوانين الليبية الحالية.'
          : passport.note
        : validity === 'no'
          ? isAr
            ? 'جدد جوازك أولاً: تحتاج لصلاحية لا تقل عن 6 أشهر بعد تاريخ الوصول.'
            : 'Renew first: you need at least 6 months of validity beyond your arrival date.'
          : stamps === 'yes'
            ? isAr
              ? 'الأختام أو الإشارات الإسرائيلية تؤدي لرفض الدخول. يتقدم المسافرون عادة بجواز سفر جديد.'
              : 'Israeli stamps or entry marks may lead to refusal. Many travellers apply on a fresh passport.'
            : isAr
              ? 'صلاحية الجواز والأختام مناسبة.'
              : 'Validity and stamps look fine.',
    },
    {
      title: isAr ? 'توقيت التأشيرة' : 'Visa path',
      verdict: leadWeeks >= 4 ? 'go' : leadWeeks >= 2 ? 'caution' : 'stop',
      body:
        leadWeeks >= 4
          ? isAr
            ? 'الوقت كافٍ لكفالة المنظم واستخراج خطاب الدعوة والتأشيرة الإلكترونية.'
            : 'Enough time for operator sponsorship, the LOI and the e-Visa.'
          : leadWeeks >= 2
            ? isAr
              ? 'الوقت ضيق نسبياً؛ قد تصدر التأشيرة خلال أيام أو أسابيع. احجز تذاكر قابلة للتعديل.'
              : 'Tight. Some e-Visas clear in days, others take weeks. Book changeable flights.'
            : isAr
              ? 'المدة قصيرة جداً للتخطيط المضمون؛ أجّل موعد الرحلة قليلاً.'
              : 'Too short to plan on. Move your dates or treat any approval as a bonus.',
    },
    {
      title: isAr ? 'خط السير' : 'Itinerary',
      verdict: routes.length === 0 ? 'caution' : hasSahara && leadWeeks < 6 ? 'caution' : 'go',
      body:
        routes.length === 0
          ? isAr
            ? 'اختر إقليماً واحداً على الأقل.'
            : 'Pick at least one region.'
          : hasSahara
            ? isAr
              ? `مسارات الصحراء تتطلب تصاريح إضافية وقافلة دفع رباعي.${leadWeeks < 6 ? ' يُفضل الترتيب قبل 6+ أسابيع.' : ''} أفضل موسم من أكتوبر إلى مارس.`
              : `Desert routes add permits and a convoy.${leadWeeks < 6 ? ' Allow 6+ weeks.' : ''} Best season is October–March.`
            : isAr
              ? 'الممر الساحلي والجبل مناسبان جداً للزيارة الأولى. خصص 5–8 أيام.'
              : 'Coastal and mountain corridors suit a first trip. Plan 5–8 days.',
    },
    {
      title: isAr ? 'منظم الرحلات' : 'Operator',
      verdict: checks.length === total ? 'go' : checks.length >= total - 2 ? 'caution' : 'stop',
      body:
        checks.length === total
          ? isAr
            ? 'منظم رحلاتك يستوفي جميع معايير التحقق.'
            : 'Your operator meets every check on our list.'
          : isAr
            ? `تبقى ${total - checks.length} من أصل ${total} نقاط دون تأكيد. لا تدفع عربوناً قبل الحصول على إجابات مكتوبة.`
            : `${total - checks.length} of ${total} checks still open. Don't pay a deposit until they're answered in writing.`,
    },
  ];

  const canNext = [
    !!passport && (passport.blocked || (!!validity && !!stamps)),
    !!lead,
    routes.length > 0,
    true,
  ][step];

  const reset = () => {
    setStep(0);
    setPassportId('');
    setValidity('');
    setStamps('');
    setLead('');
    setRoutes([]);
    setChecks([]);
  };

  const done = step === STEPS.length;

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-ground shadow-card sm:rounded-3xl">
      <ol className="grid grid-cols-4 border-b border-line bg-white" aria-label={isAr ? 'الخطوات' : 'Steps'}>
        {STEPS.map((s, i) => (
          <li key={s.en}>
            <button
              type="button"
              onClick={() => i < step && setStep(i)}
              disabled={i > step}
              aria-current={i === step ? 'step' : undefined}
              className={cn(
                'flex w-full flex-col items-start gap-1 px-3 py-3 text-start sm:px-5 sm:py-4',
                i === step ? 'text-sea' : i < step || done ? 'text-ink' : 'text-muted',
              )}
            >
              <span
                className={cn(
                  'h-1 w-full rounded-full',
                  i < step || done ? 'bg-sea' : i === step ? 'bg-sea/40' : 'bg-line',
                )}
                aria-hidden
              />
              <span className="text-[11px] font-bold">
                <span className="tabular-nums">{i + 1}</span>
                <span className="hidden sm:inline"> · {isAr ? s.ar : s.en}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>

      <div className="p-5 sm:p-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.25 }}
          >
            {step === 0 && (
              <fieldset className="space-y-6">
                <legend className="font-display text-2xl font-extrabold text-ink">
                  {isAr ? 'ما جواز السفر الذي تسافر به؟' : 'Which passport are you travelling on?'}
                </legend>
                <Select
                  aria-label="Passport"
                  value={passportId}
                  onChange={(e) => setPassportId(e.target.value)}
                  className="max-w-md"
                >
                  <option value="">{isAr ? 'اختر جواز سفرك…' : 'Choose a passport…'}</option>
                  {logistics.passports.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </Select>
                {passport && (
                  <div
                    className={cn(
                      'rounded-xl p-4 text-sm leading-relaxed',
                      passport.blocked ? 'bg-closed-soft text-closed' : 'bg-card',
                    )}
                  >
                    {advisory && (
                      <p className="font-semibold">
                        {isAr && advAr ? `${advAr.issuer}: ${advAr.rating}` : `${advisory.issuer}: ${advisory.rating}`}
                      </p>
                    )}
                    <p className={cn(advisory && 'mt-1')}>
                      {isAr
                        ? passport.blocked
                          ? 'الدخول غير متاح بهذا الجواز.'
                          : 'التأشيرة السياحية تتطلب كفالة منظم ليبي مرخص وخطاب دعوة.'
                        : passport.note}
                    </p>
                  </div>
                )}
                {passport && !passport.blocked && (
                  <div className="grid gap-6 sm:grid-cols-2">
                    <fieldset className="space-y-2">
                      <legend className="mb-2 text-sm font-semibold">
                        {isAr ? 'هل صلاحية جوازك تزيد عن 6 أشهر عند الوصول؟' : 'More than 6 months of validity on arrival?'}
                      </legend>
                      {(['yes', 'no'] as const).map((v) => (
                        <Choice key={v} name={`${uid}-val`} checked={validity === v} onChange={() => setValidity(v)}>
                          {v === 'yes' ? (isAr ? 'نعم' : 'Yes') : isAr ? 'لا، أو غير متأكد' : 'No, or not sure'}
                        </Choice>
                      ))}
                    </fieldset>
                    <fieldset className="space-y-2">
                      <legend className="mb-2 text-sm font-semibold">
                        {isAr ? 'هل يحتوي جوازك على أختام أو تأشيرات إسرائيلية؟' : 'Any Israeli stamps or entry marks?'}
                      </legend>
                      {(['no', 'yes'] as const).map((v) => (
                        <Choice key={v} name={`${uid}-stamp`} checked={stamps === v} onChange={() => setStamps(v)}>
                          {v === 'no' ? (isAr ? 'لا' : 'No') : isAr ? 'نعم' : 'Yes'}
                        </Choice>
                      ))}
                    </fieldset>
                  </div>
                )}
              </fieldset>
            )}

            {step === 1 && (
              <fieldset className="space-y-6">
                <legend className="font-display text-2xl font-extrabold text-ink">
                  {isAr ? 'كم يتبقى حتى موعد سفرك المخطط؟' : 'How long until you want to fly?'}
                </legend>
                <p className="max-w-2xl text-sm leading-relaxed text-muted">
                  {isAr ? (
                    <>
                      تتطلب التأشيرة السياحية كفالة منظم ليبي مرخص لاستخراج الموافقة وخطاب الدعوة، ثم تصدر عبر{' '}
                      <a href={logistics.visa.portal} target="_blank" rel="noopener noreferrer" className="font-semibold text-sea underline">
                        evisa.gov.ly
                      </a>
                      .
                    </>
                  ) : (
                    <>
                      Tourist visas are sponsored: a licensed operator requests security clearance, issues your Letter of
                      Invitation, then the e-Visa is issued via{' '}
                      <a href={logistics.visa.portal} target="_blank" rel="noopener noreferrer" className="font-semibold text-sea underline">
                        evisa.gov.ly
                      </a>
                      .
                    </>
                  )}
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {LEAD.map((l) => (
                    <Choice key={l.id} name={`${uid}-lead`} checked={lead === l.id} onChange={() => setLead(l.id)}>
                      {isAr ? l.ar : l.en}
                    </Choice>
                  ))}
                </div>
              </fieldset>
            )}

            {step === 2 && (
              <fieldset className="space-y-6">
                <legend className="font-display text-2xl font-extrabold text-ink">
                  {isAr ? 'إلى أين ترغب بالذهاب في ليبيا؟' : 'Where do you want to go?'}
                </legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {ROUTES.map((r) => (
                    <Choice
                      key={r.id}
                      type="checkbox"
                      name={`${uid}-route`}
                      checked={routes.includes(r.id)}
                      onChange={() => setRoutes((x) => (x.includes(r.id) ? x.filter((y) => y !== r.id) : [...x, r.id]))}
                    >
                      <span className="flex flex-wrap items-center gap-2 font-semibold">
                        {isAr ? r.ar : r.en}
                        <Badge tone={r.tier === 'A' ? 'open' : 'permit'}>
                          {r.tier === 'A' ? (isAr ? 'الممر أ' : 'Corridor A') : isAr ? 'الممر ب' : 'Corridor B'}
                        </Badge>
                      </span>
                      <span className="mt-0.5 block text-muted">{isAr ? r.detailAr : r.detailEn}</span>
                    </Choice>
                  ))}
                </div>
              </fieldset>
            )}

            {step === 3 && (
              <fieldset className="space-y-6">
                <legend className="font-display text-2xl font-extrabold text-ink">
                  {isAr ? 'هل يستوفي منظم رحلاتك هذه الضوابط؟' : 'Does your operator pass these checks?'}
                </legend>
                <p className="max-w-2xl text-sm leading-relaxed text-muted">
                  {isAr
                    ? 'نحن لا نروّج لشركات سياحية بعينها؛ اطلب من منظمك تأكيد هذه النقاط كتابياً قبل دفع أي عربون.'
                    : "We don't list or rank operators. Ask yours for each of these in writing before you pay."}
                </p>
                <div className="grid gap-2">
                  {logistics.operatorChecklist.map((c, i) => (
                    <Choice
                      key={c}
                      type="checkbox"
                      name={`${uid}-op`}
                      checked={checks.includes(i)}
                      onChange={() => setChecks((x) => (x.includes(i) ? x.filter((y) => y !== i) : [...x, i]))}
                    >
                      {c}
                    </Choice>
                  ))}
                </div>
              </fieldset>
            )}

            {done && (
              <div>
                <h3 ref={focusOnMount} tabIndex={-1} className="font-display text-2xl font-extrabold text-ink outline-none">
                  {isAr ? 'نتيجة التحقق' : 'Your results'}
                </h3>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {results.map((r) => {
                    const v = VERDICT[r.verdict];
                    return (
                      <li key={r.title} className="rounded-2xl border border-line bg-white p-5">
                        <div className="flex items-center justify-between gap-3">
                          <p className="font-bold text-ink">{r.title}</p>
                          <Badge tone={v.tone}>
                            <v.Icon className="size-3.5" aria-hidden /> {isAr ? v.ar : v.en}
                          </Badge>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-muted">{r.body}</p>
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-6 text-xs leading-relaxed text-muted">
                  {isAr
                    ? 'هذه الأداة للمساعدة في التخطيط وليست استشارة قانونية أو أمنية. راجع دائماً تحذيرات السفر الرسمية لبلدك قبل الحجز.'
                    : "This is a planning aid, not legal or security advice. Your government's advisory still applies — read it before booking."}
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-between gap-3 border-t border-line pt-6">
          {step > 0 && !done ? (
            <Button variant="ghost" onClick={() => setStep((s) => s - 1)}>
              <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden /> {isAr ? 'رجوع' : 'Back'}
            </Button>
          ) : done ? (
            <Button variant="ghost" onClick={reset}>
              <RotateCcw className="size-4" aria-hidden /> {isAr ? 'ابدأ من جديد' : 'Start again'}
            </Button>
          ) : (
            <span />
          )}
          {!done && (
            <Button
              onClick={() => setStep((s) => (passport?.blocked ? STEPS.length : s + 1))}
              disabled={!canNext}
            >
              {step === STEPS.length - 1 ? (isAr ? 'اعرض النتيجة' : 'See my results') : isAr ? 'متابعة' : 'Continue'}
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
