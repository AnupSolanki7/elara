import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { featuredProducts } from "@/data/products";
import { formatCurrency } from "@/utils/formatCurrency";
import "./HeroSection.scss";

export default function HeroSection() {
  const hero = featuredProducts[0];

  return (
    <section className="hero">
      <div className="layout">
        <div className="content">
          <p className="label">New Season —</p>

          <h1 className="headline">
            Explore
            <br />
            <em>Products</em>
            <br />
            That Last
          </h1>

          <p className="subtext">
            Considered pieces. Premium materials. Made to wear, not to discard.
          </p>

          <div className="actions">
            <Link href="/products" className="ctaPrimary">
              Shop now <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="visual">
          <div className="mainCard">
            <Image
              src={hero.images[0]}
              alt={hero.name}
              fill
              className="mainImage"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div className="floatingCard">
            <div>
              <p className="cardProductName">{hero.name}</p>
              <p className="cardProductPrice">
                {formatCurrency(hero.discountPrice ?? hero.price)}
              </p>
            </div>
            <Link href={`/products/${hero.id}`} className="cardBtn">
              View →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
