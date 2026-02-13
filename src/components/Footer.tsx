import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white py-10 pb-28 md:pb-10">
      <div className="container-page space-y-2 text-sm text-gray-600">
        <p className="font-semibold text-gray-900">{siteConfig.name}</p>
        <p>주소: {siteConfig.address}</p>
        <p>
          연락처: {siteConfig.phone.landline} / {siteConfig.phone.mobile}
        </p>
        <Link href="/privacy" className="inline-block pt-2 text-brand-700 hover:underline">
          개인정보처리방침
        </Link>
      </div>
    </footer>
  );
}
