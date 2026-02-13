import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white py-14">
      <div className="container-page max-w-3xl space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">개인정보처리방침</h1>
        <p className="text-sm leading-relaxed text-gray-700">
          {siteConfig.name}(이하 &quot;학원&quot;)은 상담 문의 접수를 위해 최소한의 정보를 수집할 수
          있으며, 수집된 정보는 상담 응대 목적 내에서만 사용합니다.
        </p>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-gray-900">1. 수집 항목</h2>
          <p className="text-sm text-gray-700">
            이름(또는 학생명), 연락처, 학년, 과목, 문의 내용, 유입 정보(UTM/리퍼러)를 수집할
            수 있습니다.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-gray-900">2. 이용 목적</h2>
          <p className="text-sm text-gray-700">
            상담 요청 확인, 상담 일정 및 내용 안내, 문의 응대 품질 개선을 위해 이용합니다.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-gray-900">3. 보관 및 파기</h2>
          <p className="text-sm text-gray-700">
            관련 법령 또는 내부 기준에 따라 필요한 기간 동안만 보관하며, 목적 달성 후에는
            지체 없이 파기합니다.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-gray-900">4. 문의</h2>
          <p className="text-sm text-gray-700">
            개인정보 관련 문의는 아래 연락처로 가능합니다.
            <br />
            {siteConfig.phone.landline} / {siteConfig.phone.mobile}
          </p>
        </section>

        <Link href="/" className="inline-block text-sm font-semibold text-brand-700 hover:underline">
          홈으로 돌아가기
        </Link>
      </div>
    </main>
  );
}
