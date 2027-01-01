import { CERTIFICATIONS } from '@/constants';
import { formatMonthYear, toIsoMonth } from '@/utils/dates';

export default function CertificationsSection() {
  return (
    <section className="mb-10 break-inside-avoid-page">
      <h2 className="text-[20px] font-semibold tracking-tight text-neutral-950 mb-5">
        Certifications
      </h2>
      <ul className="space-y-4">
        {CERTIFICATIONS.map((c) => (
          <li key={c.name}>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-x-6">
              <h3 className="text-[16px] font-semibold text-neutral-950">{c.name}</h3>
              <p className="text-[13px] text-neutral-600">
                <time dateTime={toIsoMonth(c.date)}>{formatMonthYear(c.date)}</time>
              </p>
            </div>
            <p className="text-[14px] text-neutral-700">{c.issuer}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
