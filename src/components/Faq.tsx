import { faqItems } from "@/config/site";

export function Faq() {
  return (
    <div className="grid gap-3">
      {faqItems.map((item) => (
        <details
          key={item.question}
          className="group rounded-xl border border-gray-200 bg-white p-4 open:border-brand-200 open:bg-brand-50/30"
        >
          <summary className="cursor-pointer list-none text-sm font-semibold text-gray-900">
            {item.question}
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-gray-700">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
