import { CtaButton } from "@/components/CtaButton";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section id="top" className="section-gap pt-12 sm:pt-16">
      <div className="container-page">
        <div className="grid gap-10 rounded-3xl border border-brand-100 bg-white p-7 shadow-sm sm:p-10 lg:grid-cols-[1.4fr,1fr] lg:items-center">
          <div>
            <p className="inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
              {siteConfig.name}
            </p>
            <h1 className="mt-4 text-3xl font-black tracking-tight text-gray-900 sm:text-5xl">
              중·고 수학·과학, 개념부터 실전까지
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-gray-700 sm:text-lg">
              꿈꾸는 학원은 중1~고3 수학·과학을 지도합니다. 10년 교육 경력 기반으로
              학생 상황에 맞춘 학습 방향을 상담에서 안내드립니다.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaButton
                href={`tel:${siteConfig.phone.landline}`}
                label="전화 상담"
                eventName="cta_phone_click"
              />
              <CtaButton
                href={siteConfig.social.kakao}
                label="카카오톡 상담"
                eventName="cta_kakao_click"
                variant="secondary"
                external
              />
            </div>
          </div>
          <div className="rounded-2xl bg-brand-900 p-6 text-white">
            <p className="text-sm text-brand-100">상담 안내</p>
            <ul className="mt-3 space-y-3 text-sm leading-relaxed text-brand-50">
              <li>담당 과목: 수학, 과학</li>
              <li>담당 학년: 중1~고3</li>
              <li>교육 경력: {siteConfig.careerYears}년</li>
              <li>위치: 서울 강서구 방화대로34길 73</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
