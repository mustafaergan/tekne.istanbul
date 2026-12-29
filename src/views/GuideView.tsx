import Link from "next/link";
import { guide } from "@/i18n/guide";
import { home, type Locale } from "@/i18n/locales";
import { ui } from "@/i18n/ui";
import { piers } from "@/lib/options";
import { buildMetadata, guideLd, JsonLd, pagePath } from "@/lib/seo";
import { services } from "@/lib/services";

export const guideMetadata = (l: Locale) => buildMetadata(l, { kind: "guide" }, guide[l].seoTitle, guide[l].description);

export function GuideView({ lang }: { lang: Locale }) {
  const g = guide[lang];
  const t = ui[lang];
  const href = (id: string) => pagePath(lang, { kind: "service", id });
  const title = (id: string) => services.find((s) => s.id === id)!.text[lang].title;

  return (
    <>
      <JsonLd data={guideLd(lang)} />
      {/* Üst menü beyaz yazılı olduğu için sayfa mavi başlıkla açılır */}
      <section className="waves text-white">
        <div className="wrap pb-12 pt-28">
          <nav aria-label="breadcrumb" className="text-sm text-white/80">
            <Link href={home(lang)} className="hover:text-white">
              {t.page.home}
            </Link>
          </nav>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold sm:text-5xl">{g.title}</h1>
          <p className="mt-4 max-w-3xl text-lg text-white/90">{g.intro}</p>
        </div>
      </section>

      <div className="wrap space-y-12 pt-12">
        <section>
          <h2 className="text-2xl font-bold">{g.chooseTitle}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {g.choose.map((c) => (
              <li key={c.id} className="rounded-xl border border-line bg-white p-4">
                <span className="text-dim">{c.when}</span>
                <Link href={href(c.id)} className="mt-1 block font-semibold text-sea-700 hover:underline">
                  {title(c.id)}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold">{g.tableTitle}</h2>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full min-w-[640px] text-start text-sm">
              <thead>
                <tr className="border-b border-line text-dim">
                  {[g.service, t.page.duration, t.page.people, g.start].map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 text-start font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {services
                  .filter((s) => s.booking === "takvim")
                  .map((s) => (
                    <tr key={s.id}>
                      <th scope="row" className="px-4 py-3 text-start font-semibold">
                        <Link href={href(s.id)} className="text-sea-700 hover:underline">
                          {s.text[lang].title}
                        </Link>
                      </th>
                      <td className="px-4 py-3">{s.text[lang].duration}</td>
                      <td className="px-4 py-3">{s.text[lang].capacity}</td>
                      <td className="px-4 py-3">
                        <bdi dir="ltr">{s.times ? `${s.times[0]} – ${s.times[s.times.length - 1]}` : ""}</bdi>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold">{g.piersTitle}</h2>
          <p className="mt-3 text-dim">{g.piersText}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {piers.map((p) => (
              <li key={p} className="rounded-full border border-line bg-white px-4 py-1.5 text-sm" lang="tr">
                {p}
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold">{g.bookTitle}</h2>
            <ol className="mt-4 list-decimal space-y-2 ps-5 text-dim">
              {g.bookSteps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="text-2xl font-bold">{g.priceTitle}</h2>
            <p className="mt-4 leading-relaxed text-dim">{g.priceText}</p>
            <Link href={`${home(lang)}#hizmetler`} className="btn btn-primary mt-6">
              {t.hero.cta}
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
