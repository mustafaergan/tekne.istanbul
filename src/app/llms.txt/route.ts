// /llms.txt: yapay zekâ araçları için site özeti (llmstxt.org biçimi). Hizmet, soru-cevap ve rehber verisinden üretilir,
// bu yüzden elle güncellenmez. Türkçe ayrıntılı, ardından İngilizce; diğer dillere bağlantı verilir.
import { guide } from "@/i18n/guide";
import { localeNames, otherLocales, type Locale } from "@/i18n/locales";
import { ui } from "@/i18n/ui";
import { serviceFaq } from "@/lib/faq";
import { piers } from "@/lib/options";
import { abs, pagePath } from "@/lib/seo";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const link = (l: Locale, s: (typeof services)[number]) => {
  const x = s.text[l];
  const facts = [x.duration && `${ui[l].page.duration}: ${x.duration}`, x.capacity && `${ui[l].page.people}: ${x.capacity}`].filter(Boolean).join(", ");
  return `- [${x.title}](${abs(pagePath(l, { kind: "service", id: s.id }))}): ${x.short}${facts ? ` ${facts}.` : ""}`;
};
const faqs = (l: Locale) =>
  [...ui[l].faq.items, ...services.flatMap((s) => serviceFaq[s.id][l])].map(([q, a]) => `- **${q}** ${a}`).join("\n");
const page = (l: Locale, kind: "guide" | "policy" | "privacy", title: string) => `- [${title}](${abs(pagePath(l, { kind }))})`;

export function GET() {
  const body = `# tekne.istanbul

> tekne.istanbul, İstanbul Boğazı'nda kaptanlı tekne ve yat kiralamayı, özel Boğaz turlarını ve tekne bakımını tek yerde toplar. Hizmet seçilir, takvimden gün ve saat işaretlenir; ekip uygunluğu teyit edip müşteriyi arar.

Fiyatlar talebe göre bildirilir, site üzerinden ödeme alınmaz. Site Türkçe, İngilizce, Arapça, Fransızca ve İtalyanca yayınlanır.

## İletişim

- Telefon ve WhatsApp: ${site.phone} (yurt dışından ${site.phoneIntl})
- Bölge: İstanbul Boğazı ve Prens Adaları
- Kalkış noktaları: ${piers.join(", ")}

## Hizmetler

${services.map((s) => link("tr", s)).join("\n")}

## Rehber ve koşullar

${page("tr", "guide", guide.tr.title)}
${page("tr", "policy", ui.tr.policy.title)}
${page("tr", "privacy", ui.tr.privacy.title)}

## Sık sorulan sorular

${faqs("tr")}

## Diğer diller

${otherLocales.map((l) => `- [${localeNames[l]}](${abs(pagePath(l, { kind: "home" }))})`).join("\n")}

## English summary

tekne.istanbul brings skippered boat and yacht rental, private Bosphorus tours and boat maintenance in Istanbul together in one place. You pick a service, mark a day and time on the calendar, and the team confirms availability and calls you back. Prices are quoted on request and no payment is taken on the site. Phone and WhatsApp: ${site.phoneIntl}.

${services.map((s) => link("en", s)).join("\n")}
${page("en", "guide", guide.en.title)}
${page("en", "policy", ui.en.policy.title)}

## Frequently asked questions (English)

${faqs("en")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
