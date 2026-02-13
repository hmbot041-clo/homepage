"use client";

import { FormEvent, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { trackEvent } from "@/lib/analytics";

type HiddenFields = {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  referrer: string;
};

const DEFAULT_HIDDEN_FIELDS: HiddenFields = {
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  utm_content: "",
  utm_term: "",
  referrer: "",
};

export function ContactForm() {
  const params = useSearchParams();
  const [startedAt] = useState(() => String(Date.now()));
  const [isSubmitting, setIsSubmitting] = useState(false);

  const hiddenFields = useMemo<HiddenFields>(
    () => ({
      utm_source: params.get("utm_source") ?? "",
      utm_medium: params.get("utm_medium") ?? "",
      utm_campaign: params.get("utm_campaign") ?? "",
      utm_content: params.get("utm_content") ?? "",
      utm_term: params.get("utm_term") ?? "",
      referrer:
        typeof document === "undefined" ? "" : document.referrer || window.location.href,
    }),
    [params],
  );

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    setIsSubmitting(true);
    trackEvent("contact_form_submit_click");

    // Allow native form submit to keep 303 redirect behavior on server.
    if (!event.currentTarget.checkValidity()) {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      action="/api/lead"
      method="POST"
      onSubmit={onSubmit}
      className="space-y-4 rounded-2xl border border-gray-200 bg-white p-5 sm:p-7"
    >
      <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />
      <input type="hidden" name="startedAt" value={startedAt} />

      {Object.entries({ ...DEFAULT_HIDDEN_FIELDS, ...hiddenFields }).map(([key, value]) => (
        <input key={key} type="hidden" name={key} value={value} readOnly />
      ))}

      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium text-gray-900">
          이름(또는 학생명)
        </label>
        <input
          id="name"
          name="name"
          required
          minLength={2}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none ring-brand-200 placeholder:text-gray-400 focus:ring-2"
          placeholder="예: 홍길동"
        />
      </div>

      <div>
        <label htmlFor="contact" className="mb-1 block text-sm font-medium text-gray-900">
          연락처
        </label>
        <input
          id="contact"
          name="contact"
          required
          minLength={8}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none ring-brand-200 placeholder:text-gray-400 focus:ring-2"
          placeholder="예: 010-1234-5678"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="grade" className="mb-1 block text-sm font-medium text-gray-900">
            학년
          </label>
          <input
            id="grade"
            name="grade"
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none ring-brand-200 placeholder:text-gray-400 focus:ring-2"
            placeholder="예: 중2"
          />
        </div>

        <div>
          <label htmlFor="subject" className="mb-1 block text-sm font-medium text-gray-900">
            과목
          </label>
          <input
            id="subject"
            name="subject"
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none ring-brand-200 placeholder:text-gray-400 focus:ring-2"
            placeholder="예: 수학"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-gray-900">
          문의 내용(목표/현재 고민/가능 시간)
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          rows={5}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none ring-brand-200 placeholder:text-gray-400 focus:ring-2"
          placeholder="문의 내용을 작성해 주세요."
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-gray-300"
      >
        {isSubmitting ? "전송 중..." : "상담 문의 보내기"}
      </button>
    </form>
  );
}
