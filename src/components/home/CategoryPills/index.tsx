import Link from "next/link";
import { categories } from "@/data/categories";
import "./CategoryPills.scss";

interface Props {
  active?: string;
}

export default function CategoryPills({ active = "all" }: Props) {
  return (
    <div className="category-pills">
      <div className="inner">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={cat.id === "all" ? "/products" : `/products?category=${cat.id}`}
            className={`pill ${active === cat.id ? "active" : ""}`}
          >
            {cat.label}
            {cat.count > 0 && <span className="count">{cat.count}</span>}
          </Link>
        ))}
      </div>
    </div>
  );
}
