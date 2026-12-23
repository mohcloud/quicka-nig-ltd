import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ShieldCheck,
  Stethoscope,
  ClipboardList,
  Truck,
  Droplets,
  Armchair,
} from "lucide-react";
import { PRODUCT_CATEGORIES, type ProductCategory } from "@/lib/products";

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

export default function ProductCategories() {
  return (
    <section className="py-20 px-4 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-brand-accent font-bold uppercase tracking-widest text-sm mb-3">
              <div className="w-10 h-0.5 bg-brand-primary"></div>
              Procurement &amp; Supply
            </div>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-brand-accent leading-snug">
              Our Product <span className="text-brand-primary">Categories</span>
            </h2>
            <p className="text-gray-600 mt-3 text-[15px] leading-relaxed">
              Beyond global logistics, Quicka Nig Ltd procures and delivers certified industrial, medical, office, and commercial products directly to your operations.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-brand-accent hover:bg-brand-primary text-white font-bold px-7 py-3.5 rounded-md transition-colors whitespace-nowrap self-start md:self-auto shadow-sm"
          >
            View All Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 6 Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-start">
          {PRODUCT_CATEGORIES.map((category) => {
            const Icon = iconMap[category.iconName];
            return (
              <Link
                key={category.slug}
                href={`/products/${category.slug}`}
                className="group bg-white rounded-xl overflow-hidden border border-gray-200/80 shadow-sm hover:shadow-2xl hover:border-brand-primary/40 hover:-translate-y-2 transition-all duration-500 flex flex-col relative"
              >
                {/* Category Image Header */}
                <div className="relative h-52 w-full overflow-hidden bg-brand-accent">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-accent/70 via-brand-accent/20 to-transparent" />

                  <span className="absolute top-4 left-4 text-xs font-extrabold tracking-widest uppercase text-white bg-brand-primary px-3 py-1 rounded-full shadow">
                    Category {category.num}
                  </span>

                  <div className="absolute bottom-4 right-4 w-11 h-11 rounded-lg bg-white text-brand-primary flex items-center justify-center shadow-md group-hover:bg-brand-primary group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg font-extrabold text-brand-accent group-hover:text-brand-primary transition-colors mb-2 leading-snug">
                    {category.name}
                  </h3>
                  <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-in-out">
                    <div className="overflow-hidden">
                      <p className="text-gray-500 group-hover:text-gray-800 transition-all duration-300 text-sm leading-relaxed pt-1 mb-4 opacity-0 group-hover:opacity-100 delay-100">
                        {category.shortDescription}
                      </p>
                    </div>
                  </div>
                  <div className="mt-auto flex items-center justify-between text-brand-primary font-bold text-sm pt-4 border-t border-gray-100 group-hover:text-brand-accent transition-colors">
                    <span>Explore Category</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
