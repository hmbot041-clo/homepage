import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="#top" className="text-base font-bold text-gray-900">
          {siteConfig.name}
        </Link>
        <nav className="hidden items-center gap-5 text-sm text-gray-700 md:flex">
          {siteConfig.navItems.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-brand-700">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="#contact"
          className="rounded-lg border border-brand-600 px-3 py-2 text-xs font-semibold text-brand-700 hover:bg-brand-50"
        >
          상담문의
        </Link>
      </div>
    </header>
  );
}
