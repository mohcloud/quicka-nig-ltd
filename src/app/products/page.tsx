import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Stethoscope,
  ClipboardList,
  Truck,
  Droplets,
  Armchair,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Cta from "@/components/Cta";
import { PRODUCT_CATEGORIES, type ProductCategory } from "@/lib/products";
import type { Metadata } from "next";

const iconMap: Record<
  ProductCategory["iconName"],
  React.ComponentType<{ className?: string }>
> = {
  ShieldCheck,
  Stethoscope,
  ClipboardList,
  Truck,
  Droplets,
  Armchair,
};

export const metadata: Metadata = {
  title: "Product Categories | Quicka Nig Ltd",
  description:
    "Explore Quicka Nig Ltd's product supply categories: Safety Equipment, Medical Supplies and Equipment, Stationery and Office Supplies, Heavy-Duty Equipment and Spare Parts for Trucks and Tractors, Lubricants and Industrial Oils, and Home and Office Furniture.",
};

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-white font-sans flex flex-col">
      <Header />

      {/* Page Header */}
      <div className="relative text-white py-24 md:py-32 px-4 overflow-hidden flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
          style={{ backgroundImage: "url('/images/global-trade.jpg')" }}
        ></div>
        <div className="absolute inset-0 bg-[#1A2B48]/80 z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center mt-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 tracking-tight drop-shadow-md animate-fade-up animate-delay-250">
            Product Categories
          </h1>
          <p className="text-brand-primary font-bold tracking-widest text-sm uppercase drop-shadow-md animate-fade-up animate-delay-500">
            Home &raquo; Products
          </p>
        </div>
      </div>

      {/* Intro & Categories List */}
      <section className="flex-grow max-w-7xl mx-auto px-4 py-20 w-full">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 text-brand-primary font-bold uppercase tracking-widest text-xs mb-3">
            <span className="w-8 h-0.5 bg-brand-primary"></span>
            Reliable Procurement &amp; Supply
            <span className="w-8 h-0.5 bg-brand-primary"></span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-accent mb-4">
            Quality Products Delivered On Time
          </h2>
          <p className="text-gray-600 text-[15px] leading-relaxed">
            Quicka Nig Ltd combines global sourcing partnerships with end-to-end freight, customs clearance, and last-mile delivery across six core product categories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {PRODUCT_CATEGORIES.map((category) => {
            const Icon = iconMap[category.iconName];
            return (
              <div
                key={category.slug}
                className="bg-white rounded-xl overflow-hidden border border-gray-200/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                {/* Category Image Header */}
                <div className="relative h-60 w-full overflow-hidden bg-brand-accent">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-accent/85 via-brand-accent/30 to-transparent" />

                  <span className="absolute top-4 left-4 text-xs font-extrabold tracking-widest uppercase text-white bg-brand-primary px-3 py-1 rounded-full shadow">
                    Category {category.num}
                  </span>

                  <div className="absolute bottom-4 left-6 right-6 flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-lg bg-brand-primary text-white flex items-center justify-center shadow-md shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-extrabold text-white leading-snug drop-shadow-sm">
                      {category.name}
                    </h3>
                  </div>
                </div>

                <div className="p-7 flex flex-col flex-grow">
                  <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-in-out">
                    <div className="overflow-hidden">
                      <p className="text-gray-500 group-hover:text-gray-800 transition-all duration-300 text-sm leading-relaxed mb-5 opacity-0 group-hover:opacity-100 delay-100">
                        {category.shortDescription}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2.5 mb-6 flex-grow">
                    {category.keyOfferings.map((item) => (
                      <li
                        key={item.title}
                        className="flex items-start gap-2.5 text-sm text-gray-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                        <span className="font-medium">{item.title}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-gray-100">
                    <Link
                      href={`/products/${category.slug}`}
                      className="inline-flex items-center gap-1.5 text-brand-primary font-bold text-sm hover:text-brand-accent transition-colors"
                    >
                      View Details
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    <Link
                      href={`/contact?product=${encodeURIComponent(category.name)}#contact-form`}
                      className="inline-flex items-center justify-center bg-brand-accent hover:bg-brand-primary text-white text-xs font-bold px-5 py-2.5 rounded-md transition-colors"
                    >
                      Request a Quote
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <Cta />
      <Footer />
    </main>
  );
}
