import HeroSection from "@/components/home/HeroSection";
import CategoryPills from "@/components/home/CategoryPills";
import BentoGrid from "@/components/home/BentoGrid";
import FeaturedCollections from "@/components/home/FeaturedCollections";
import ProductGrid from "@/components/products/ProductGrid";
import SectionHeader from "@/components/shared/SectionHeader";
import { products } from "@/data/products";
import "./home.scss";

export default function HomePage() {
  const popular = products.filter((p) => p.rating >= 4.7).slice(0, 4);

  return (
    <>
      <HeroSection />
      <CategoryPills />
      <BentoGrid />

      <section className="popular">
        <div className="container">
          <SectionHeader
            label="Community favorites"
            title="Most Loved"
            viewAllHref="/products"
          />
          <ProductGrid products={popular} />
        </div>
      </section>

      <FeaturedCollections />
    </>
  );
}
