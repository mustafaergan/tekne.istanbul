import type { Metadata } from "next";
import { guide } from "@/i18n/guide";
import { guideSlug, home, locales, ogLocale, path, policySlug, privacySlug, type Locale } from "@/i18n/locales";
import { ui } from "@/i18n/ui";
import { serviceFaq, type QA } from "./faq";
import { services, type Service } from "./services";
import { site } from "./site";

/** Sayfa anahtarı: ana sayfa, gizlilik ya da bir hizmetin id'si */
export type PageKey = { kind: "home" } | { kind: "privacy" } | { kind: "policy" } | { kind: "guide" } | { kind: "service"; id: string };

export function pagePath(l: Locale, key: PageKey): string {
  if (key.kind === "home") return home(l);
  if (key.kind === "privacy") return path(l, privacySlug[l]);
  if (key.kind === "policy") return path(l, policySlug[l]);
  if (key.kind === "guide") return path(l, guideSlug[l]);
  const s = services.find((x) => x.id === key.id)!;
  return path(l, s.text[l].slug);
}

export const abs = (p: string) => `${site.url}${p}`;

/** hreflang: her dil + x-default (Türkçe) */
export function languages(key: PageKey): Record<string, string> {
  const out: Record<string, string> = {};
  for (const l of locales) out[l] = abs(pagePath(l, key));
  out["x-default"] = abs(pagePath("tr", key));
  return out;
}

export function buildMetadata(l: Locale, key: PageKey, title: string, description: string, opts: { absoluteTitle?: boolean; noindex?: boolean } = {}): Metadata {
  const url = abs(pagePath(l, key));
  // Uzun başlıkta site adı eklenmez: arama sonucunda zaten kesilir
  const withName = `${title} | tekne.istanbul`;
  if (!opts.absoluteTitle && withName.length <= 75) title = withName;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: languages(key) },
    robots: opts.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: "tekne.istanbul",
      locale: ogLocale[l],
      alternateLocale: locales.filter((x) => x !== l).map((x) => ogLocale[x]),
      images: [{ url: abs("/og.png"), width: 1200, height: 630, alt: "tekne.istanbul" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [abs("/og.png")] },
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

const ORG_ID = `${site.url}/#isletme`;

/** Meta açıklama: sığan son cümlede, olmazsa kelime sonunda biter */
export function metaDescription(text: string, max = 160): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const sentence = Math.max(...[". ", "? ", "! ", "؟ "].map((e) => cut.lastIndexOf(e)));
  if (sentence >= 80) return cut.slice(0, sentence + 1);
  const short = text.slice(0, max - 1);
  return `${short.slice(0, short.lastIndexOf(" ")).replace(/[\s,;:،؛]+$/, "")}…`;
}

/** Ana sayfa dışındaki sayfalarda işletmenin kısa kaydı; @id ana sayfadaki tam kayıtla aynı */
const orgRef = (l: Locale) => ({ "@type": "LocalBusiness", "@id": ORG_ID, name: site.name, url: abs(home(l)), telephone: site.phoneHref, image: abs("/og.png"), address: ADDRESS });
const ADDRESS = { "@type": "PostalAddress", addressLocality: "İstanbul", addressCountry: "TR" };

const faqLd = (l: Locale, items: QA[]) => ({
  "@type": "FAQPage",
  inLanguage: l,
  mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

const breadcrumbLd = (l: Locale, title: string, url: string) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: ui[l].page.home, item: abs(home(l)) },
    { "@type": "ListItem", position: 2, name: title, item: url },
  ],
});

export function businessLd(l: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "TravelAgency"],
        "@id": ORG_ID,
        name: "tekne.istanbul",
        url: abs(home(l)),
        description: ui[l].meta.description,
        telephone: site.phoneHref,
        email: site.email,
        image: abs("/og.png"),
        logo: abs("/icon.svg"),
        address: ADDRESS,
        areaServed: { "@type": "City", name: "Istanbul" },
        contactPoint: { "@type": "ContactPoint", contactType: "reservations", telephone: site.phoneHref, availableLanguage: [...locales] },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: ui[l].nav.services,
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.text[l].title, url: abs(pagePath(l, { kind: "service", id: s.id })) },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#site`,
        url: site.url,
        name: "tekne.istanbul",
        inLanguage: l,
        publisher: { "@id": ORG_ID },
      },
      faqLd(l, ui[l].faq.items),
    ],
  };
}

export function serviceLd(l: Locale, s: Service) {
  const tx = s.text[l];
  const url = abs(pagePath(l, { kind: "service", id: s.id }));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: tx.title,
        description: tx.description,
        url,
        serviceType: tx.title,
        termsOfService: abs(pagePath(l, { kind: "policy" })),
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "City", name: "Istanbul" },
        ...(s.priceFrom
          ? { offers: { "@type": "Offer", priceCurrency: "TRY", price: s.priceFrom, url, availability: "https://schema.org/InStock" } }
          : {}),
      },
      orgRef(l),
      faqLd(l, serviceFaq[s.id][l]),
      breadcrumbLd(l, tx.title, url),
    ],
  };
}

export function guideLd(l: Locale) {
  const g = guide[l];
  const url = abs(pagePath(l, { kind: "guide" }));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: g.title,
        description: g.description,
        url,
        mainEntityOfPage: url,
        inLanguage: l,
        image: abs("/og.png"),
        datePublished: "2026-12-29",
        dateModified: site.contentUpdated,
        author: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
      },
      orgRef(l),
      breadcrumbLd(l, g.title, url),
    ],
  };
}
