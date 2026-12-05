import Link from "next/link";

interface PolicySection {
  heading?: string;
  paragraphs: string[];
}

interface PolicyPageLayoutProps {
  title: string;
  subtitle?: string;
  sections: PolicySection[];
}

export function PolicyPageLayout({
  title,
  subtitle,
  sections,
}: PolicyPageLayoutProps) {
  return (
    <div className="w-full bg-[#FBF7EF] py-12 px-4 lg:px-8">
      <div className="max-w-[880px] mx-auto rounded-[18px] bg-white border border-[#E7E1D5] p-6 sm:p-10 shadow-sm">
        <nav
          aria-label="Breadcrumb"
          className="text-[12px] text-[#5C6B65] mb-3 flex items-center gap-1.5"
        >
          <Link href="/" className="hover:text-[#00584B]">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#1C2B26] font-semibold">{title}</span>
        </nav>

        <h1 className="font-heading text-[30px] md:text-[40px] font-semibold text-[#1C2B26] leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-[13px] font-medium text-[#5C6B65] mt-2">
            {subtitle}
          </p>
        )}

        <div className="mt-8 space-y-6 text-[15px] text-[#2B211D]/90 leading-[1.75]">
          {sections.map((sec, idx) => (
            <section key={idx} className="space-y-2.5">
              {sec.heading && (
                <h2 className="font-heading text-[20px] md:text-[22px] font-semibold text-[#00584B] pt-2">
                  {sec.heading}
                </h2>
              )}
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
