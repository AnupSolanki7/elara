"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useAppDispatch, useAppSelector, selectProductFilters } from "@/redux/hooks";
import { setSearch, setCategory, setSort } from "@/redux/slices/productSlice";
import { products } from "@/data/products";
import { filterProducts } from "@/utils/filterProducts";
import { SORT_OPTIONS } from "@/utils/constants";
import { SortOption } from "@/types/product";
import ProductGrid from "@/components/products/ProductGrid";
import ProductFilters from "@/components/products/ProductFilters";
import SearchBar from "@/components/shared/SearchBar";
import "./products.scss";

export default function ProductsContent() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector(selectProductFilters);
  const searchParams = useSearchParams();

  useEffect(() => {
    const category = searchParams.get("category");
    if (category) dispatch(setCategory(category));

    const sort = searchParams.get("sort") as SortOption;
    if (sort) dispatch(setSort(sort));
  }, [searchParams, dispatch]);

  const filtered = filterProducts(products, filters);

  return (
    <div className="products-page">
      <div className="header">
        <h1 className="title">Shop All</h1>
        <p className="subtitle">Considered pieces for the everyday.</p>
      </div>

      <div className="controls">
        <div className="searchWrap">
          <SearchBar
            value={filters.search}
            onChange={(v) => dispatch(setSearch(v))}
          />
        </div>
        <div className="sortWrap">
          <span className="sortLabel">Sort by</span>
          <select
            className="sortSelect"
            value={filters.sort}
            onChange={(e) => dispatch(setSort(e.target.value as SortOption))}
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="layout">
        <div className="sidebar">
          <ProductFilters />
        </div>
        <div className="content">
          <ProductGrid products={filtered} />
        </div>
      </div>
    </div>
  );
}
