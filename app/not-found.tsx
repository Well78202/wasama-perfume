import Link from "next/link";

const btn =
  "rounded-full border px-7 py-3 font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--dark)]";

export default function NotFound() {
  return (
    <main
      dir="rtl"
      className="flex min-h-[75vh] flex-col items-center justify-center gap-5 bg-(--cream) px-5 py-14 text-center text-(--foreground)"
    >
      {/* زجاجة عطر وعليها رقم 404 */}
      <svg viewBox="0 0 160 200" role="img" aria-label="404" className="w-36">
        <g fill="none" stroke="var(--gold)" strokeWidth="2.5">
          <rect x="62" y="12" width="36" height="34" rx="4" />
          <rect x="70" y="46" width="20" height="16" />
          <rect x="22" y="62" width="116" height="126" rx="26" />
        </g>
        <text x="80" y="140" textAnchor="middle" fontSize="42" fontWeight="700"
          fill="var(--dark)" direction="ltr">404</text>
      </svg>

      <h1 className="m-0 text-3xl font-bold leading-relaxed md:text-4xl">
        العطر ده طار من المكان
      </h1>
      <p className="m-0 max-w-md leading-8 text-neutral-600">
        الرابط مكتوب غلط أو الصفحة مبقتش موجودة.
      </p>

      <div className="en-page" lang="en">
        <p className="m-0 text-xl font-semibold text-(--gold)">
          This page has evaporated
        </p>
        <p className="m-0 mt-1 text-sm text-neutral-600">
          The link may be mistyped, or the page no longer exists.
        </p>
      </div>

      <div className="mt-3 flex flex-wrap justify-center gap-3">
        <Link href="/products"
          className={`${btn} border-(--dark) bg-(--dark) text-(--cream) hover:border-(--gold) hover:bg-(--gold)`}>
          تصفح العطور | Shop perfumes
        </Link>
        <Link href="/"
          className={`${btn} border-(--gold) text-(--dark) hover:bg-(--gold-light)`}>
          الرئيسية | Home
        </Link>
      </div>
    </main>
  );
}