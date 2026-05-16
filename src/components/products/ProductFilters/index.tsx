"use client";

import { useAppDispatch, useAppSelector, selectProductFilters } from "@/redux/hooks";
import { setCategory, setPriceRange, resetFilters } from "@/redux/slices/productSlice";
import { categories } from "@/data/categories";
import { formatCurrency } from "@/utils/formatCurrency";
import { PRICE_RANGE_MAX } from "@/utils/constants";
import "./ProductFilters.scss";

export default function ProductFilters() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector(selectProductFilters);

  return (
    <aside className="product-filters">
      <div className="section">
        <p className="sectionTitle">Category</p>
        <div className="categoryList">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`categoryBtn ${filters.category === cat.id ? "active" : ""}`}
              onClick={() => dispatch(setCategory(cat.id))}
            >
              {cat.label}
              {cat.count > 0 && <span className="count">{cat.count}</span>}
            </button>
          ))}
        </div>
      </div>

      <hr className="divider" />

      <div className="section">
        <p className="sectionTitle">Price</p>
        <div className="priceRange">
          <div className="priceLabels">
            <span>{formatCurrency(filters.priceRange[0])}</span>
            <span>{formatCurrency(filters.priceRange[1])}</span>
          </div>
          <input
            type="range"
            min={0}
            max={PRICE_RANGE_MAX}
            value={filters.priceRange[1]}
            onChange={(e) => dispatch(setPriceRange([filters.priceRange[0], +e.target.value]))}
            className="rangeInput"
          />
        </div>
      </div>

      <hr className="divider" />

      <button className="resetBtn" onClick={() => dispatch(resetFilters())}>
        Clear all filters
      </button>
    </aside>
  );
}
