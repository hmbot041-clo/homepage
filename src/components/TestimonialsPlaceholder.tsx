import { CtaButton } from "@/components/CtaButton";
import { siteConfig } from "@/config/site";

export function TestimonialsPlaceholder() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
      <h3 className="text-xl font-bold text-gray-900">후기/학원 소식</h3>
      <p className="mt-3 text-sm leading-relaxed text-gray-700 sm:text-base">
        후기는 준비 중입니다. 학원 소식과 학습 팁은 블로그/인스타에서 확인하실 수
        있어요.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <CtaButton
          href={siteConfig.social.blog}
          label="네이버 블로그 보기"
          eventName="cta_blog_click"
          variant="secondary"
          external
        />
        <CtaButton
          href={siteConfig.social.instagram}
          label="인스타그램 보기"
          eventName="cta_instagram_click"
          variant="secondary"
          external
        />
      </div>
    </div>
  );
}
