import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { collections } from "@/data/categories";
import SectionHeader from "@/components/shared/SectionHeader";
import "./FeaturedCollections.scss";

export default function FeaturedCollections() {
  return (
    <section className="featured-collections">
      <SectionHeader
        label="Collections"
        title="Shop by Story"
      />

      <div className="grid">
        {collections.map((col) => (
          <Link key={col.id} href={col.href} className="card">
            <div className="imageWrap">
              <Image
                src={col.image}
                alt={col.title}
                fill
                className="cardImage"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="gradient" />
            </div>

            <div className="body">
              <div className="text">
                <h3 className="title">{col.title}</h3>
                <p className="subtitle">{col.subtitle}</p>
              </div>
              <div className="arrow">
                <ArrowRight size={18} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
