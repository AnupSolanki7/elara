"use client";

import { Search, X } from "lucide-react";
import "./SearchBar.scss";

interface Props {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function SearchBar({ value, onChange, placeholder = "Search products…" }: Props) {
  return (
    <div className="search-bar">
      <Search size={16} className="icon" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="input"
      />
      {value && (
        <button className="clearBtn" onClick={() => onChange("")} aria-label="Clear">
          <X size={14} />
        </button>
      )}
    </div>
  );
}
