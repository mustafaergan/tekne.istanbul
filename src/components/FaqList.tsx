import type { QA } from "@/lib/faq";

export function FaqList({ items }: { items: QA[] }) {
  return (
    <div className="mt-4 divide-y divide-line rounded-2xl border border-line bg-white">
      {items.map(([q, a]) => (
        <details key={q} className="group px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
            {q}
            <span className="text-sea-700 transition group-open:rotate-45">+</span>
          </summary>
          <p className="mt-2 text-dim">{a}</p>
        </details>
      ))}
    </div>
  );
}
