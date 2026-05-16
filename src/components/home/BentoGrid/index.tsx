import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/data/products";
import { formatCurrency } from "@/utils/formatCurrency";
import SectionHeader from "@/components/shared/SectionHeader";
import "./BentoGrid.scss";

const bentoProducts = products.slice(0, 5);

export default function BentoGrid() {
  return (
    <section className="bento-grid">
      <SectionHeader
        label="Featured picks"
        title="Handpicked for You"
        viewAllHref="/products"
      />

      <div className="grid">
        {bentoProducts.map((product) => {
          const displayPrice = product.discountPrice ?? product.price;
          return (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="cell"
              style={{ textDecoration: "none" }}
            >
              <article
                className="card"
                style={{ background: product.cardBg ?? "#F4F4F1" }}
              >
                <div className="imageWrapper">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="image"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="overlay" />
                </div>

                <div className="styledBody">
                  <div className="meta">
                    <span className="catLabel">{product.category}</span>
                    <h3 className="productName">{product.name}</h3>
                    <span className="price">{formatCurrency(displayPrice)}</span>
                  </div>
                  <div className="shopBtn">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
              </article>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
