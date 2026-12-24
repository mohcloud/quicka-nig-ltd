import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  BadgeCheck,
  Globe,
  PackageCheck,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Cta from "@/components/Cta";
import ProductSidebar from "@/components/ProductSidebar";
import {
  PRODUCT_CATEGORIES,
  getProductCategoryBySlug,
} from "@/lib/products";
import type { Metadata } from "next";

export function generateStaticParams() {
  return PRODUCT_CATEGORIES.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getProductCategoryBySlug(slug);
  if (!category) {
    return { title: "Product Category | Quicka Nig Ltd" };
  }
  return {
    title: `${category.name} | Quicka Nig Ltd`,
    description: category.shortDescription,
  };
}

export default async function ProductCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getProductCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white font-sans flex flex-col">
      <Header />

      {/* Page Header */}
      <div className="relative text-white py-24 md:py-32 px-4 overflow-hidden flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
          style={{ backgroundImage: `url('${category.image}')` }}
        ></div>
        <div className="absolute inset-0 bg-[#1A2B48]/75 z-0"></div>
        <div
          key={`hero-${category.slug}`}
          className="max-w-5xl mx-auto relative z-10 text-center mt-6"
        >
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight drop-shadow-md leading-tight animate-fade-up animate-delay-250">
            {category.name}
          </h1>
          <p className="text-brand-primary font-bold tracking-widest text-sm uppercase drop-shadow-md animate-fade-up animate-delay-500">
            Home &raquo; Products &raquo; {category.shortName}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow max-w-7xl mx-auto px-4 py-20 w-full flex flex-col lg:flex-row gap-10 relative">
        {/* Left Sidebar */}
        <ProductSidebar />

        {/* Right Main Content */}
        <div key={`content-${category.slug}`} className="lg:w-2/3 flex flex-col">
          {/* Featured Category Image */}
          <div className="relative w-full h-[300px] md:h-[420px] mb-6 rounded-md shadow-sm overflow-hidden bg-brand-accent">
            <Image
              src={category.image}
              alt={category.name}
              fill
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover"
              priority
            />
          </div>

          {/* Trust Highlights */}
          <div className="flex flex-wrap gap-3 text-xs font-semibold text-brand-accent mb-8">
            <span className="inline-flex items-center gap-1.5 bg-[#F8F9FA] border border-gray-200 px-3.5 py-2 rounded-full">
              <BadgeCheck className="w-4 h-4 text-brand-primary" />
              Certified Authentic Supply
            </span>
            <span className="inline-flex items-center gap-1.5 bg-[#F8F9FA] border border-gray-200 px-3.5 py-2 rounded-full">
              <PackageCheck className="w-4 h-4 text-brand-primary" />
              Bulk &amp; Corporate Orders
            </span>
            <span className="inline-flex items-center gap-1.5 bg-[#F8F9FA] border border-gray-200 px-3.5 py-2 rounded-full">
              <Globe className="w-4 h-4 text-brand-primary" />
              Nationwide Delivery
            </span>
          </div>

          <h2 className="text-3xl font-extrabold text-brand-accent mb-5 animate-fade-up animate-delay-250">
            Overview
          </h2>

          <div className="text-gray-600 leading-relaxed space-y-5 text-[15px]">
            {category.overview.map((paragraph, index) => (
              <p
                key={index}
                className={`animate-fade-up ${index === 0 ? "animate-delay-500" : "animate-delay-700"}`}
              >
                {paragraph}
              </p>
            ))}

            <div className="mt-8 pt-4">
              <h3 className="text-xl font-bold text-brand-accent mb-5 animate-fade-up animate-delay-500">
                {category.offeringsTitle}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {category.keyOfferings.map((item, idx) => (
                  <div
                    key={item.title}
                    style={{ animationDelay: `${500 + idx * 120}ms` }}
                    className="group rounded-xl overflow-hidden bg-white border border-gray-200/80 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col animate-fade-up"
                  >
                    <div className="relative w-full h-44 overflow-hidden bg-gray-100">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 flex items-start gap-3 flex-grow">
                      <CheckCircle2 className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-brand-accent group-hover:text-brand-primary transition-colors mb-1.5 text-[15px]">
                          {item.title}
                        </h4>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Quote Callout */}
            <div className="mt-10 p-6 md:p-8 rounded-lg bg-brand-accent text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <h3 className="text-xl font-extrabold mb-1.5">
                  Ready to order {category.shortName}?
                </h3>
                <p className="text-gray-300 text-sm">
                  Send us your product list or specifications for fast procurement and nationwide delivery.
                </p>
              </div>
              <Link
                href={`/contact?product=${encodeURIComponent(category.name)}#contact-form`}
                className="inline-flex items-center gap-2 bg-brand-primary hover:bg-orange-600 text-white font-bold px-6 py-3.5 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                Request a Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Cta />
      <Footer />
    </main>
  );
}
