"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, FileText } from "lucide-react";
import Image from "next/image";
import { PRODUCT_CATEGORIES } from "@/lib/products";

export default function ProductSidebar() {
  const pathname = usePathname();

  return (
    <div className="lg:w-1/3 flex flex-col gap-8">
      {/* All Product Categories Menu */}
      <div className="bg-[#F8F9FA] p-8 rounded-md border border-gray-100">
        <h3 className="text-xl font-extrabold text-brand-accent mb-6">
          Product Categories
        </h3>
        <div className="flex flex-col gap-3">
          {PRODUCT_CATEGORIES.map((category) => {
            const path = `/products/${category.slug}`;
            const isActive = pathname === path;
            return (
              <Link
                key={category.slug}
                href={path}
                className={`flex items-center justify-between gap-3 p-4 rounded border transition-colors ${
                  isActive
                    ? "text-white bg-brand-accent border-brand-accent"
                    : "bg-white border-gray-100 text-brand-accent hover:text-brand-primary"
                }`}
              >
                <span className="font-bold text-[14px] leading-snug">
                  {category.name}
                </span>
                <ArrowRight
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? "text-white" : "text-brand-primary"
                  }`}
                  strokeWidth={3}
                />
              </Link>
            );
          })}
        </div>
      </div>

      {/* Contact CTA */}
      <div className="bg-brand-primary text-white p-8 rounded-md text-center relative overflow-hidden flex flex-col items-center">
        <div className="relative z-10 flex flex-col items-center">
          <div className="mb-6 inline-block">
            <Image
              src="/images/Quicka3.svg"
              alt="Quicka Nig Ltd Logo"
              width={100}
              height={40}
              className="w-[80px] h-auto object-contain"
              unoptimized
            />
          </div>
          <h3 className="text-2xl font-bold mb-6 drop-shadow-sm leading-tight">
            Need bulk supply or a custom product quote?
          </h3>
          <Link
            href="/contact#contact-form"
            className="bg-white text-brand-accent font-bold py-3 px-8 rounded hover:text-brand-primary transition-colors inline-block"
          >
            Request Quote
          </Link>
        </div>
      </div>

      {/* Download Box */}
      <div className="bg-[#F8F9FA] p-8 rounded-md border border-gray-100">
        <h3 className="text-xl font-extrabold text-brand-accent mb-6">
          Download Now
        </h3>
        <a
          href="/company-profile.pdf"
          download="Company_Profile.pdf"
          className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded hover:shadow-md transition-shadow group"
        >
          <div className="flex items-center gap-3">
            <span className="text-[13px] text-gray-500 font-semibold group-hover:text-brand-primary transition-colors">
              Company Profile (PDF)
            </span>
            <span className="text-[11px] text-gray-400 font-bold">(12MB)</span>
          </div>
          <div className="w-8 h-8 bg-orange-50 text-brand-primary flex items-center justify-center rounded">
            <FileText className="w-4 h-4" />
          </div>
        </a>
      </div>
    </div>
  );
}
