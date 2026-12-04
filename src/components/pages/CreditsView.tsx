'use client';

import Link from 'next/link';
import { useSite } from '@/components/layout/Providers';
import { SectionHeading } from '@/components/ui/Card';
import { CONTACT_EMAIL } from '@/lib/i18n';
import type { ImageCredit } from '@/lib/types';

export default function CreditsView({
  rows,
}: {
  rows: { subject: string; href?: string; image: ImageCredit }[];
}) {
  const { lang } = useSite();
  const isAr = lang === 'ar';

  return (
    <div className="mx-auto max-w-5xl px-4 pt-10 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
      <SectionHeading
        as="h1"
        title={isAr ? 'حقوق الصور والمصادر' : 'Photographs & sources'}
        lede={
          isAr
            ? 'جميع الصور مأخوذة من ويكيميديا كومنز تحت رخص مفتوحة، ومنسوبة بالكامل إلى مصوريها وروابطها الأصلية.'
            : 'Every photograph comes from Wikimedia Commons under an open licence. Adapted versions are shared under the same licence terms.'
        }
      />

      <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-white sm:mt-10">
        <table className="w-full min-w-[36rem] text-start text-sm">
          <thead className="border-b border-line bg-card/60 text-xs font-semibold text-muted">
            <tr>
              <th scope="col" className="px-4 py-3 text-start">
                {isAr ? 'الموقع / الموضوع' : 'Subject'}
              </th>
              <th scope="col" className="px-4 py-3 text-start">
                {isAr ? 'المصور' : 'Photographer'}
              </th>
              <th scope="col" className="px-4 py-3 text-start">
                {isAr ? 'الرخصة' : 'Licence'}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((r) => (
              <tr key={r.image.src}>
                <td className="px-4 py-3">
                  {r.href ? (
                    <Link href={r.href} className="font-medium hover:text-sea">
                      {r.subject}
                    </Link>
                  ) : (
                    r.subject
                  )}
                </td>
                <td className="px-4 py-3">
                  <a href={r.image.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-sea hover:underline">
                    {r.image.author}
                  </a>
                </td>
                <td className="whitespace-nowrap px-4 py-3" dir="ltr">
                  {r.image.licenseUrl ? (
                    <a href={r.image.licenseUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                      {r.image.license}
                    </a>
                  ) : (
                    r.image.license
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-10 grid gap-8 text-sm leading-relaxed text-muted sm:grid-cols-2">
        <div>
          <h2 className="font-display text-xl font-extrabold text-ink">
            {isAr ? 'النصوص والبيانات' : 'Text & data'}
          </h2>
          <p className="mt-2">
            {isAr
              ? 'الإحداثيات والملخصات المرجعية مستقاة من ويكيبيديا حيثما توفرت، وتلخيصات تحذيرات السفر مرتبطة مباشرة بصفحاتها الحكومية الرسمية. مسارات الخريطة توضيحية وليست للملاحة.'
              : 'Coordinates come from Wikipedia articles where available. Advisory summaries paraphrase the US State Department and UK FCDO and link to the live pages. Corridor routes are illustrative, not navigational.'}
          </p>
        </div>
        <div id="contact" className="scroll-mt-24">
          <h2 className="font-display text-xl font-extrabold text-ink">
            {isAr ? 'التصحيحات وتقارير المسافرين' : 'Corrections & traveller accounts'}
          </h2>
          <p className="mt-2">
            {isAr ? (
              <>
                هل لاحظت معلومة قديمة أو طلباً لتحديث حق صورة؟ راسلنا مباشرة عبر{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-sea underline underline-offset-2" dir="ltr">
                  {CONTACT_EMAIL}
                </a>{' '}
                أو عبر{' '}
                <Link href="/contact" className="font-semibold text-sea underline underline-offset-2">
                  صفحة التواصل والمساعدة
                </Link>
                .
              </>
            ) : (
              <>
                Found something out of date, need photo credit updated, or travelled recently and willing to be verified?
                Email us directly at{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-sea underline underline-offset-2">
                  {CONTACT_EMAIL}
                </a>{' '}
                or visit our{' '}
                <Link href="/contact" className="font-semibold text-sea underline underline-offset-2">
                  Contact &amp; Help page
                </Link>
                .
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
