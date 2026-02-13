"use client";

import { CtaButton } from "@/components/CtaButton";
import { siteConfig } from "@/config/site";

export function StickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-200 bg-white/95 p-3 shadow-[0_-8px_24px_rgba(0,0,0,0.08)] backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-2">
        <CtaButton
          href={`tel:${siteConfig.phone.landline}`}
          label="전화 상담"
          eventName="sticky_phone_click"
          className="w-full"
        />
        <CtaButton
          href={siteConfig.social.kakao}
          label="카카오톡 상담"
          eventName="sticky_kakao_click"
          variant="secondary"
          className="w-full"
          external
        />
      </div>
    </div>
  );
}
