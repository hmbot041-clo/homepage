import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { CtaButton } from "@/components/CtaButton";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { StickyCta } from "@/components/StickyCta";
import { TestimonialsPlaceholder } from "@/components/TestimonialsPlaceholder";
import { siteConfig } from "@/config/site";

type HomeProps = {
  searchParams: Promise<{ sent?: string }>;
};

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const sent = params.sent === "1";

  return (
    <>
      <Header />
      <main>
        <Hero />

        <Section
          title="왜 꿈꾸는 학원인가요?"
          description="확정된 정보 중심으로 간결하게 안내드립니다."
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "10년 교육 경력",
              "중1~고3 수학·과학",
              "상담 기반 학습 방향 안내",
              "강서구 방화대로34길 73",
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-gray-200 bg-white p-5">
                <p className="text-sm font-semibold text-gray-900">{item}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="program"
          title="프로그램"
          description="중학생, 고등학생 수학·과학 과목 상담을 제공합니다."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-semibold text-gray-900">담당 과목</h3>
              <p className="mt-3 text-sm text-gray-700">수학, 과학</p>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-semibold text-gray-900">담당 학년</h3>
              <p className="mt-3 text-sm text-gray-700">중학교 1,2,3 / 고등학교 1,2,3</p>
            </div>
          </div>
        </Section>

        <Section
          id="process"
          title="관리 방식"
          description="아래는 상담 시 안내드리는 일반적인 진행 예시입니다."
        >
          <div className="rounded-2xl border border-brand-100 bg-brand-50/50 p-6">
            <p className="text-sm leading-relaxed text-gray-700">
              학습 이력 확인 → 현재 고민 파악 → 학습 방향 제안 → 수업 진행 → 점검/피드백
              (운영 방식은 상담 시 상세 안내)
            </p>
          </div>
        </Section>

        <Section id="reviews" title="후기">
          <TestimonialsPlaceholder />
        </Section>

        <Section id="faq" title="자주 묻는 질문">
          <Faq />
        </Section>

        <Section id="location" title="오시는 길">
          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <p className="text-sm font-semibold text-gray-900">주소</p>
            <p className="mt-2 text-sm text-gray-700">{siteConfig.address}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <CtaButton
                href={siteConfig.map.naver}
                label="네이버 지도"
                eventName="cta_map_naver_click"
                variant="secondary"
                external
              />
              <CtaButton
                href={siteConfig.map.kakao}
                label="카카오 지도"
                eventName="cta_map_kakao_click"
                variant="secondary"
                external
              />
            </div>
          </div>
        </Section>

        <Section id="contact" title="상담 문의">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-semibold text-gray-900">빠른 상담</h3>
              <p className="text-sm leading-relaxed text-gray-700">
                전화 또는 카카오톡으로 편하게 문의해 주세요.
              </p>
              <div className="flex flex-wrap gap-3">
                <CtaButton
                  href={`tel:${siteConfig.phone.landline}`}
                  label="전화 상담"
                  eventName="contact_phone_click"
                />
                <CtaButton
                  href={siteConfig.social.kakao}
                  label="카카오톡 상담"
                  eventName="contact_kakao_click"
                  variant="secondary"
                  external
                />
              </div>
              <p className="text-xs text-gray-500">
                전화: {siteConfig.phone.landline} / {siteConfig.phone.mobile}
              </p>
              <p className="text-xs text-gray-500">
                블로그: <Link href={siteConfig.social.blog}>{siteConfig.social.blog}</Link>
              </p>
            </div>

            <div>
              {sent ? (
                <div className="mb-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
                  상담 문의가 접수되었습니다. 확인 후 안내드리겠습니다.
                </div>
              ) : null}
              <ContactForm />
            </div>
          </div>
        </Section>
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
